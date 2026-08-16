'use client';

import React from 'react';
import { ShoppingBag, Search, ShieldCheck, PhoneCall } from 'lucide-react';
import { formatRupiah } from '@/lib/storefront/formatters';
import { Tipis2Logo } from './Tipis2Logo';
import { LanguageSelector } from './LanguageSelector';
import { AuthButtons } from './AuthButtons';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenSearch,
}) => {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5">
      <div className="bg-[#121212] border-b border-white/5 text-xs py-1 sm:py-1.5 px-3 sm:px-4 text-white/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 min-h-7">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 font-semibold text-[#C5A059] bg-[#C5A059]/10 px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] tracking-widest uppercase border border-[#C5A059]/20 shrink-0">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A059]" /> {t.badge21}
            </span>
            <span className="hidden md:inline text-white/50 text-[11px] tracking-wide truncate">
              {t.navGuarantee}
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-3 text-white/50 text-xs shrink-0">
            <span className="hidden lg:inline text-[11px]">{t.navHours}</span>
            <a
              href="https://wa.me/6281234567890?text=Halo%20TIPIS2,%20saya%20mau%20konsultasi%20pemesanan%20minuman"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#C5A059] hover:text-[#B38F4D] text-[11px] font-medium transition-colors tracking-wide"
            >
              <PhoneCall className="w-3 h-3" />
              <span className="hidden md:inline">WA: +62 812-3456-7890</span>
            </a>
            <div className="border-l border-white/10 pl-1.5 sm:pl-2 flex items-center gap-1.5 sm:gap-2">
              <AuthButtons />
              <LanguageSelector />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-20 gap-2 sm:gap-4">
          <Link
            href="/"
            className="cursor-pointer flex items-center min-w-0 shrink"
            id="brand-logo-btn"
          >
            <Tipis2Logo size="md" showTagline={true} />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              id="search-trigger-nav-btn"
              type="button"
              onClick={onOpenSearch}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#121212] border border-white/10 hover:border-[#C5A059]/50 text-white/80 hover:text-[#C5A059] flex items-center justify-center transition-all"
              title={t.searchPlaceholder}
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              id="cart-trigger-nav-btn"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-white hover:bg-[#C5A059] text-black font-semibold px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all text-sm group"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-black" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-[#C5A059] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-black">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline tracking-wide text-xs uppercase font-bold">{t.cart}</span>
              {cartTotal > 0 && (
                <span className="hidden lg:inline bg-black/10 text-black text-[11px] px-2 py-0.5 rounded-full font-medium font-mono">
                  {formatRupiah(cartTotal)}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
