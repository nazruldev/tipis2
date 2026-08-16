'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/lib/storefront/translations';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, availableLanguages } = useLanguage();

  return (
    <>
      <label className="sm:hidden sr-only" htmlFor="language-select-mobile">
        Language
      </label>
      <select
        id="language-select-mobile"
        className="sm:hidden bg-[#181818] border border-white/10 text-[10px] font-mono font-bold text-[#C5A059] rounded-lg px-1.5 py-1 max-w-[3.25rem]"
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        aria-label="Language"
      >
        {availableLanguages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>

      <div
        id="language-selector-pills"
        className="hidden sm:inline-flex items-center bg-[#181818] p-0.5 sm:p-1 rounded-xl border border-white/10 shadow-inner"
        role="group"
        aria-label="Language Selector"
      >
        {availableLanguages.map((lang) => {
          const isSelected = lang.code === language;
          return (
            <button
              key={lang.code}
              id={`lang-btn-${lang.code}`}
              type="button"
              onClick={() => setLanguage(lang.code as Language)}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-mono font-bold tracking-wider rounded-lg transition-all ${
                isSelected
                  ? 'bg-[#C5A059] text-black shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>
    </>
  );
};
