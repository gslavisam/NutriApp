import React, { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';
import {
  AIProviderInfo,
  AIProviderSelection,
  AIProvidersStatus,
  AI_PROVIDER_EVENT,
  AI_STATUS_REFRESH_EVENT,
  fetchAIProvidersStatus,
  getSelectedAIProvider,
  setSelectedAIProvider,
} from '../utils/aiProviderClient';

interface AIProviderSelectorProps {
  language?: 'sr' | 'en';
  variant?: 'dark' | 'light';
}

function formatProviderOption(p: AIProviderInfo, language: 'sr' | 'en'): string {
  const isEn = language === 'en';
  if (!p.configured || p.status === 'unconfigured') {
    return `○ ${p.label} (${isEn ? 'not set' : 'nije podešen'})`;
  }
  if (p.status === 'billing_depleted') {
    return `⚠ ${p.label} (${isEn ? 'no credits' : 'nema kredita'})`;
  }
  if (p.status === 'rate_limited') {
    return `⏳ ${p.label} (${isEn ? 'rate limited' : 'limit dostignut'})`;
  }
  if (p.status === 'auth_error') {
    return `⚠ ${p.label} (${isEn ? 'key error' : 'greška ključa'})`;
  }
  return `✓ ${p.label} (${p.model})`;
}

export const AIProviderSelector: React.FC<AIProviderSelectorProps> = ({
  language = 'sr',
  variant = 'dark',
}) => {
  const [status, setStatus] = useState<AIProvidersStatus | null>(null);
  const [selected, setSelected] = useState<AIProviderSelection>(getSelectedAIProvider);

  useEffect(() => {
    let mounted = true;

    const loadStatus = () => {
      fetchAIProvidersStatus().then((data) => {
        if (mounted && data) {
          setStatus(data);
        }
      });
    };

    loadStatus();

    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<AIProviderSelection>;
      if (custom.detail) {
        setSelected(custom.detail);
      } else {
        setSelected(getSelectedAIProvider());
      }
    };

    window.addEventListener(AI_PROVIDER_EVENT, handleSync);
    window.addEventListener(AI_STATUS_REFRESH_EVENT, loadStatus);
    return () => {
      mounted = false;
      window.removeEventListener(AI_PROVIDER_EVENT, handleSync);
      window.removeEventListener(AI_STATUS_REFRESH_EVENT, loadStatus);
    };
  }, []);

  const configuredProviders = status?.providers.filter((p) => p.configured) ?? [];
  const availableProviders =
    status?.providers.filter((p) => (p.available !== undefined ? p.available : p.configured)) ?? [];
  const availableCount = availableProviders.length;
  const hasBillingIssue = configuredProviders.some((p) => p.status === 'billing_depleted');

  const selectCls =
    variant === 'dark'
      ? 'bg-white/10 text-theme-accent border-white/15 hover:bg-white/15 focus:ring-theme-accent/40'
      : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200/70 focus:ring-theme-primary/20';

  const optionCls = 'bg-white text-stone-900';

  const dotCls =
    availableCount > 0 ? 'bg-emerald-400' : configuredProviders.length > 0 ? 'bg-amber-400' : 'bg-stone-400';

  const titleText = hasBillingIssue && availableCount === 0
    ? language === 'en'
      ? 'Gemini credits depleted — add Groq/OpenRouter key or top up Gemini billing. Using local fallback.'
      : 'Gemini krediti su potrošeni — dodaj Groq/OpenRouter ključ ili dopuni Gemini nalog. Koristi se lokalni šablon.'
    : language === 'en'
    ? 'Active server AI provider'
    : 'Aktivni AI provajder na serveru';

  return (
    <div className="flex items-center gap-1.5" title={titleText}>
      <span className={`h-2 w-2 rounded-full shrink-0 ${dotCls}`} />
      <Cpu className={`w-3.5 h-3.5 shrink-0 ${variant === 'dark' ? 'text-theme-accent/80' : 'text-stone-500'}`} />
      <select
        aria-label={language === 'en' ? 'AI Provider' : 'AI Provajder'}
        value={selected}
        onFocus={() => {
          fetchAIProvidersStatus().then((data) => {
            if (data) setStatus(data);
          });
        }}
        onChange={(e) => {
          const val = e.target.value as AIProviderSelection;
          setSelected(val);
          setSelectedAIProvider(val);
        }}
        className={`rounded-xl border px-2 py-1 text-[10px] font-bold focus:outline-none focus:ring-2 transition cursor-pointer max-w-[200px] truncate ${selectCls}`}
      >
        <option value="auto" className={optionCls}>
          {language === 'en'
            ? `Auto (${availableCount > 0 ? `${availableCount} ready` : 'Local'})`
            : `Auto (${availableCount > 0 ? `${availableCount} aktivna` : 'Lokalni'})`}
        </option>
        {(status?.providers ?? []).map((p) => (
          <option
            key={p.id}
            value={p.id}
            disabled={!p.configured || p.available === false}
            className={optionCls}
          >
            {formatProviderOption(p, language === 'en' ? 'en' : 'sr')}
          </option>
        ))}
      </select>
    </div>
  );
};
