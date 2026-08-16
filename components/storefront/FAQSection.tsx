'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-10 sm:py-20 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-3 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#C5A059] font-medium">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faqBadge}</span>
          </div>
          <h2 className="font-serif text-xl sm:text-3xl font-normal text-white">
            {t.faqTitle}
          </h2>
          <p className="text-xs sm:text-sm text-white/50">
            {t.faqDesc}
          </p>
        </div>

        <div className="space-y-3">
          {(t.faqs || []).map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#121212] border border-white/5 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 sm:gap-4 font-normal text-sm sm:text-base text-white/90 hover:text-white transition-colors"
                >
                  <span className="font-medium text-[13px] sm:text-base leading-snug">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C5A059] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-xs sm:text-sm text-white/60 leading-relaxed border-t border-white/5 pt-3.5 bg-[#161616]/40 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact banner */}
        <div className="mt-8 sm:mt-12 bg-[#121212] border border-white/10 p-5 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg text-white">
              {t.faqContactTitle}
            </h4>
            <p className="text-xs text-white/50">
              {t.faqContactDesc}
            </p>
          </div>

          <a
            href="https://wa.me/6281234567890?text=Halo%20TIPIS2,%20saya%20tertarik%20untuk%20party%20supply%20grosir"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 flex items-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider active:scale-95 transition-all shadow-md"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{t.faqContactBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
