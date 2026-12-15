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

const STORAGE_KEY = 'zdrava_ishrana_ai_provider';
export const AI_PROVIDER_EVENT = 'nutriapp-ai-provider-changed';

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

export async function fetchAIProvidersStatus(): Promise<AIProvidersStatus | null> {
  try {
    const res = await fetch('/api/ai-providers');
    if (!res.ok) return null;
    return (await res.json()) as AIProvidersStatus;
  } catch {
    return null;
  }
}
