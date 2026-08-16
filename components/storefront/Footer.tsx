'use client';

import React from 'react';
import { ShieldAlert, PhoneCall, Mail, MapPin } from 'lucide-react';
import { Tipis2Logo } from './Tipis2Logo';
import { useLanguage } from '@/context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 text-white/50 text-xs py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Main Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-4 col-span-2 lg:col-span-1 min-w-0">
            <Tipis2Logo size="md" />
            <p className="text-white/40 text-xs leading-relaxed">
              {t.footerTagline}
            </p>
            <div className="text-xs text-[#C5A059] font-medium flex items-center gap-1.5">
              <span>🔒</span>
              <span>100% Original & Tersegel Rapi</span>
            </div>
          </div>

          <div className="space-y-3 min-w-0">
            <h4 className="font-serif text-white text-xs uppercase tracking-widest">
              {t.categoriesTitle}
            </h4>
            <ul className="space-y-2 text-white/40 text-xs">
              <li><a href="/katalog/vodka" className="hover:text-[#C5A059] transition-colors">Vodka Super-Premium</a></li>
              <li><a href="/katalog/whiskey" className="hover:text-[#C5A059] transition-colors">Whiskey & Single Malt Scotch</a></li>
              <li><a href="/katalog/beer" className="hover:text-[#C5A059] transition-colors">Craft Beer, Lager & Cider</a></li>
              <li><a href="/katalog/wine" className="hover:text-[#C5A059] transition-colors">Champagne & Fine Wine</a></li>
              <li><a href="/katalog/gin" className="hover:text-[#C5A059] transition-colors">Japanese Gin & Korean Soju</a></li>
            </ul>
          </div>

          <div className="space-y-3 min-w-0">
            <h4 className="font-serif text-white text-xs uppercase tracking-widest">
              {t.servicesContactTitle}
            </h4>
            <ul className="space-y-2.5 text-white/40 text-xs">
              <li className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>WhatsApp: +62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>orders@tipis2.id</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Senopati, SCBD & PIK Hub, Jakarta</span>
              </li>
              <li>
                <a href="/aturan" className="hover:text-[#C5A059] transition-colors">
                  Aturan Pengiriman & Penukaran
                </a>
              </li>
            </ul>
          </div>

          {/* Responsible Warning */}
          <div className="bg-[#121212] border border-white/5 p-4 sm:p-5 rounded-2xl space-y-2.5 col-span-2 lg:col-span-1">
            <div className="flex items-center gap-1.5 text-[#C5A059] font-medium text-xs">
              <ShieldAlert className="w-4 h-4" />
              <span className="uppercase tracking-wider">{t.ageGateBadge}</span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed">
              {t.footerWarning}
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} TIPIS2. All rights reserved.</p>
          <p className="flex items-center gap-1 text-white/30">
            {t.footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
