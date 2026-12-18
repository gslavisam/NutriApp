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
  available?: boolean;
  status?: AIProviderHealthStatus;
}

export interface AIProvidersStatus {
  defaultProvider: AIProviderSelection;
  anyConfigured: boolean;
  anyAvailable?: boolean;
  providers: AIProviderInfo[];
}

const STORAGE_KEY = 'zdrava_ishrana_ai_provider';
export const AI_PROVIDER_EVENT = 'nutriapp-ai-provider-changed';
export const AI_STATUS_REFRESH_EVENT = 'nutriapp-ai-status-refresh';

export function getSelectedAIProvider(): AIProviderSelection {
  if (typeof window === 'undefined') return 'auto';
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'auto' || saved === 'gemini' || saved === 'groq' || saved === 'openrouter') {
    return saved;
  }
  return 'auto';
}

export function setSelectedAIProvider(provider: AIProviderSelection): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, provider);
  window.dispatchEvent(new CustomEvent(AI_PROVIDER_EVENT, { detail: provider }));
}

export function notifyAIProvidersRefresh(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(AI_STATUS_REFRESH_EVENT));
}

export async function fetchAIProvidersStatus(): Promise<AIProvidersStatus | null> {
  try {
    const res = await fetch('/api/ai-providers');
    if (!res.ok) return null;
    return (await res.json()) as AIProvidersStatus;
  } catch {
    return null;
  }
}
