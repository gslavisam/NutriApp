import { GoogleGenAI } from '@google/genai';

export type AIProviderId = 'gemini' | 'groq' | 'openrouter';
export type AIProviderSelection = 'auto' | AIProviderId;
export type AIProviderHealthStatus =
  | 'ready'
  | 'unconfigured'
  | 'billing_depleted'
  | 'rate_limited'
  | 'auth_error';

export interface AIProviderInfo {
  id: AIProviderId;
  label: string;
  model: string;
  configured: boolean;
  available: boolean;
  status: AIProviderHealthStatus;
}

export interface AIProvidersStatus {
  defaultProvider: AIProviderSelection;
  anyConfigured: boolean;
  anyAvailable: boolean;
  providers: AIProviderInfo[];
}

export interface AIGenerationResult<T> {
  data: T;
  provider: AIProviderId;
  model: string;
}

interface ProviderCooldownEntry {
  apiKey: string;
  status: Exclude<AIProviderHealthStatus, 'ready' | 'unconfigured'>;
  until: number;
}

const DEFAULT_PROVIDER_ORDER: readonly AIProviderId[] = ['gemini', 'groq', 'openrouter'];
const COOLDOWN_MS: Record<Exclude<AIProviderHealthStatus, 'ready' | 'unconfigured'>, number> = {
  billing_depleted: 5 * 60 * 1000, // 5 minutes
  auth_error: 5 * 60 * 1000, // 5 minutes
  rate_limited: 60 * 1000, // 60 seconds
};

const providerCooldowns = new Map<AIProviderId, ProviderCooldownEntry>();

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

function getProviderHealth(provider: AIProviderId): {
  configured: boolean;
  available: boolean;
  status: AIProviderHealthStatus;
} {
  const apiKey = getApiKey(provider);
  if (!apiKey) {
    providerCooldowns.delete(provider);
    return { configured: false, available: false, status: 'unconfigured' };
  }

  const entry = providerCooldowns.get(provider);
  if (entry) {
    if (entry.apiKey !== apiKey || Date.now() >= entry.until) {
      providerCooldowns.delete(provider);
    } else {
      return { configured: true, available: false, status: entry.status };
    }
  }

  return { configured: true, available: true, status: 'ready' };
}

function classifyProviderError(err: any): Exclude<AIProviderHealthStatus, 'ready' | 'unconfigured'> | null {
  const statusCode = Number(err?.status ?? err?.statusCode ?? 0);
  const message = String(err?.message || '').toLowerCase();

  if (
    statusCode === 402 ||
    message.includes('prepayment credits are depleted') ||
    message.includes('credits are depleted') ||
    message.includes('insufficient_quota') ||
    message.includes('billing')
  ) {
    return 'billing_depleted';
  }

  if (statusCode === 429 || message.includes('rate limit') || message.includes('resource_exhausted')) {
    return 'rate_limited';
  }

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    message.includes('api_key_invalid') ||
    message.includes('permission_denied')
  ) {
    return 'auth_error';
  }

  return null;
}

function recordProviderCooldown(
  provider: AIProviderId,
  apiKey: string,
  reason: Exclude<AIProviderHealthStatus, 'ready' | 'unconfigured'>
) {
  providerCooldowns.set(provider, {
    apiKey,
    status: reason,
    until: Date.now() + COOLDOWN_MS[reason],
  });
}

export function getAIProvidersStatus(): AIProvidersStatus {
  const configs: Array<{ id: AIProviderId; label: string }> = [
    { id: 'gemini', label: 'Google Gemini' },
    { id: 'groq', label: 'Groq' },
    { id: 'openrouter', label: 'OpenRouter' },
  ];

  const providers: AIProviderInfo[] = configs.map(({ id, label }) => {
    const health = getProviderHealth(id);
    return {
      id,
      label,
      model: getDefaultModel(id),
      configured: health.configured,
      available: health.available,
      status: health.status,
    };
  });

  return {
    defaultProvider: getEnvDefaultProvider(),
    anyConfigured: providers.some((p) => p.configured),
    anyAvailable: providers.some((p) => p.available),
    providers,
  };
}

export function getFallbackReasonHeader(): string {
  const status = getAIProvidersStatus();
  if (!status.anyConfigured) return 'unconfigured';
  if (status.providers.some((p) => p.status === 'billing_depleted')) return 'billing_depleted';
  if (status.providers.some((p) => p.status === 'rate_limited')) return 'rate_limited';
  if (status.providers.some((p) => p.status === 'auth_error')) return 'auth_error';
  return 'error';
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

  return baseOrder.filter((provider) => getProviderHealth(provider).available);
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
  const availableProviders = getProviderOrder(options?.provider);
  if (availableProviders.length === 0) {
    throw new Error(`No available AI provider (${getFallbackReasonHeader()}).`);
  }

  let lastError: unknown = null;

  for (const provider of availableProviders) {
    const model = getDefaultModel(provider);
    const apiKey = getApiKey(provider);
    try {
      const rawText = await runSingleProvider(provider, model, prompt, true);
      const data = extractJsonFromText<T>(rawText);
      return { data, provider, model };
    } catch (err: any) {
      lastError = err;
      const cooldownReason = classifyProviderError(err);
      if (cooldownReason && apiKey) {
        recordProviderCooldown(provider, apiKey, cooldownReason);
        const seconds = Math.round(COOLDOWN_MS[cooldownReason] / 1000);
        console.log(
          `[AI Fallback] ${provider} (${model}) unavailable (${cooldownReason}); skipping for ${seconds}s.`
        );
      } else {
        const status = err?.status ? ` (status ${err.status})` : '';
        console.log(`[AI Fallback] ${provider} (${model}) failed${status}.`);
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error('All AI providers failed');
}
