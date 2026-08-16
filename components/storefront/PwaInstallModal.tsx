'use client';

import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Check, ArrowRight, Share } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const PWA_STORAGE_KEY = 'tipis2_pwa_dismiss_date';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PwaInstallModal: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [dontShowToday, setDontShowToday] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed / standalone
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Check iOS
    const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent.toLowerCase());
    setIsIOS(isIosDevice);

    // Check localStorage for today's dismissal date
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const dismissedDate = localStorage.getItem(PWA_STORAGE_KEY);

    if (dismissedDate === today) {
      // User explicitly checked "Jangan tampilkan lagi" today
      return;
    }

    // Listen for Chrome/Android beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Show popup after brief delay on initial load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 800);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      clearTimeout(timer);
    };
  }, []);

  const handleClose = () => {
    if (dontShowToday) {
      const today = new Date().toISOString().slice(0, 10);
      localStorage.setItem(PWA_STORAGE_KEY, today);
    } else {
      // If NOT checked, remove so it reappears on refresh
      localStorage.removeItem(PWA_STORAGE_KEY);
    }
    setIsOpen(false);
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        handleClose();
      }
      setDeferredPrompt(null);
    } else if (isIOS) {
      // Keep open to show iOS instructions
    } else {
      // Browser fallback
      handleClose();
    }
  };

  if (!isOpen || isInstalled) return null;

  return (
    <div 
      id="pwa-install-modal-overlay" 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div 
        id="pwa-install-modal-card"
        className="w-full max-w-md bg-[#121212] border border-[#C5A059]/30 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden text-white animate-in slide-in-from-bottom-6 duration-300"
      >
        {/* Background accent */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          id="pwa-close-btn"
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="space-y-4 pt-1">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1C1C1C] to-[#0A0A0A] border border-[#C5A059]/40 flex items-center justify-center p-1.5 shrink-0 shadow-lg overflow-hidden">
              <img src="/brand/tipis2-icon.png" alt="tipis2" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase font-bold">
                {t.pwaBadge}
              </span>
              <h3 className="text-lg font-bold text-white leading-tight">
                {t.pwaTitle}
              </h3>
            </div>
          </div>

          <p className="text-xs text-white/70 leading-relaxed">
            {t.pwaDesc}
          </p>

          {/* Quick benefits */}
          <div className="grid grid-cols-2 gap-2 text-[11px] text-white/80 py-1">
            <div className="flex items-center gap-1.5 bg-white/5 p-2 rounded-xl border border-white/5">
              <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>Akses Cepat 1-Klik</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 p-2 rounded-xl border border-white/5">
              <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>Offline Browsing</span>
            </div>
          </div>

          {/* iOS Specific Instructions Helper */}
          {isIOS && (
            <div className="bg-[#181818] border border-white/10 rounded-2xl p-3 text-xs text-white/80 space-y-1.5">
              <div className="flex items-center gap-2 text-[#C5A059] font-medium">
                <Share className="w-4 h-4" />
                <span>Petunjuk Install di iPhone/iPad:</span>
              </div>
              <p className="text-[11px] text-white/60">
                1. Ketuk ikon <strong>Share</strong> (Bagikan) di Safari bawah.<br />
                2. Gulir dan pilih <strong>"Add to Home Screen"</strong> (Tambah ke Layar Utama).
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              id="pwa-install-action-btn"
              onClick={handleInstallClick}
              className="w-full bg-[#C5A059] hover:bg-[#B38F4D] active:scale-[0.98] text-black font-bold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t.pwaInstallBtn}</span>
            </button>

            <button
              id="pwa-dismiss-btn"
              onClick={handleClose}
              className="w-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white py-2.5 px-4 rounded-xl text-xs font-medium transition-colors"
            >
              {t.pwaCloseBtn}
            </button>
          </div>

          {/* Checkbox: Jangan tampilkan lagi hari ini */}
          <div className="pt-2 border-t border-white/5 flex items-center justify-center">
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-white/60 hover:text-white select-none">
              <input
                id="pwa-dont-show-checkbox"
                type="checkbox"
                checked={dontShowToday}
                onChange={(e) => setDontShowToday(e.target.checked)}
                className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#C5A059] focus:ring-[#C5A059] focus:ring-offset-0 cursor-pointer"
              />
              <span className="text-[11px]">{t.pwaDontShowAgain}</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
