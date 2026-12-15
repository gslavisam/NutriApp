import React, { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';
import {
  AIProviderSelection,
  AIProvidersStatus,
  AI_PROVIDER_EVENT,
  fetchAIProvidersStatus,
  getSelectedAIProvider,
  setSelectedAIProvider,
} from '../utils/aiProviderClient';

interface AIProviderSelectorProps {
  language?: 'sr' | 'en';
  variant?: 'dark' | 'light';
}

export const AIProviderSelector: React.FC<AIProviderSelectorProps> = ({
  language = 'sr',
  variant = 'dark',
}) => {
  const [status, setStatus] = useState<AIProvidersStatus | null>(null);
  const [selected, setSelected] = useState<AIProviderSelection>(getSelectedAIProvider);

  useEffect(() => {
    let mounted = true;
    fetchAIProvidersStatus().then((data) => {
      if (mounted && data) {
        setStatus(data);
      }
    });

    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<AIProviderSelection>;
      if (custom.detail) {
        setSelected(custom.detail);
      } else {
        setSelected(getSelectedAIProvider());
      }
    };

    window.addEventListener(AI_PROVIDER_EVENT, handleSync);
    return () => {
      mounted = false;
      window.removeEventListener(AI_PROVIDER_EVENT, handleSync);
    };
  }, []);

  const configuredProviders = status?.providers.filter((p) => p.configured) ?? [];
  const activeCount = configuredProviders.length;

  const selectCls =
    variant === 'dark'
      ? 'bg-white/10 text-theme-accent border-white/15 hover:bg-white/15 focus:ring-theme-accent/40'
      : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200/70 focus:ring-theme-primary/20';

  const optionCls = 'bg-white text-stone-900';

  return (
    <div className="flex items-center gap-1.5" title={language === 'en' ? 'Active server AI provider' : 'Aktivni AI provajder na serveru'}>
      <span
        className={`h-2 w-2 rounded-full shrink-0 ${
          activeCount > 0 ? 'bg-emerald-400' : 'bg-amber-400'
        }`}
      />
      <Cpu className={`w-3.5 h-3.5 shrink-0 ${variant === 'dark' ? 'text-theme-accent/80' : 'text-stone-500'}`} />
      <select
        aria-label={language === 'en' ? 'AI Provider' : 'AI Provajder'}
        value={selected}
        onChange={(e) => {
          const val = e.target.value as AIProviderSelection;
          setSelected(val);
          setSelectedAIProvider(val);
        }}
        className={`rounded-xl border px-2 py-1 text-[10px] font-bold focus:outline-none focus:ring-2 transition cursor-pointer max-w-[175px] truncate ${selectCls}`}
      >
        <option value="auto" className={optionCls}>
          {language === 'en'
            ? `Auto (${activeCount > 0 ? `${activeCount} active` : 'Local'})`
            : `Auto (${activeCount > 0 ? `${activeCount} aktivna` : 'Lokalni'})`}
        </option>
        {(status?.providers ?? []).map((p) => (
          <option
            key={p.id}
            value={p.id}
            disabled={!p.configured}
            className={optionCls}
          >
            {p.configured ? `✓ ${p.label} (${p.model})` : `○ ${p.label} (nije podešen)`}
          </option>
        ))}
      </select>
    </div>
  );
};
