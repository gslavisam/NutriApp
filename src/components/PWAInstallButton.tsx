import React, { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language?: 'sr' | 'en';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ language = 'sr' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        id="pwa-install-btn"
        onClick={install}
        className="flex items-center gap-1.5 rounded-xl bg-theme-primary px-3 py-1.5 text-[11px] font-bold text-theme-accent shadow-sm hover:opacity-90 transition shrink-0 whitespace-nowrap"
      >
        <Download className="w-3.5 h-3.5" />
        <span>{language === 'en' ? 'Install App' : 'Instaliraj app'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          id="pwa-ios-install-btn"
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 rounded-xl border border-theme-primary/25 bg-theme-primary/5 px-3 py-1.5 text-[11px] font-bold text-theme-primary hover:bg-theme-primary/10 transition shrink-0 whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{language === 'en' ? 'Install on iOS' : 'Dodaj na ekran'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-stone-100 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-theme-primary text-theme-accent flex items-center justify-center font-bold text-base">
                    🥗
                  </div>
                  <h3 className="font-display text-base font-extrabold text-stone-900">
                    {language === 'en' ? 'Install NutriApp on iOS' : 'Instaliraj na iPhone / iPad'}
                  </h3>
                </div>
                <button
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 rounded-xl text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-stone-600 bg-stone-50 p-4 rounded-2xl border border-stone-100">
                <div className="flex items-start gap-2.5">
                  <Share className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                  <p>
                    {language === 'en' ? (
                      <>
                        1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                      </>
                    ) : (
                      <>
                        1. Dodirni dugme <strong>Deli (Share)</strong> u donjoj ili gornjoj traci Safarija.
                      </>
                    )}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <PlusSquare className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                  <p>
                    {language === 'en' ? (
                      <>
                        2. Scroll down and tap <strong>Add to Home Screen</strong>.
                      </>
                    ) : (
                      <>
                        2. Skroluj naniže i izaberi <strong>Dodaj na početni ekran (Add to Home Screen)</strong>.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-2xl bg-theme-primary py-2.5 text-xs font-bold text-theme-accent hover:opacity-90 transition"
              >
                {language === 'en' ? 'Got it' : 'Razumem'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
