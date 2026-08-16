'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/storefront-types';
import { ABVBadge } from './ABVBadge';
import { formatRupiah, getCategoryBadge } from '@/lib/storefront/formatters';
import { Plus, Star, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { productPath } from '@/lib/seo';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
}) => {
  const { t } = useLanguage();
  const categoryBadgeClass = getCategoryBadge(product.category);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <article
      id={`product-card-${product.id}`}
      className={`group relative flex flex-col min-w-0 bg-[#121212] rounded-xl sm:rounded-2xl border border-white/5 hover:border-[#C5A059]/40 hover:ring-1 hover:ring-[#C5A059]/20 p-2.5 sm:p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-black/60 ${
        !product.inStock ? 'opacity-90' : ''
      }`}
    >
      <Link href={productPath(product)} className="absolute inset-0 z-[1] rounded-xl sm:rounded-2xl" aria-label={product.name} />
      <div className="absolute top-2 left-2 right-2 sm:top-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between gap-1 pointer-events-none">
        <div className="flex items-center gap-1 min-w-0">
          {product.badge && (
            <span className="text-[8px] sm:text-[10px] font-semibold tracking-wider uppercase px-1.5 sm:px-2 py-0.5 rounded bg-[#C5A059] text-black shadow truncate max-w-[4.5rem] sm:max-w-none">
              {product.badge}
            </span>
          )}
          {discountPercent && (
            <span className="text-[8px] sm:text-[10px] font-semibold px-1 sm:px-1.5 py-0.5 rounded bg-rose-600/90 text-white shadow shrink-0">
              -{discountPercent}%
            </span>
          )}
        </div>
        <span className="hidden sm:inline text-[10px] bg-black/80 text-white/70 px-2 py-0.5 rounded border border-white/10 font-medium tracking-wide truncate max-w-[40%]">
          {product.origin}
        </span>
      </div>

      <div className="relative w-full h-28 sm:h-44 rounded-lg sm:rounded-xl overflow-hidden bg-white mb-2.5 sm:mb-4 flex items-center justify-center p-2 sm:p-3">
        <img
          src={product.image}
          alt={`${product.name} ${product.brand}`}
          loading="lazy"
          className={`w-full h-full object-contain rounded-lg transition-transform duration-500 ${
            product.inStock ? 'group-hover:scale-105' : 'grayscale-[0.15]'
          }`}
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.opacity = '0.2';
          }}
        />

        {!product.inStock && (
          <div className="absolute inset-0 z-20 bg-white/70 backdrop-blur-[1px] flex items-center justify-center">
            <span className="text-[8px] sm:text-[11px] font-semibold uppercase tracking-widest bg-black text-white px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-full shadow-lg">
              {t.outOfStock}
            </span>
          </div>
        )}

        {product.inStock && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-end justify-center pb-3">
            <span className="text-xs font-semibold text-white bg-black/80 border border-white/10 px-3 py-1 rounded-full shadow-lg tracking-wide">
              {t.viewDetails}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-1 sm:gap-2 mb-1 sm:mb-1.5 min-w-0">
        <span className={`text-[8px] sm:text-[10px] tracking-wider uppercase font-medium px-1.5 sm:px-2 py-0.5 rounded border truncate ${categoryBadgeClass}`}>
          {product.category}
        </span>
        <ABVBadge abv={product.abv} size="sm" />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-serif font-medium text-[13px] sm:text-base text-white group-hover:text-[#C5A059] transition-colors line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-[10px] sm:text-xs text-white/40 mt-0.5 sm:mt-1 flex items-center justify-between gap-1 min-w-0">
          <span className="truncate">{product.brand}</span>
          <span className="hidden sm:inline text-white/30 font-mono text-[11px] shrink-0">{product.volume}</span>
        </p>
      </div>

      <div className="hidden sm:flex flex-wrap gap-1.5 my-3">
        {product.tasteNotes.slice(0, 3).map((note, idx) => (
          <span
            key={idx}
            className="text-[10px] bg-white/5 text-white/60 px-2 py-0.5 rounded border border-white/5"
          >
            {note}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] sm:text-xs text-white/40 mb-2 sm:mb-3 pt-1.5 sm:pt-2 border-t border-white/5 gap-1">
        <div className="flex items-center gap-0.5 sm:gap-1 text-[#C5A059] font-medium">
          <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#C5A059] shrink-0" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="hidden sm:inline text-white/30 text-[10px]">({product.reviewCount})</span>
        </div>
        <div
          className={`flex items-center gap-1 text-[9px] sm:text-[10px] font-medium tracking-wide ${
            product.inStock ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          <CheckCircle2 className="w-3 h-3 shrink-0" />
          <span className="hidden sm:inline">{product.inStock ? t.inStock : t.outOfStock}</span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-1.5 mt-auto pt-1 min-w-0">
        <div className="min-w-0">
          {product.originalPrice && (
            <span className="text-[9px] sm:text-[11px] text-white/30 line-through block leading-none truncate">
              {formatRupiah(product.originalPrice)}
            </span>
          )}
          <span className="text-[13px] sm:text-base font-semibold text-white leading-tight break-words">
            {formatRupiah(product.price)}
          </span>
        </div>

        <button
          id={`add-to-cart-btn-${product.id}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!product.inStock) return;
            onSelectProduct(product);
          }}
          disabled={!product.inStock}
          className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white hover:bg-[#C5A059] text-black flex items-center justify-center transition-colors shadow disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white shrink-0"
          title={product.inStock ? t.addToCart : t.outOfStock}
        >
          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </article>
  );
};
