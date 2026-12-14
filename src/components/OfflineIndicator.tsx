import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  language?: 'sr' | 'en';
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ language = 'sr' }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="offline-indicator"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 flex items-center gap-2 rounded-2xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xl border border-amber-400/40"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span className="h-2 w-2 rounded-full bg-white animate-pulse shrink-0" />
      <span>
        {language === 'en'
          ? 'Offline Mode — Cached recipes and meal plans are available.'
          : 'Offline režim — Sačuvani recepti i planovi su dostupni bez interneta.'}
      </span>
    </div>
  );
};
