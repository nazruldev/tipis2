'use client';

import React, { useMemo, useState } from 'react';
import { FilterState } from '@/lib/storefront-types';
import {
  SlidersHorizontal,
  Flame,
  ArrowUpDown,
  RotateCcw,
  ChevronDown,
  Tag,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { formatRupiah } from '@/lib/storefront/formatters';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  categories: string[];
  brands: string[];
  origins: string[];
  totalResults: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  categories,
  brands,
  origins,
  totalResults,
}) => {
  const { t } = useLanguage();
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [brandQuery, setBrandQuery] = useState('');

  const abvOptions = [
    { label: 'All ABV', min: 0, max: 100 },
    { label: 'Mild (< 5%)', min: 0, max: 5 },
    { label: 'Medium (5% - 20%)', min: 5, max: 20 },
    { label: 'Spirits (> 20%)', min: 20, max: 100 },
  ];

  const sortOptions = [
    { value: 'popular', label: t.sortPopular },
    { value: 'rating', label: t.sortRating },
    { value: 'price-asc', label: t.sortPriceAsc },
    { value: 'price-desc', label: t.sortPriceDesc },
    { value: 'abv-desc', label: t.sortAbvDesc },
    { value: 'abv-asc', label: t.sortAbvAsc },
    { value: 'name-asc', label: t.sortNameAsc },
    { value: 'name-desc', label: t.sortNameDesc },
  ];

  const hasActiveFilters =
    filters.category !== 'Semua' ||
    filters.brand !== '' ||
    filters.origin !== '' ||
    filters.searchQuery !== '' ||
    filters.minAbv > 0 ||
    filters.maxAbv < 100 ||
    filters.minPrice > 0 ||
    filters.maxPrice < 5000000 ||
    filters.sortBy !== 'popular' ||
    filters.inStockOnly;

  const visibleBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return brands.slice(0, 24);
    return brands.filter((brand) => brand.toLowerCase().includes(q)).slice(0, 24);
  }, [brandQuery, brands]);

  return (
    <div className="sticky z-30 top-[5.5rem] sm:top-[7.25rem] -mx-3 sm:-mx-6 lg:-mx-8 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 mb-5 sm:mb-8 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5">
      <div className="bg-[#121212] border border-white/5 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-xl space-y-3 sm:space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <SlidersHorizontal className="w-4 h-4 text-[#C5A059] shrink-0" />
            <h3 className="font-serif text-xs sm:text-sm text-white uppercase tracking-widest truncate">
              {t.filterTitle} ({totalResults} {t.productsCount})
            </h3>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-end">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <ArrowUpDown className="hidden sm:block w-3.5 h-3.5 text-white/40 shrink-0" />
              <select
                id="sort-select-input"
                value={filters.sortBy}
                onChange={(e) => onFilterChange({ sortBy: e.target.value as FilterState['sortBy'] })}
                className="bg-[#161616] text-[11px] sm:text-xs text-white rounded-xl px-2 sm:px-3 py-1.5 border border-white/10 focus:border-[#C5A059] focus:outline-none max-w-[9.5rem] sm:max-w-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setAdvancedOpen((open) => !open)}
              className={`flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-xl border transition-colors uppercase tracking-wider ${
                advancedOpen
                  ? 'bg-[#C5A059] text-black border-[#C5A059] font-semibold'
                  : 'text-white/70 bg-white/5 border-white/10 hover:text-white'
              }`}
            >
              <span className="hidden sm:inline">{t.advancedFilter}</span>
              <span className="sm:hidden">Filter</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${advancedOpen ? 'rotate-180' : ''}`} />
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="flex items-center gap-1.5 text-xs text-[#C5A059] hover:text-[#B38F4D] bg-[#C5A059]/10 border border-[#C5A059]/30 px-3 py-1.5 rounded-xl transition-colors uppercase tracking-wider"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">{t.resetFilter}</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = filters.category === cat;
            return (
              <button
                key={cat}
                id={`filter-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                type="button"
                onClick={() => onFilterChange({ category: cat })}
                className={`px-4 py-2 rounded-2xl text-xs whitespace-nowrap transition-all uppercase tracking-wider ${
                  isActive
                    ? 'bg-[#C5A059] text-black font-semibold shadow-md'
                    : 'bg-[#161616] text-white/70 hover:text-white hover:bg-white/5 border border-white/5'
                }`}
              >
                {cat === 'Semua' ? t.all : cat}
              </button>
            );
          })}
        </div>

        {advancedOpen && (
          <div className="space-y-4 pt-3 border-t border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-[#C5A059]" />
                  {t.brandLabel}
                </label>
                <select
                  value={filters.brand}
                  onChange={(e) => onFilterChange({ brand: e.target.value })}
                  className="w-full bg-[#161616] text-xs text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none mb-2"
                >
                  <option value="">{t.allBrands}</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={brandQuery}
                  onChange={(e) => setBrandQuery(e.target.value)}
                  placeholder={t.allBrands}
                  className="w-full bg-[#161616] text-xs text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none mb-2"
                />
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                  {visibleBrands.map((brand) => {
                    const active = filters.brand === brand;
                    return (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => onFilterChange({ brand: active ? '' : brand })}
                        className={`px-2.5 py-1 rounded-lg text-[11px] border transition-colors ${
                          active
                            ? 'bg-[#C5A059] text-black border-[#C5A059] font-semibold'
                            : 'bg-[#161616] text-white/70 border-white/10 hover:text-white'
                        }`}
                      >
                        {brand}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#C5A059]" />
                    {t.originLabel}
                  </label>
                  <select
                    value={filters.origin}
                    onChange={(e) => onFilterChange({ origin: e.target.value })}
                    className="w-full bg-[#161616] text-xs text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                  >
                    <option value="">{t.allOrigins}</option>
                    {origins.map((origin) => (
                      <option key={origin} value={origin}>
                        {origin}
                      </option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
                    className="accent-[#C5A059]"
                  />
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {t.inStockOnly}
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] text-white/40 uppercase tracking-wider mr-1 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#C5A059]" />
                {t.abvLabel}
              </span>
              {abvOptions.map((opt, idx) => {
                const isSelected = filters.minAbv === opt.min && filters.maxAbv === opt.max;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onFilterChange({ minAbv: opt.min, maxAbv: opt.max })}
                    className={`px-3 py-1.5 rounded-xl text-xs transition-all ${
                      isSelected
                        ? 'bg-[#C5A059]/15 text-[#C5A059] border border-[#C5A059]/40 font-medium'
                        : 'bg-[#161616] text-white/60 hover:text-white border border-white/5'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
              <div className="flex items-center gap-2 sm:ml-auto text-[11px] text-white/50 w-full sm:w-auto">
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={filters.minAbv}
                  onChange={(e) => onFilterChange({ minAbv: Number(e.target.value) || 0 })}
                  className="w-16 bg-[#161616] border border-white/10 rounded-lg px-2 py-1.5 text-white"
                />
                <span>—</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={filters.maxAbv}
                  onChange={(e) => onFilterChange({ maxAbv: Number(e.target.value) || 0 })}
                  className="w-16 bg-[#161616] border border-white/10 rounded-lg px-2 py-1.5 text-white"
                />
                <span>% ABV</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">
                  {t.priceRange}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    value={filters.minPrice}
                    onChange={(e) => onFilterChange({ minPrice: Number(e.target.value) || 0 })}
                    className="w-full bg-[#161616] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <span className="text-white/30">—</span>
                  <input
                    type="number"
                    min={0}
                    value={filters.maxPrice}
                    onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) || 0 })}
                    className="w-full bg-[#161616] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <p className="text-[10px] text-white/30 mt-1">
                  {formatRupiah(filters.minPrice)} — {formatRupiah(filters.maxPrice)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
