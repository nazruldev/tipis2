'use client';

import Link from 'next/link';
import { Product } from '@/lib/storefront-types';
import { ABVBadge } from './ABVBadge';
import { formatRupiah } from '@/lib/storefront/formatters';
import { categoryPath } from '@/lib/seo';
import { ArrowLeft, MapPin, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({ product, onAddToCart }: ProductDetailProps) {
  const { t } = useLanguage();

  return (
    <article itemScope itemType="https://schema.org/Product" className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
      <div className="lg:col-span-5">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-white/10 flex items-center justify-center relative min-h-[280px] sm:min-h-[420px]">
          <img
            src={product.image}
            alt={`${product.name} ${product.volume} original TIPIS2`}
            itemProp="image"
            className="max-h-[240px] sm:max-h-[380px] w-auto object-contain"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/75 flex items-center justify-center rounded-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] bg-black text-white px-3.5 py-1.5 rounded-full">
                {t.outOfStock}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4 sm:space-y-5 min-w-0">
        <Link
          href={categoryPath(product.category)}
          className="inline-flex items-center gap-1.5 text-[11px] text-white/50 hover:text-[#C5A059] uppercase tracking-widest"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {product.category}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] tracking-wider uppercase font-semibold px-2 py-0.5 rounded bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20">
            {product.category}
          </span>
          <span className="text-[10px] bg-white/5 text-white/70 px-2 py-0.5 rounded inline-flex items-center gap-1 border border-white/5">
            <MapPin className="w-3 h-3 text-white/40" /> {product.origin}
          </span>
          <span className="text-[10px] bg-white/5 text-white/70 px-2 py-0.5 rounded font-mono border border-white/5">
            {product.volume}
          </span>
        </div>

        <h1 itemProp="name" className="font-serif text-2xl sm:text-4xl text-white leading-tight">
          {product.name}
        </h1>
        <p className="text-sm text-white/50">
          <span itemProp="brand">{product.brand}</span>
          {product.abv > 0 ? ` · ${product.abv}% ABV` : ''}
        </p>
        <p itemProp="description" className="text-sm text-white/70 leading-relaxed">
          {product.description || `${product.name} original ${product.volume} dari ${product.brand}. Dijual di TIPIS2 Jakarta, khusus usia 21 tahun ke atas.`}
        </p>

        {product.tasteNotes.length > 0 && (
          <div>
            <h2 className="text-[10px] text-white/40 uppercase tracking-wider mb-2">{t.tasteProfile}</h2>
            <ul className="flex flex-wrap gap-1.5">
              {product.tasteNotes.map((note) => (
                <li
                  key={note}
                  className="text-xs bg-white/5 text-white/70 border border-white/5 px-2.5 py-0.5 rounded-md"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs bg-[#121212] p-3 rounded-xl border border-white/5">
          <div>
            <span className="text-white/40 block text-[10px] uppercase tracking-wider">{t.alcoholLevel}</span>
            <div className="mt-1">
              <ABVBadge abv={product.abv} size="md" />
            </div>
          </div>
          <div>
            <span className="text-white/40 block text-[10px] uppercase tracking-wider">{t.servingTemp}</span>
            <p className="text-white/80 font-medium mt-1">{product.servingTemp}</p>
          </div>
        </div>

        <div itemProp="offers" itemScope itemType="https://schema.org/Offer" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
          <div>
            {product.originalPrice && (
              <span className="text-xs text-white/30 line-through block">{formatRupiah(product.originalPrice)}</span>
            )}
            <p className="text-2xl sm:text-3xl font-serif text-white">
              <span itemProp="price" content={String(product.price)}>
                {formatRupiah(product.price)}
              </span>
              <meta itemProp="priceCurrency" content="IDR" />
              <link
                itemProp="availability"
                href={product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'}
              />
            </p>
            <p className="text-[11px] text-[#C5A059] mt-1 inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% original & tersegel · 21+
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] disabled:opacity-40 text-black font-semibold px-6 py-3 rounded-xl text-xs uppercase tracking-widest"
          >
            <ShoppingBag className="w-4 h-4" />
            {product.inStock ? t.addToCart : t.outOfStock}
          </button>
        </div>
      </div>
    </article>
  );
}
