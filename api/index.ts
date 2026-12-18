import express from 'express';
import path from 'path';
import fs from 'fs';
import net from 'net';
import dns from 'dns/promises';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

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

function cleanEnvValue(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
  return trimmed || undefined;
}

export function getApiKey(provider: AIProviderId): string | undefined {
  switch (provider) {
    case 'gemini':
      return cleanEnvValue(process.env.GEMINI_API_KEY);
    case 'groq':
      return cleanEnvValue(process.env.GROQ_API_KEY);
    case 'openrouter':
      return cleanEnvValue(process.env.OPENROUTER_API_KEY);
  }
}

export function getDefaultModel(provider: AIProviderId): string {
  switch (provider) {
    case 'gemini':
      return cleanEnvValue(process.env.GEMINI_MODEL) || 'gemini-4-hydrogen';
    case 'groq':
      return cleanEnvValue(process.env.GROQ_MODEL) || 'llama-3.3-70b-versatile';
    case 'openrouter':
      return cleanEnvValue(process.env.OPENROUTER_MODEL) || 'meta-llama/llama-3.3-70b-instruct:free';
  }
}

function getEnvDefaultProvider(): AIProviderSelection {
  const raw = cleanEnvValue(process.env.AI_PROVIDER)?.toLowerCase();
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
  if (!res.ok && expectJson && (res.status === 400 || res.status === 422)) {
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

export const apiRouter = express.Router();

// --- SSRF PROTECTION FOR RECIPE URL SCRAPING ---

function isBlockedIpAddress(hostname: string): boolean {
  const cleanHost = hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (
    cleanHost === 'localhost' ||
    cleanHost.endsWith('.localhost') ||
    cleanHost.endsWith('.local') ||
    cleanHost.endsWith('.internal') ||
    cleanHost === 'metadata.google.internal'
  ) {
    return true;
  }

  const ipVersion = net.isIP(cleanHost);
  if (ipVersion === 4) {
    const parts = cleanHost.split('.').map(Number);
    if (parts.length !== 4 || parts.some(Number.isNaN)) return true;
    const [a, b] = parts;
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  } else if (ipVersion === 6) {
    if (
      cleanHost === '::1' ||
      cleanHost === '::' ||
      cleanHost.startsWith('fc') ||
      cleanHost.startsWith('fd') ||
      cleanHost.startsWith('fe80:') ||
      cleanHost.startsWith('::ffff:127.') ||
      cleanHost.startsWith('::ffff:10.') ||
      cleanHost.startsWith('::ffff:192.168.') ||
      cleanHost.startsWith('::ffff:169.254.')
    ) {
      return true;
    }
  }

  return false;
}

async function validateSafeRecipeUrl(rawUrl: string): Promise<URL | null> {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (isBlockedIpAddress(parsed.hostname)) {
      return null;
    }
    if (!net.isIP(parsed.hostname)) {
      const resolved = await dns.lookup(parsed.hostname, { all: true });
      if (resolved.length === 0 || resolved.some((entry) => isBlockedIpAddress(entry.address))) {
        return null;
      }
    }
    return parsed;
  } catch {
    return null;
  }
}

// --- OFFLINE FALLBACK HELPERS ---

function offlineTranslateRecipe(
  title: string,
  ingredients: string[],
  instructions: string[],
  funFact?: string,
  subcategory?: string
) {
  const dictionary: Record<string, string> = {
    'pileći file': 'chicken breast',
    'pileće belo meso': 'chicken breast',
    'piletina': 'chicken',
    'meso': 'meat',
    'jaja': 'eggs',
    'jaje': 'egg',
    'belance': 'egg white',
    'belanca': 'egg whites',
    'žumance': 'egg yolk',
    'sir': 'cheese',
    'mladi sir': 'cottage cheese',
    'jogurt': 'yogurt',
    'kiselo mleko': 'sour milk',
    'mleko': 'milk',
    'riba': 'fish',
    'orada': 'sea bream',
    'brancin': 'sea bass',
    'oslić': 'hake',
    'tikvica': 'zucchini',
    'tikvice': 'zucchinis',
    'brokoli': 'broccoli',
    'karfiol': 'cauliflower',
    'krompir': 'potato',
    'krompiri': 'potatoes',
    'mrkva': 'carrot',
    'šargarepa': 'carrot',
    'mrkve': 'carrots',
    'šargarepe': 'carrots',
    'luk': 'onion',
    'crni luk': 'onion',
    'beli luk': 'garlic',
    'maslinovo ulje': 'olive oil',
    'ulje': 'oil',
    'voda': 'water',
    'so': 'salt',
    'biber': 'pepper',
    'origano': 'oregano',
    'peršun': 'parsley',
    'limun': 'lemon',
    'pomorandža': 'orange',
    'voće': 'fruit',
    'jabuka': 'apple',
    'kruška': 'pear',
    'banana': 'banana',
    'ovsene pahuljice': 'rolled oats',
    'med': 'honey',
    'cimet': 'cinnamon',
    'šolja': 'cup',
    'šolje': 'cups',
    'kašika': 'tablespoon',
    'kašike': 'tablespoons',
    'kašičica': 'teaspoon',
    'kašičice': 'teaspoons',
    'grama': 'grams',
    'gram': 'grams',
    'komad': 'piece',
    'komada': 'pieces',
    'dinstano': 'steamed',
    'kuvano': 'cooked',
    'pečeno': 'baked',
    'prženo': 'fried',
    'lako': 'easy',
    'srednje': 'medium',
    'teško': 'hard',
    'supene kašike': 'tablespoons',
    'supena kašika': 'tablespoon',
  };

  const translateText = (text: string): string => {
    let lower = text.toLowerCase();
    for (const [sr, en] of Object.entries(dictionary)) {
      const regex = new RegExp(`\\b${sr}\\b`, 'gi');
      lower = lower.replace(regex, en);
    }
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };

  const translatedIngredients = ingredients.map((ing) => translateText(ing));
  const translatedInstructions = (Array.isArray(instructions) ? instructions : []).map((inst) =>
    translateText(inst)
  );

  return {
    title: translateText(title),
    ingredients: translatedIngredients,
    instructions: translatedInstructions,
    funFact: funFact ? translateText(funFact) : '',
    subcategory: subcategory ? translateText(subcategory) : '',
  };
}

function getFallbackMealPlan(goal: string, dietType: string) {
  const isVegan = dietType === 'vegansko';
  const isVeg = dietType === 'vegetarijansko' || isVegan;

  const breakfastTitle = isVegan
    ? 'Zobena kaša sa šumskim voćem'
    : 'Kajgana sa mladim sirom i spanaćem';
  const breakfastIngredients = isVegan
    ? ['50g ovsenih pahuljica', '150ml vode', '50g malina', '1 kašičica čia semenki']
    : ['2 belanca + 1 celo jaje', '50g nemasnog mladog sira', 'šaka svežeg spanaća'];

  const lunchTitle = isVeg
    ? 'Dinstani tofu sa brokolijem i integralnim pirinčem'
    : 'Grilovani pileći file sa barenim tikvicama';
  const lunchIngredients = isVeg
    ? ['150g dimljenog tofua', '150g brokolija dinstanog na vodi', '50g integralnog pirinča']
    : ['150g pilećeg belog mesa', '200g tikvica na žaru', 'mešana zelena salata'];

  const dinnerTitle = isVegan
    ? 'Čorba od leblebija i bundeve'
    : 'Pečeni oslić sa blitvom i krompirom';
  const dinnerIngredients = isVegan
    ? ['150g kuvane leblebije', '100g bundeve', 'pola šargarepe', '1 kašičica maslinovog ulja']
    : ['150g fileta oslića', '150g blitve dinstane na vodi', '50g barenog krompira'];

  return {
    goal,
    dietType,
    days: [
      {
        dayName: 'Dan 1: Energija i Detoks',
        meals: {
          dorucak: {
            title: breakfastTitle,
            description: 'Lagani doručak sa stabilnim ugljenim hidratima i čistim proteinima.',
            ingredients: breakfastIngredients,
            calories: 320,
            prepTime: '10 min',
          },
          rucak: {
            title: lunchTitle,
            description: 'Savršen balans proteina i vlakana za popodnevni fokus.',
            ingredients: lunchIngredients,
            calories: 480,
            prepTime: '20 min',
          },
          vecera: {
            title: dinnerTitle,
            description: 'Lagan i nutrijentima bogat obrok koji ne opterećuje stomak pred spavanje.',
            ingredients: dinnerIngredients,
            calories: 400,
            prepTime: '15 min',
          },
          uzina: {
            title: 'Sveža zelena jabuka sa cimetom',
            description: 'Ukusna voćna užina bogata pektinom i antioksidansima.',
            ingredients: ['1 zelena jabuka', 'pola kašičice cimeta'],
            calories: 90,
            prepTime: '2 min',
          },
        },
        dailyCalories: 1290,
        dailyProtein: 75,
        dailyCarbs: 145,
        dailyFat: 40,
        wellnessTip:
          'Pijte vodu u gutljajima tokom celog dana, posebno pre obroka kako biste podržali optimalno varenje.',
      },
      {
        dayName: 'Dan 2: Metabolički Ritam',
        meals: {
          dorucak: {
            title: isVegan
              ? 'Čia puding sa bademovim mlekom'
              : 'Kuvana palenta sa kiselim mlekom',
            description: 'Tradicionalni lagani doručak koji prija digestivnom traktu.',
            ingredients: isVegan
              ? ['3 kašike čia semenki', '150ml bademovog mleka', 'stevija']
              : ['50g kukuruznog brašna', '150ml vode', '150ml kiselog mleka 2.8% m.m.'],
            calories: 290,
            prepTime: '5 min',
          },
          rucak: {
            title: isVeg
              ? 'Gusta čorba od sočiva sa šargarepom'
              : 'Teletina dinstana na vodi sa karfiolom',
            description: 'Nutritivno bogato jelo koje pruža dugotrajan osećaj sitosti.',
            ingredients: isVeg
              ? ['80g crvenog sočiva', '1 šargarepa', 'beli luk', 'peršun']
              : ['150g nemasne teletine', '200g barenog karfiola', 'sveža salata od kupusa'],
            calories: 450,
            prepTime: '30 min',
          },
          vecera: {
            title: isVegan
              ? 'Salata od crvenog pasulja i rukole'
              : 'Ćureći file na žaru sa barenim brokolijem',
            description: 'Čisti proteini za bezbrižnu noćnu regeneraciju mišića.',
            ingredients: isVegan
              ? ['100g crvenog pasulja', 'šaka rukole', 'malo mladog luka']
              : ['150g ćurećeg belog mesa', '150g barenog brokolija', 'maslinovo ulje'],
            calories: 340,
            prepTime: '15 min',
          },
          uzina: {
            title: 'Sveže ceđena pomorandža',
            description: 'Prirodni vitamin C za jačanje imuniteta i osveženje.',
            ingredients: ['1 pomorandža isceđena u 1l vode'],
            calories: 60,
            prepTime: '3 min',
          },
        },
        dailyCalories: 1140,
        dailyProtein: 68,
        dailyCarbs: 130,
        dailyFat: 35,
        wellnessTip:
          'Izbegavajte hranu i kalorična pića najmanje 2 sata pre spavanja za miran san i bolji jutarnji metabolizam.',
      },
      {
        dayName: 'Dan 3: Vitalnost i Balans',
        meals: {
          dorucak: {
            title: isVegan
              ? 'Smuti sa spanaćem, bananom i ovsenim pahuljicama'
              : 'Omlet sa tikvicama i mladim sirom',
            description: 'Ukusna jutarnja proteinska bomba sa svežim povrćem.',
            ingredients: isVegan
              ? ['šaka spanaća', '1 banana', '3 kašike ovsenih pahuljica', 'voda']
              : ['3 belanca', '50g rendane tikvice dinstane na vodi', '30g mladog sira'],
            calories: 310,
            prepTime: '10 min',
          },
          rucak: {
            title: isVeg
              ? 'Dinstane pečurke sa integralnom testeninom'
              : 'Filet pastrmke sa barenim prokeljom',
            description: 'Lagana i hranljiva kombinacija bogata zdravim masnim kiselinama.',
            ingredients: isVeg
              ? ['150g šampinjona', '50g integralne testenine', 'malo paradajz pelata']
              : ['150g sveže pastrmke', '150g prokelja dinstanog na vodi', 'beli luk i peršun'],
            calories: 460,
            prepTime: '25 min',
          },
          vecera: {
            title: isVegan
              ? 'Dinstana kinoa sa povrćem'
              : 'Salata od tunjevine (u sopstvenom soku) sa zelenom salatom',
            description: 'Veoma lagan večernji obrok bogat omega-3 kiselinama.',
            ingredients: isVegan
              ? ['50g kinoe', 'mešano povrće (paprika, tikvica)', 'maslinovo ulje']
              : ['1 konzervirana tunjevina u sopstvenom soku', '200g zelene salate i rotkvica', 'limunov sok'],
            calories: 320,
            prepTime: '10 min',
          },
          uzina: {
            title: 'Šaka pečenih badema',
            description: 'Izvor zdravih masti i magnezijuma za mirne nerve.',
            ingredients: ['20g pečenih badema (oko 10-12 komada)'],
            calories: 120,
            prepTime: '1 min',
          },
        },
        dailyCalories: 1210,
        dailyProtein: 72,
        dailyCarbs: 125,
        dailyFat: 40,
        wellnessTip:
          'Kontrolno merenje telesne težine obavljajte striktno jednom nedeljno, ujutru odmah nakon buđenja.',
      },
    ],
  };
}

// 0. Status route for UI (exposes ONLY model names and boolean configured flags, never keys)
apiRouter.get('/ai-providers', (_req, res) => {
  return res.json(getAIProvidersStatus());
});

// 1. Endpoint for Personalised Meal Plan Generation
apiRouter.post('/generate-plan', async (req, res) => {
  const { goal, dietType, provider } = req.body;
  if (!goal || !dietType) {
    return res.status(400).json({ error: 'Nedostaju cilj ili tip ishrane.' });
  }

  try {
    const goalMap: Record<string, string> = {
      gubitak: 'Gubitak kilograma (zdravo mršavljenje uz energetski balans)',
      misici: 'Izgradnja mišićne mase (visokoproteinski plan, regeneracija)',
      energija: 'Povećanje energije i vitalnosti (puno antioksidansa, složeni ugljeni hidrati)',
      balans: 'Uravnotežena zdrava ishrana (optimalno funkcionisanje organizma, stabilnost)',
    };

    const dietMap: Record<string, string> = {
      sve: 'Svežder (nema ograničenja u pogledu mesa, ribe, jaja i mlečnih proizvoda)',
      vegetarijansko: 'Vegetarijanska ishrana (bez mesa i ribe, dozvoljeni jaja i mlečni proizvodi)',
      vegansko: 'Veganska ishrana (isključivo biljna hrana, bez ikakvih životinjskih proizvoda)',
      'bez-glutena': 'Bezglutenska ishrana (strogo bez pšenice, raži, ječma i glutenskih tragova)',
      'bez-laktoze': 'Ishrana bez laktoze (bez mleka i mlečnih proizvoda koji sadrže laktozu)',
    };

    const prompt = `Generiši personalizovani, zabavan i zdrav 3-dnevni plan obroka (Doručak, Ručak, Večera, Užina) na srpskom jeziku za sledeći profil:
Cilj: ${goalMap[goal] || goal}
Tip ishrane: ${dietMap[dietType] || dietType}

Važni zahtevi:
1. Svi obroci moraju biti zdravi, jednostavni za pripremu, ukusni i u potpunosti prilagođeni tipu ishrane.
2. Koristi srpski jezik i kreativan, zabavan ton (npr. daj zabavne nazive danima i obrocima).
3. Za svaki dan osiguraj 'wellnessTip' koji je inspirativan i koristan savet vezan za ishranu ili zdrav život.
4. Vrati podatke isključivo u sledećem JSON formatu bez ikakvog dodatnog teksta ili markdown oznaka.

Struktura JSON formata koji moraš vratiti:
{
  "goal": "${goal}",
  "dietType": "${dietType}",
  "days": [
    {
      "dayName": "Dan 1: [Zabavan naziv npr. Energija na Maksimumu]",
      "meals": {
        "dorucak": {
          "title": "[Naziv doručka]",
          "description": "[Kratak opis zašto je odličan]",
          "ingredients": ["[Sastojak 1 with quantity]", "[Sastojak 2]"],
          "calories": 350,
          "prepTime": "10 min"
        },
        "rucak": {
          "title": "[Naziv ručka]",
          "description": "[Kratak opis]",
          "ingredients": ["[Sastojak 1]", "[Sastojak 2]"],
          "calories": 500,
          "prepTime": "25 min"
        },
        "vecera": {
          "title": "[Naziv večere]",
          "description": "[Kratak opis]",
          "ingredients": ["[Sastojak 1]", "[Sastojak 2]"],
          "calories": 400,
          "prepTime": "15 min"
        },
        "uzina": {
          "title": "[Naziv užine]",
          "description": "[Kratak opis]",
          "ingredients": ["[Sastojak 1]"],
          "calories": 150,
          "prepTime": "5 min"
        }
      },
      "dailyCalories": 1400,
      "dailyProtein": 75,
      "dailyCarbs": 160,
      "dailyFat": 45,
      "wellnessTip": "[Zabavan i praktičan savet na srpskom]"
    }
  ]
}`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());
    const planData = getFallbackMealPlan(goal, dietType);
    return res.json(planData);
  }
});

// 2. Endpoint for Fridge Detective Recipe Generation
apiRouter.post('/fridge-detective', async (req, res) => {
  const { ingredients, language = 'sr', provider } = req.body;

  if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
    return res.status(400).json({
      error:
        language === 'en'
          ? 'Please enter at least one ingredient.'
          : 'Molimo unesite bar jedan sastojak.',
    });
  }

  try {
    const isEn = language === 'en';

    const prompt = isEn
      ? `You are the "Culinary Detective", an expert in healthy, quick, and fun nutrition.
The user opened their fridge and found the following ingredients: ${ingredients.join(', ')}.

Your task is to create one creative, healthy, and delicious recipe in English that uses these ingredients (you may also include basic pantry staples like salt, pepper, olive oil, or water).

Return the result strictly in the following JSON format:
{
  "title": "[Creative and fun recipe title]",
  "prepTime": 20,
  "calories": 320,
  "protein": 15,
  "carbs": 25,
  "fat": 12,
  "ingredients": [
    "[Ingredient with quantity]",
    "[Ingredient with quantity]"
  ],
  "instructions": [
    "[Step 1]",
    "[Step 2]"
  ],
  "difficulty": "Lako",
  "funFact": "[Fun, educational and lovely trivia about one of these ingredients]",
  "chefRemark": "[Friendly, humorous and encouraging chef's remark about your resourcefulness with these ingredients]"
}
Make sure "difficulty" is one of "Lako" (Easy), "Srednje" (Medium), or "Napredno" (Advanced).`
      : `Ti si "Kulinarski Detektiv", stručnjak za zdravu, brzu i zabavnu ishranu.
Korisnik je otvorio frižider i u njemu pronašao sledeće sastojke: ${ingredients.join(', ')}.

Tvoj zadatak je da smisliš jedan kreativan, zdrav i ukusan recept na srpskom jeziku koji koristi ove sastojke (možeš dodati i osnovne kućne namirnice poput soli, bibera, maslinovog ulja ili vode).

Vrati rezultat isključivo u sledećem JSON formatu:
{
  "title": "[Kreativan i zabavan naziv recepta]",
  "prepTime": 20,
  "calories": 320,
  "protein": 15,
  "carbs": 25,
  "fat": 12,
  "ingredients": [
    "[Sastojak sa količinom]",
    "[Sastojak sa količinom]"
  ],
  "instructions": [
    "[Korak 1]",
    "[Korak 2]"
  ],
  "difficulty": "Lako",
  "funFact": "[Zabavna, edukativna i simpatična činjenica o nekom od ovih sastojaka]",
  "chefRemark": "[Simpatičan, humoristički i ohrabrujući komentar kuvara o vašoj snalažljivosti sa ovim sastojcima]"
}`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());
    const isEn = language === 'en';
    const joinedIngs = ingredients.join(', ');

    const fallbackRecipe = isEn
      ? {
          title: `Healthy Detective Plate with ${ingredients[0]}`,
          prepTime: 15,
          calories: 280,
          protein: 14,
          carbs: 20,
          fat: 10,
          ingredients: ingredients.map((ing) => `100g of ${ing}`),
          instructions: [
            `Prep and clean all your ingredients: ${joinedIngs}.`,
            `Steam the ingredients over medium heat with a small splash of water until tender.`,
            `Remove from heat, drizzle with cold-pressed olive oil, and season with a pinch of salt.`,
          ],
          difficulty: 'Lako',
          funFact:
            'Steaming vegetables in water preserves up to 90% of their vitamin C and essential nutrients compared to frying.',
          chefRemark:
            'Great resourcefulness! You created a balanced, clean and nutrient-dense meal from what you had.',
        }
      : {
          title: `Zdravi Detektivski Tanjir sa sastojkom: ${ingredients[0]}`,
          prepTime: 15,
          calories: 280,
          protein: 14,
          carbs: 20,
          fat: 10,
          ingredients: ingredients.map((ing) => `100g - ${ing}`),
          instructions: [
            `Pripremite i očistite svoje sastojke: ${joinedIngs}.`,
            `Dinstajte sastojke na umerenoj vatri uz dodatak malo vode dok ne omekšaju.`,
            `Sklonite sa vatre, prelijte sa malo hladno ceđenog maslinovog ulja i blago posolite.`,
          ],
          difficulty: 'Lako',
          funFact:
            'Dinstanje povrća na vodi čuva do 90% vitamina C i minerala u poređenju sa prženjem na dubokom ulju.',
          chefRemark:
            'Sjajna snalažljivost! Napravili ste izbalansiran i zdrav obrok bogat nutrijentima od onoga što ste imali u frižideru.',
        };
    return res.json(fallbackRecipe);
  }
});

// 3. Endpoint for Recipe Macro Optimization
apiRouter.post('/optimize-recipe-macros', async (req, res) => {
  const {
    recipeTitle,
    ingredients,
    protein,
    carbs,
    fat,
    calories,
    goal = 'mrsavljenje',
    provider,
  } = req.body;

  if (!recipeTitle || !ingredients) {
    return res.status(400).json({ error: 'Nedostaju podaci o receptu.' });
  }

  const p = Number(protein) || 0;
  const c = Number(carbs) || 0;
  const f = Number(fat) || 0;
  const cal = Number(calories) || p * 4 + c * 4 + f * 9 || 300;

  const totalG = p + c + f || 1;
  const currentPpct = Math.round((p / totalG) * 100);
  const currentCpct = Math.round((c / totalG) * 100);
  const currentFpct = Math.max(0, 100 - currentPpct - currentCpct);

  try {
    const targetPctStr =
      goal === 'mrsavljenje'
        ? '35% Proteina, 40% Ugljenih hidrata, 25% Masti (Cilj: Mršavljenje & Sitost)'
        : goal === 'misici'
        ? '35% Proteina, 45% Ugljenih hidrata, 20% Masti (Cilj: Izgradnja Mišića)'
        : '30% Proteina, 45% Ugljenih hidrata, 25% Masti (Cilj: Balans & Održavanje)';

    const prompt = `Kao stručni nutricionista, analiziraj ovaj recept i prilagodi ga tako da obrok tačno dostiže preporučeni procentualni odnos makronutrijenata: ${targetPctStr}.

Naziv recepta: "${recipeTitle}"
Trenutni sastojci: ${JSON.stringify(ingredients)}
Trenutni makronutrijenti:
- Proteini: ${p}g (${currentPpct}%)
- Ugljeni hidrati: ${c}g (${currentCpct}%)
- Masti: ${f}g (${currentFpct}%)
- Ukupno kalorija: ${cal} kcal

Zadatak:
1. Izračunaj šta je potrebno dodati ili modifikovati u receptu da bi se dospelo na tražene procente (${targetPctStr}).
2. Napiši novu preračunatu listu sastojaka ("adjustedIngredients") i novu listu konkretnih stručnih saveta/izmene ("adjustmentSteps").
3. Odredi nove tačne vrednosti u gramima ("adjustedProtein", "adjustedCarbs", "adjustedFat", "adjustedCalories").
4. Napiši kratko stručno objašnjenje na srpskom ("nutriExplanation").

Odgovori isključivo u sledećem JSON formatu:
{
  "targetPct": { "protein": 35, "carbs": 40, "fat": 25 },
  "currentPct": { "protein": ${currentPpct}, "carbs": ${currentCpct}, "fat": ${currentFpct} },
  "adjustedProtein": 32,
  "adjustedCarbs": 36,
  "adjustedFat": 10,
  "adjustedCalories": 362,
  "adjustedIngredients": [
    "Sastojak 1...",
    "+ 70g nemasnog mladog sira (0.5% masti) za dodatak proteina",
    "Smanjena količina testenine/pirinča sa 80g na 55g"
  ],
  "adjustmentSteps": [
    "Povećan udeo proteina dodavanjem nemasnog mladog sira (+14g proteina).",
    "Prilagođena porcija ugljenih hidrata radi sprečavanja insulinskog skoka."
  ],
  "nutriExplanation": "Prilagođavanjem sastojaka recept dostiže optimalan balans od 35% proteina, 40% ugljenih hidrata i 25% masti..."
}`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());

    let targetPpct = 35;
    let targetCpct = 40;
    let targetFpct = 25;

    if (goal === 'odrzavanje') {
      targetPpct = 30;
      targetCpct = 47;
      targetFpct = 23;
    } else if (goal === 'misici') {
      targetPpct = 35;
      targetCpct = 45;
      targetFpct = 20;
    }

    const targetPcal = cal * (targetPpct / 100);
    const targetCcal = cal * (targetCpct / 100);
    const targetFcal = cal * (targetFpct / 100);

    const newP = Math.round(targetPcal / 4);
    const newC = Math.round(targetCcal / 4);
    const newF = Math.round(targetFcal / 9);

    const pDiff = newP - p;
    const cDiff = newC - c;

    const newIngredients = [...ingredients];
    const steps: string[] = [];

    if (pDiff > 3) {
      const addedQty = Math.round(pDiff * 4.5);
      newIngredients.push(
        `+ ${addedQty}g nemasnog mladog sira (0.5% masti) ili 2 belanceta (za +${pDiff}g proteina)`
      );
      steps.push(
        `Dodato ~${addedQty}g nemasnog mladog sira kako bi se proteini podigli sa ${currentPpct}% na ${targetPpct}%.`
      );
    }

    if (cDiff < -3) {
      steps.push(
        `Količina ugljenohidratne baze (pirinač/hleb/testenina) smanjena je za ~${Math.abs(
          cDiff * 2
        )}g kako bi se udeo ugljenih hidrata doveo na idealnih ${targetCpct}%.`
      );
    } else if (cDiff > 3) {
      newIngredients.push(
        `+ ${Math.round(cDiff * 1.5)}g ovsenih pahuljica ili integralnog pirinča za stabilnu energiju`
      );
      steps.push(
        `Dodata manja količina složenih ugljenih hidrata (+${cDiff}g) radi postizanja punog balansa energije.`
      );
    }

    return res.json({
      targetPct: { protein: targetPpct, carbs: targetCpct, fat: targetFpct },
      currentPct: { protein: currentPpct, carbs: currentCpct, fat: currentFpct },
      adjustedProtein: newP,
      adjustedCarbs: newC,
      adjustedFat: newF,
      adjustedCalories: cal,
      adjustedIngredients: newIngredients,
      adjustmentSteps:
        steps.length > 0 ? steps : ['Recept već ima idealno balansiran odnos makronutrijenata!'],
      nutriExplanation: `Prilagođavanjem sastojaka recept je optimizovan na tačnih ${targetPpct}% proteina, ${targetCpct}% ugljenih hidrata i ${targetFpct}% zdravih masti.`,
    });
  }
});

// 4. Endpoint for Smart Chat / Meal Variants Generation
apiRouter.post('/generate-variants', async (req, res) => {
  const { description, provider } = req.body;
  if (!description) {
    return res
      .status(400)
      .json({ error: 'Molimo unesite opis šta biste jeli ili pitanje o ishrani.' });
  }

  try {
    const prompt = `Ti si stručni, mio i autoritativni diplomirani nutricionista i savetnik za zdravu ishranu. Pratiš najnovije smernice i pravila zdrave i balansirane ishrane (prirodni celi sastojci, spremanje bez suvišnih prženih ulja i zaprški, dinstanje na vodi, proteinska stabilnost, izbegavanje rafinisanog šećera i belog pšeničnog brašna, pravilno hemijsko kombinovanje namirnica).

Korisnik je u čatu napisao sledeću poruku:
"${description}"

Zadatak:
1. Utvrdi prirodu korisnikove poruke:
   - Ako je poruka OPŠTE PITANJE O ISHRANI, NUTRICIONIZMU ILI DIJETETICI (npr. "zašto ne valja zaprška", "da li smem jaja uveče", "koliko vode treba da pijem", "kako iskombinovati proteine i ugljene hidrate", "šta su makronutrijenti"):
     - U polju "replyText" daj stručan, detaljan i srdačan odgovor na srpskom jeziku koji objašnjava biohemijske i fiziološke procese, pravila ishrane i dotične savete.
     - Polje "variants" u tom slučaju ostavi kao prazan niz [].
   - Ako poruka traži IDEJE ZA OBROK, ZDRAVI RECEPT ILI PRILAGOĐAVANJE SASTOJAKA (npr. "šta da skuvam sa tikvicama", "daj mi ideju za doručak sa jajima", "zdrav slatkiš sa bananom"):
     - U polju "replyText" napiši uvodnu poruku: "Evo 3 zdrave i balansirane varijante obroka koje sam pripremio na osnovu tvog opisa:"
     - U polju "variants" generiši tačno 3 detaljne, zdrave i balansirane varijante obroka.

Svaka varijanta u "variants" nizu (kada postoji) mora sadržati sledeća polja:
{
  "name": "[Kreativan naziv varijante na srpskom]",
  "description": "[Detaljniji opis jela i zašto je odličan izbor za zdravlje]",
  "ingredients": ["[Sastojak 1 sa količinom]", "[Sastojak 2]"],
  "prepTime": "[Vreme pripreme, npr. 20 min]",
  "calories": 280,
  "nutrition": {
    "protein": "[npr. 24g]",
    "carbs": "[npr. 12g]",
    "fat": "[npr. 4g]"
  },
  "instructions": ["[Korak 1]", "[Korak 2]"],
  "improvements": ["[Ideja 1 na SRPSKOM]", "[Ideja 2 na SRPSKOM]"],
  "improvementsEn": ["[Idea 1 in ENGLISH]", "[Idea 2 in ENGLISH]"],
  "funFact": "[Zabavna/naučna činjenica na SRPSKOM]",
  "funFactEn": "[Fun/scientific fact in ENGLISH]"
}

Odgovori ISKLJUČIVO u sledećoj JSON strukturi bez markdown oznaka:
{
  "replyText": "[Vaš tekstualni odgovor na pitanje ili uvod u recepte]",
  "variants": [ ... ]
}`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());

    const descLower = description.toLowerCase();
    const isQuestion =
      descLower.includes('zašto') ||
      descLower.includes('zasto') ||
      descLower.includes('kako') ||
      descLower.includes('da li') ||
      descLower.includes('koliko') ||
      descLower.includes('razlika') ||
      descLower.includes('savet') ||
      descLower.includes('voda') ||
      descLower.includes('ulje') ||
      descLower.includes('protein');

    if (isQuestion) {
      return res.json({
        replyText: `Kao vaš Nutri savetnik, evo odgovora vezanog za vaše pitanje: "${description}":\n\nU zdravoj ishrani ključ leži u stabilnom nivou glukoze u krvi i smanjenju sistemske inflamacije. Namirnice pripremajte bez prženja na ulju (dinstajte na vodi), izbegavajte pšenično brašno i industrijski šećer, a proteine kombinujte sa dosta zelenog povrća. Pravilna hidratacija (voda i nezaslađeni biljni čajevi) omogućava lakšu detoksikaciju i bolji rad metabolizma!`,
        variants: [],
      });
    }

    return res.json({
      replyText: 'Evo 3 zdrave varijante obroka koje sam pripremio na osnovu tvog opisa:',
      variants: [
        {
          name: `Zdrava Fit Varijanta: ${description}`,
          description:
            'Savršeno uravnoteženo jelo pripremljeno prema najstrožim pravilima zdravog redukcionog režima.',
          ingredients: [
            '150g nemasnog proteina (piletina, riba ili mladi sir)',
            '200g svežeg povrća dinstanog na vodi',
            '1 kašičica hladno ceđenog maslinovog ulja (dodati na kraju)',
          ],
          prepTime: '20 min',
          calories: 310,
          nutrition: {
            protein: '26g',
            carbs: '12g',
            fat: '8g',
          },
          instructions: [
            'Pripremite i operite sastojke.',
            'Dinstajte povrće na kapi vode dok ne omekša.',
            'Pripremite nemasni protein na teflonu bez dodavanja ulja.',
            'Sve pomešajte, sklonite sa vatre i prelijte sa kašičicom maslinovog ulja.',
          ],
          improvements: [
            'Dodajte kašičicu psilijum ljuspica za bolju probavu i gušću teksturu.',
            'Začinite svežim peršunom i belim lukom za izvrstan ukus bez suvišnih kalorija.',
            'Poslužite uz veliku činiju svežeg kupusa prelivenu limunovim sokom.',
          ],
          improvementsEn: [
            'Add a teaspoon of psyllium husk for better digestion and a thicker texture.',
            'Season with fresh parsley and garlic for great flavor without extra calories.',
            'Serve with a large bowl of fresh cabbage salad drizzled with lemon juice.',
          ],
          funFact:
            'Zeleno povrće dinstano na vodi zadržava većinu svojih aktivnih enzima i gvožđa, obezbeđujući stabilan insulin.',
          funFactEn:
            'Green vegetables steamed in water retain most of their active enzymes and iron, ensuring stable insulin.',
        },
        {
          name: 'Detoks Proteinsko Osveženje',
          description:
            'Izuzetno lagan obrok koji stimuliše detoksikaciju i ubrzava sagorevanje masnih naslaga.',
          ingredients: [
            '2 belanca',
            '150g tikvica i spanaća dinstanih na vodi',
            '50g nemasnog mladog sira (Ella sir)',
          ],
          prepTime: '15 min',
          calories: 190,
          nutrition: {
            protein: '18g',
            carbs: '8g',
            fat: '3g',
          },
          instructions: [
            'Tikvice isecite na kockice i dinstajte na umerenoj vatri sa spanaćem.',
            'Umutite belanca i prelijte preko povrća na tihoj vatri.',
            'Kada je gotovo, poslužite uz mladi sir sa strane.',
          ],
          improvements: [
            'Dodajte prstohvat kurkume u belanca za moćan protivupalni efekat.',
            'Pospite sa malo mlevenog lana za dodatne zdrave masti.',
          ],
          improvementsEn: [
            'Add a pinch of turmeric to egg whites for a powerful anti-inflammatory effect.',
            'Sprinkle with ground flaxseed for additional healthy fats.',
          ],
          funFact:
            'Belance jajeta sadrži albumin, najlakše svarljiv i najkompletniji protein koji momentalno hrani mišiće.',
          funFactEn:
            'Egg white contains albumin, the most easily digestible and complete protein that instantly nourishes muscles.',
        },
        {
          name: 'Zeleni Balans Tanjir',
          description:
            'Uravnotežen biljni tanjir prepun antioksidanata, kalcijuma i vlakana za maksimalno oslobađanje energije.',
          ingredients: [
            '150g brokolija i karfiola',
            '1 kašičica semenki bundeve',
            '100g kuvanog integralnog pirinča (ili kinoe)',
          ],
          prepTime: '25 min',
          calories: 260,
          nutrition: {
            protein: '10g',
            carbs: '38g',
            fat: '5g',
          },
          instructions: [
            'Kuvajte brokoli i karfiol na pari oko 10 minuta.',
            'Skuvajte integralni pirinač u trostrukoj količini vode.',
            'Pomešajte sastojke, pospite semenkama bundeve i dodajte malo limunovog soka.',
          ],
          improvements: [
            'Nakon kuvanja pirinča, ostavite ga poklopljenog 15 minuta u šerpi van ringle da potpuno nabubri.',
            'Prelijte hladno ceđenim lanenim uljem nakon serviranja za omega-3 balans.',
          ],
          improvementsEn: [
            'After cooking the rice, leave it covered for 15 minutes off the heat to fully swell.',
            'Drizzle with cold-pressed flaxseed oil after serving for omega-3 balance.',
          ],
          funFact:
            'Brokoli sadrži sulforafan, jedinjenje koje pruža izuzetnu podršku jetri u procesu detoksikacije.',
          funFactEn:
            'Broccoli contains sulforaphane, a compound that provides exceptional liver support during detoxification.',
        },
      ],
    });
  }
});

// 5. Endpoint for Generating On-Demand Recipe Improvements
apiRouter.post('/generate-improvements', async (req, res) => {
  const { title, ingredients, instructions, provider } = req.body;

  if (!title || !ingredients) {
    return res.status(400).json({ error: 'Molimo prosledite naziv i sastojke recepta.' });
  }

  try {
    const prompt = `Kao stručni kulinarski nutricionista i kuvar, analiziraj sledeći recept i ponudi kulinarska poboljšanja i naučne činjenice na srpskom i engleskom jeziku:
Naziv recepta: ${title}
Sastojci:
${Array.isArray(ingredients) ? ingredients.map((ing: string) => `- ${ing}`).join('\n') : ingredients}
Priprema:
${Array.isArray(instructions) ? instructions.join('\n') : instructions || 'Klasična laka priprema.'}

Zadatak:
1. Generiši tačno 3 visoko-profesionalne, zdrave i inovativne kulinarske ideje za poboljšanje ovog recepta (npr. poboljšanje teksture, dodavanje prebiotskih vlakana poput psilijuma, prirodna karamelizacija voća bez šećera, hrskavi kontrasti, pojačanje nutritivnog profila). Svaka ideja treba da bude kratka, jasna, i praktična (od 15 do 30 reči). Obezbedi ih i na srpskom ("improvements") i na engleskom ("improvementsEn").
2. Ponudi jednu fascinantnu naučnu/nutritivnu činjenicu o sastojcima ovog jela (biohemijski uticaj, apsorpcija antioksidanasa, stabilizacija šećera u krvi, sporo varenje proteina itd.) i na srpskom ("funFact") i na engleskom ("funFactEn").

Vrati rezultat isključivo u sledećem JSON formatu:
{
  "improvements": [
    "[Prva kulinarska ideja za poboljšanje na SRPSKOM]",
    "[Druga kulinarska ideja za poboljšanje na SRPSKOM]",
    "[Treća kulinarska ideja za poboljšanje na SRPSKOM]"
  ],
  "improvementsEn": [
    "[First culinary improvement idea in ENGLISH]",
    "[Second culinary improvement idea in ENGLISH]",
    "[Third culinary improvement idea in ENGLISH]"
  ],
  "funFact": "[Zabavna i naučna činjenica o sastojcima ili uticaju ovog obroka na SRPSKOM]",
  "funFactEn": "[Fun and scientific fact about ingredients or impact of this meal in ENGLISH]"
}
Odgovori isključivo u gorenavedenoj JSON strukturi sa traženim dvojezičnim poljima.`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());
    return res.json({
      improvements: [
        'Dodajte kašičicu psilijum ljuspica za bolju teksturu i varenje.',
        'Koristite isključivo hladno ceđeno maslinovo ulje na kraju pripreme.',
        'Poslužite uz obilje sveže sezonske salate prelivene limunovim sokom.',
      ],
      improvementsEn: [
        'Add a teaspoon of psyllium husk for better texture and digestion.',
        'Use exclusively cold-pressed olive oil at the very end of preparation.',
        'Serve with plenty of fresh seasonal salad drizzled with lemon juice.',
      ],
      funFact:
        'Ovaj obrok sadrži visokokvalitetne sastojke koji stabilizuju nivo šećera u krvi i obezbeđuju dugotrajnu sitost.',
      funFactEn:
        'This meal contains high-quality ingredients that stabilize blood sugar levels and provide long-lasting satiety.',
    });
  }
});

// 6. Endpoint for Scraping and Parsing a Web Recipe
apiRouter.post('/scrape-recipe', async (req, res) => {
  const { url, provider } = req.body;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Molimo unesite validan URL recepta.' });
  }

  const safeUrl = await validateSafeRecipeUrl(url);
  if (!safeUrl) {
    return res.status(400).json({ error: 'Uneseni URL nije podržan ili nije javno dostupan.' });
  }

  let rawText = '';
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const fetchResponse = await fetch(safeUrl.toString(), {
      signal: controller.signal,
      redirect: 'manual',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept-Language': 'sr,hr,bs,en;q=0.9',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      },
    });
    clearTimeout(timeoutId);

    if (fetchResponse.ok) {
      const html = await fetchResponse.text();
      rawText = html
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
        .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
        .replace(/<head\b[^<]*(?:(?!<\/head>)<[^<]*)*<\/head>/gi, ' ')
        .replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, ' ')
        .replace(/<!--[\s\S]*?-->/g, ' ')
        .replace(/<\/?[^>]+(>|$)/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 25000);
    }
  } catch (fetchErr: any) {
    console.warn('Scraping fetch failed, proceeding with URL grounding:', fetchErr?.message);
  }

  try {
    const prompt = `Zadatak: Analiziraj i ekstrahuj recept sa interneta i pretvori ga u struktuiran, zdrav i ukusan format recepta na srpskom jeziku po pravilima zdrave ishrane (prirodni, zdravi celi sastojci, bez suvišnih masti).

URL recepta: ${safeUrl.toString()}
Sirovi tekstualni podaci sa stranice (ako su dostupni):
${rawText ? rawText : '(Nisu dostupni, molimo te iskoristi svoje znanje ili URL da rekonstruišeš ovaj recept)'}

Tvoj zadatak je da na osnovu ovih podataka generišeš detaljan i zdrav recept prilagođen srpskom govornom području. Prilagodi sastojke ako sadrže nezdrave elemente (npr. zameni beli šećer medom, javorovim sirupom, agava sirupom ili stevijom; zameni belo brašno integralnim, speltinim ili ovsenim; smanji količinu nezdravih ulja/masti).

Vrati rezultat isključivo u sledećem JSON formatu bez ikakvih markdown oznaka (nemoj stavljati \`\`\`json):
{
  "title": "[Izvučeni ili rekonstruisani naziv recepta]",
  "prepTime": 25,
  "calories": 320,
  "protein": 12,
  "carbs": 35,
  "fat": 8,
  "ingredients": [
    "[Sastojak 1 sa jasnom količinom]",
    "[Sastojak 2 sa jasnom količinom]"
  ],
  "instructions": [
    "[Jasni korak 1]",
    "[Jasni korak 2]"
  ],
  "difficulty": "Lako",
  "funFact": "[Zanimljiva, naučna ili edukativna kulinarska činjenica o sastojcima iz ovog recepta na srpskom jeziku]"
}`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());
    const urlName =
      safeUrl.pathname.split('/').pop()?.replace(/-/g, ' ').replace(/\.[^/.]+$/, '') ||
      'Uvezeni Recept';
    const cleanName = urlName.charAt(0).toUpperCase() + urlName.slice(1);

    return res.json({
      title: `Zdrava verzija: ${cleanName}`,
      prepTime: 25,
      calories: 340,
      protein: 15,
      carbs: 38,
      fat: 10,
      ingredients: [
        '200g bazičnih sastojaka za ovaj recept',
        '1 kašika zdravih prirodnih začina (origano, bosiljak, biber)',
        '1 kašičica hladno ceđenog maslinovog ulja (dodati na kraju)',
      ],
      instructions: [
        'Očistite i naseckajte bazične sastojke.',
        'Dinstajte sve na kapi vode umesto prženja na ulju kako biste izbegli stvaranje loših masti.',
        'Pred kraj kuvanja dodajte prirodne začine po želji.',
        'Sklonite sa vatre i prelijte sa kašičicom maslinovog ulja pre serviranja.',
      ],
      difficulty: 'Lako',
      funFact:
        'Prilagođavanjem tradicionalnih recepata i eliminacijom zaprški i rafinisanih ulja štedite preko 200 kcal po obroku!',
    });
  }
});

// 7. Endpoint for translating a recipe dynamically to English
apiRouter.post('/translate-recipe', async (req, res) => {
  const { title, ingredients, instructions, funFact, subcategory, provider } = req.body;

  if (!title || !ingredients) {
    return res.status(400).json({ error: 'Molimo prosledite naziv i sastojke za prevod.' });
  }

  try {
    const prompt = `Translate the following culinary recipe details into professional, clean, and accurate culinary English:
Title: ${title}
Ingredients:
${Array.isArray(ingredients) ? ingredients.map((ing: string) => `- ${ing}`).join('\n') : ingredients}
Instructions:
${
  Array.isArray(instructions)
    ? instructions.map((inst: string, idx: number) => `${idx + 1}. ${inst}`).join('\n')
    : instructions
}
${funFact ? `Fun Fact: ${funFact}` : ''}
${subcategory ? `Subcategory: ${subcategory}` : ''}

Rules:
1. Translate ingredients clearly, preserving numbers and units (e.g., "1 krompir" -> "1 potato", "2–3 šolje" -> "2-3 cups").
2. Translate cooking steps elegantly.
3. Keep the JSON structure exactly as requested below.

Response Format (return ONLY valid JSON, do not wrap in markdown code blocks or add notes):
{
  "title": "[Translated Title]",
  "ingredients": [
    "[Translated Ingredient 1]",
    "[Translated Ingredient 2]"
  ],
  "instructions": [
    "[Translated Instruction 1]",
    "[Translated Instruction 2]"
  ],
  "funFact": "[Translated Fun Fact, or empty string if not provided]",
  "subcategory": "[Translated Subcategory, or empty string if not provided]"
}
All JSON fields must be fully translated to English.`;

    const result = await generateAIJson(prompt, { provider });
    res.setHeader('X-AI-Provider', result.provider);
    return res.json(result.data);
  } catch {
    res.setHeader('X-AI-Provider', 'fallback');
    res.setHeader('X-AI-Fallback-Reason', getFallbackReasonHeader());
    const translatedData = offlineTranslateRecipe(
      title,
      ingredients,
      instructions,
      funFact,
      subcategory
    );
    return res.json(translatedData);
  }
});

// 8. Endpoint to dynamically list all custom uploaded images in public/images
apiRouter.get('/local-images', (_req, res) => {
  try {
    const dirPath = path.join(process.cwd(), 'public', 'images');
    if (!fs.existsSync(dirPath)) {
      return res.json([]);
    }
    const files = fs.readdirSync(dirPath);
    const imageFiles = files.filter((file) => /\.(jpe?g|png|webp|gif|svg)$/i.test(file));
    return res.json(imageFiles);
  } catch (error: any) {
    console.error('Greška pri čitanju slika:', error);
    return res.status(500).json({ error: 'Neuspešno čitanje lokalnih slika.' });
  }
});

// Default Express app export for Vercel Serverless Functions (/api/index)
const app = express();
app.use(express.json());
app.use('/api', apiRouter);
app.use('/', apiRouter);

export default app;
