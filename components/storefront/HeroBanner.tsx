'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, Star, ArrowDown, GlassWater } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Product } from '@/lib/storefront-types';
import { productPath } from '@/lib/seo';

interface HeroBannerProps {
  onExploreClick: () => void;
  onFilterCategory: (category: string) => void;
  featuredProducts?: Product[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onFilterCategory,
  featuredProducts = [],
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] py-5 sm:py-12 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10 space-y-5 sm:space-y-6">
        <div className="bg-gradient-to-r from-[#1A1A1A] to-[#111111] rounded-2xl sm:rounded-3xl p-4 sm:p-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between border border-white/5 relative overflow-hidden gap-5 sm:gap-8">
          <div className="absolute right-[-20px] top-[-50px] opacity-5 sm:opacity-10 rotate-12 text-[88px] sm:text-[200px] font-serif text-white select-none pointer-events-none">
            TIPIS2
          </div>

          <div className="z-10 max-w-2xl text-left space-y-2.5 sm:space-y-3 min-w-0">
            <div className="inline-block">
              <span className="text-[#C5A059] tracking-[0.18em] sm:tracking-[0.25em] uppercase text-[10px] sm:text-xs font-semibold">
                {t.heroCurated}
              </span>
            </div>
            <h1 className="text-[1.65rem] leading-[1.15] sm:text-4xl lg:text-5xl font-serif text-white sm:leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-white/60 text-[11px] sm:text-sm leading-relaxed max-w-xl line-clamp-3 sm:line-clamp-none">
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 sm:pt-2 text-[10px] sm:text-xs text-white/70">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059] shrink-0" />
                <span>{t.heroBadge1}</span>
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059] shrink-0" />
                <span>{t.heroBadge2}</span>
              </div>
              <div className="hidden md:flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <Star className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
                <span>{t.heroBadge3}</span>
              </div>
            </div>

            <div className="flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 pt-2 sm:pt-4">
              <button
                id="hero-explore-catalog-btn"
                onClick={onExploreClick}
                className="flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-[11px] sm:text-xs uppercase tracking-widest transition-all"
              >
                <span>{t.heroExploreBtn}</span>
                <ArrowDown className="w-4 h-4 text-black" />
              </button>

              <a
                id="hero-whatsapp-consult-btn"
                href="https://wa.me/6281234567890?text=Halo%20TIPIS2,%20saya%20ingin%20tanya%20rekomendasi%20minuman%20dan%20stok%20hari%20ini"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#121212] hover:bg-white/10 text-white/80 border border-white/10 px-5 py-2.5 sm:py-3 rounded-full text-[11px] sm:text-xs tracking-wider transition-all"
              >
                <GlassWater className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="truncate">{t.heroConsultBtn}</span>
              </a>
            </div>
          </div>

          <div className="hidden md:grid z-10 grid-cols-2 gap-3 w-full lg:w-auto shrink-0 lg:max-w-[23rem]">
            {featuredProducts.slice(0, 2).map((product, index) => (
              <Link
                key={product.id}
                href={productPath(product)}
                className={`group rounded-2xl border bg-[#121212] p-4 hover:border-[#C5A059] transition-all min-w-0 ${
                  index === 1
                    ? 'border-[#C5A059]/30 ring-1 ring-[#C5A059]/20'
                    : 'border-white/5 hover:ring-1 hover:ring-[#C5A059]/20'
                }`}
              >
                <div className="relative h-28 overflow-hidden rounded-xl mb-3 bg-white flex items-center justify-center p-2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-white/75 flex items-center justify-center">
                      <span className="text-[9px] font-semibold uppercase tracking-widest bg-black text-white px-2 py-1 rounded-full">
                        {t.outOfStock}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between mb-1 gap-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-[#C5A059] font-medium truncate">
                    {product.category}
                  </span>
                  <span className="text-[9px] bg-[#C5A059]/10 text-[#C5A059] px-1.5 py-0.5 rounded shrink-0">
                    {product.abv}% ABV
                  </span>
                </div>
                <h3 className="font-serif text-xs font-semibold text-white truncate">
                  {product.name}
                </h3>
                <p className="text-[10px] text-white/40 truncate mt-0.5">{product.brand}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
