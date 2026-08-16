'use client';

import React, { useState, useEffect } from 'react';
import { ShieldAlert, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Tipis2Logo } from './Tipis2Logo';
import { useLanguage } from '@/context/LanguageContext';

export const AgeGateModal: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [underAgeWarning, setUnderAgeWarning] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('tipis2_age_verified_21');
    if (!verified) {
      setIsOpen(true);
    }
  }, []);

  const handleConfirmAge = () => {
    localStorage.setItem('tipis2_age_verified_21', 'true');
    setIsOpen(false);
  };

  const handleUnderAge = () => {
    setUnderAgeWarning(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Heavy dark backdrop */}
      <div className="fixed inset-0 bg-black/90 backdrop-blur-md" />

      <div
        id="age-verification-modal"
        className="relative w-full max-w-md bg-[#161616] border border-white/10 rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-white text-center space-y-5 sm:space-y-6 animate-in zoom-in-95"
      >
        {/* Tipis2 Logo */}
        <div className="flex items-center justify-center mx-auto">
          <Tipis2Logo size="lg" showTagline={false} />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-[10px] font-semibold tracking-widest text-[#C5A059] uppercase">
            {t.ageGateBadge}
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-normal text-white pt-1">
            {t.ageGateTitle}
          </h2>
          <p className="text-xs text-white/60 leading-relaxed max-w-xs mx-auto">
            {t.ageGateDesc}
          </p>
        </div>

        {underAgeWarning ? (
          <div className="bg-rose-950/40 border border-rose-800/60 p-4 rounded-2xl text-xs text-rose-300 space-y-2">
            <div className="flex items-center justify-center gap-1.5 font-medium text-rose-200 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{t.accessDenied}</span>
            </div>
            <p className="text-white/60">
              {t.accessDeniedDesc}
            </p>
            <a
              href="https://google.com"
              className="inline-block mt-2 text-xs text-white/40 underline hover:text-white"
            >
              {t.leavePage}
            </a>
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            <button
              id="confirm-age-21-btn"
              onClick={handleConfirmAge}
              className="w-full flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold py-3.5 rounded-2xl text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.confirmAgeBtn}</span>
            </button>

            <button
              id="deny-age-under-21-btn"
              onClick={handleUnderAge}
              className="w-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white font-medium py-3 rounded-2xl text-xs uppercase tracking-wider border border-white/5 transition-colors"
            >
              {t.denyAgeBtn}
            </button>
          </div>
        )}

        <div className="text-[10px] text-white/40 flex items-center justify-center gap-1.5 pt-1 uppercase tracking-wider">
          <ShieldAlert className="w-3.5 h-3.5 text-white/40" />
          <span>Drink Responsibly</span>
        </div>
      </div>
    </div>
  );
};
