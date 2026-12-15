import { GoogleGenAI } from '@google/genai';

export type AIProviderId = 'gemini' | 'groq' | 'openrouter';
export type AIProviderSelection = 'auto' | AIProviderId;

export interface AIProviderInfo {
  id: AIProviderId;
  label: string;
  model: string;
  configured: boolean;
}

export interface AIProvidersStatus {
  defaultProvider: AIProviderSelection;
  anyConfigured: boolean;
  providers: AIProviderInfo[];
}

export interface AIGenerationResult<T> {
  data: T;
  provider: AIProviderId;
  model: string;
}

const DEFAULT_PROVIDER_ORDER: readonly AIProviderId[] = ['gemini', 'groq', 'openrouter'];

let geminiClient: GoogleGenAI | null = null;
let geminiClientKey: string | undefined;

function getGeminiClient(apiKey: string): GoogleGenAI {
  if (!geminiClient || geminiClientKey !== apiKey) {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    geminiClientKey = apiKey;
  }
  return geminiClient;
}

export function getApiKey(provider: AIProviderId): string | undefined {
  switch (provider) {
    case 'gemini':
      return process.env.GEMINI_API_KEY?.trim() || undefined;
    case 'groq':
      return process.env.GROQ_API_KEY?.trim() || undefined;
    case 'openrouter':
      return process.env.OPENROUTER_API_KEY?.trim() || undefined;
  }
}

export function getDefaultModel(provider: AIProviderId): string {
  switch (provider) {
    case 'gemini':
      return process.env.GEMINI_MODEL?.trim() || 'gemini-4-hydrogen';
    case 'groq':
      return process.env.GROQ_MODEL?.trim() || 'llama-3.3-70b-versatile';
    case 'openrouter':
      return process.env.OPENROUTER_MODEL?.trim() || 'google/gemini-2.5-flash';
  }
}

function getEnvDefaultProvider(): AIProviderSelection {
  const raw = process.env.AI_PROVIDER?.trim().toLowerCase();
  if (raw === 'gemini' || raw === 'groq' || raw === 'openrouter' || raw === 'auto') {
    return raw;
  }
  return 'auto';
}

export function getAIProvidersStatus(): AIProvidersStatus {
  const providers: AIProviderInfo[] = [
    {
      id: 'gemini',
      label: 'Google Gemini',
      model: getDefaultModel('gemini'),
      configured: Boolean(getApiKey('gemini')),
    },
    {
      id: 'groq',
      label: 'Groq',
      model: getDefaultModel('groq'),
      configured: Boolean(getApiKey('groq')),
    },
    {
      id: 'openrouter',
      label: 'OpenRouter',
      model: getDefaultModel('openrouter'),
      configured: Boolean(getApiKey('openrouter')),
    },
  ];

  return {
    defaultProvider: getEnvDefaultProvider(),
    anyConfigured: providers.some((p) => p.configured),
    providers,
  };
}

function isValidProviderId(value: unknown): value is AIProviderId {
  return value === 'gemini' || value === 'groq' || value === 'openrouter';
}

function getProviderOrder(requestedProvider?: unknown): AIProviderId[] {
  const envDefault = getEnvDefaultProvider();
  const preferred: AIProviderSelection =
    requestedProvider === 'auto' || isValidProviderId(requestedProvider)
      ? requestedProvider
      : envDefault;

  const baseOrder = [...DEFAULT_PROVIDER_ORDER];

  if (envDefault !== 'auto') {
    const idx = baseOrder.indexOf(envDefault);
    if (idx > 0) {
      baseOrder.splice(idx, 1);
      baseOrder.unshift(envDefault);
    }
  }

  if (preferred !== 'auto') {
    const idx = baseOrder.indexOf(preferred);
    if (idx > 0) {
      baseOrder.splice(idx, 1);
      baseOrder.unshift(preferred);
    }
  }

  return baseOrder.filter((provider) => Boolean(getApiKey(provider)));
}

async function callOpenAICompatible(
  endpoint: string,
  apiKey: string,
  model: string,
  prompt: string,
  extraHeaders: Record<string, string> = {},
  expectJson = true
): Promise<string> {
  const requestBody = (withJsonFormat: boolean) =>
    JSON.stringify({
      model,
      messages: [
        ...(expectJson
          ? [
              {
                role: 'system',
                content:
                  'You are a structured JSON API. Respond strictly with valid JSON only, without markdown code fences or extra commentary.',
              },
            ]
          : []),
        { role: 'user', content: prompt },
      ],
      temperature: 0.4,
      ...(withJsonFormat ? { response_format: { type: 'json_object' } } : {}),
    });

  let res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      ...extraHeaders,
    },
    body: requestBody(expectJson),
  });

  // Some OpenRouter free models reject response_format: json_object with 400; retry once without it.
  if (!res.ok && expectJson && res.status === 400) {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        ...extraHeaders,
      },
      body: requestBody(false),
    });
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const err: Error & { status?: number } = new Error(
      errText.slice(0, 300) || `HTTP ${res.status}`
    );
    err.status = res.status;
    throw err;
  }

  const data: any = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error('Empty response from OpenAI-compatible provider');
  }
  return content;
}

async function runSingleProvider(
  provider: AIProviderId,
  model: string,
  prompt: string,
  expectJson = true
): Promise<string> {
  const apiKey = getApiKey(provider);
  if (!apiKey) {
    throw new Error(`Missing API key for provider: ${provider}`);
  }

  if (provider === 'gemini') {
    const ai = getGeminiClient(apiKey);
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: expectJson ? { responseMimeType: 'application/json' } : undefined,
    });
    const text = response.text;
    if (!text || !text.trim()) {
      throw new Error('Empty response from Gemini');
    }
    return text;
  }

  if (provider === 'groq') {
    return callOpenAICompatible(
      'https://api.groq.com/openai/v1/chat/completions',
      apiKey,
      model,
      prompt,
      {},
      expectJson
    );
  }

  const referer =
    process.env.APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

  return callOpenAICompatible(
    'https://openrouter.ai/api/v1/chat/completions',
    apiKey,
    model,
    prompt,
    {
      'HTTP-Referer': referer,
      'X-Title': 'NutriApp - Zdrava i Zabavna Ishrana',
    },
    expectJson
  );
}

function extractJsonFromText<T>(rawText: string): T {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(unfenced) as T;
  } catch {
    const firstBrace = unfenced.indexOf('{');
    const firstBracket = unfenced.indexOf('[');
    const startIdx =
      firstBrace === -1
        ? firstBracket
        : firstBracket === -1
        ? firstBrace
        : Math.min(firstBrace, firstBracket);

    if (startIdx !== -1) {
      const openChar = unfenced[startIdx];
      const closeChar = openChar === '[' ? ']' : '}';
      const endIdx = unfenced.lastIndexOf(closeChar);
      if (endIdx > startIdx) {
        return JSON.parse(unfenced.slice(startIdx, endIdx + 1)) as T;
      }
    }
    throw new Error('Invalid JSON returned by AI provider');
  }
}

export async function generateAIJson<T>(
  prompt: string,
  options?: { provider?: unknown }
): Promise<AIGenerationResult<T>> {
  const configured = getProviderOrder(options?.provider);
  if (configured.length === 0) {
    throw new Error('No AI provider API key is configured in process.env.');
  }

  let lastError: unknown = null;

  for (const provider of configured) {
    const model = getDefaultModel(provider);
    try {
      const rawText = await runSingleProvider(provider, model, prompt, true);
      const data = extractJsonFromText<T>(rawText);
      return { data, provider, model };
    } catch (err: any) {
      lastError = err;
      const status = err?.status ? ` (status ${err.status})` : '';
      console.warn(`[AI Fallback] ${provider} (${model}) failed${status}: ${err?.message || 'Unknown error'}`);
    }
  }

  throw lastError instanceof Error ? lastError : new Error('All AI providers failed');
}
