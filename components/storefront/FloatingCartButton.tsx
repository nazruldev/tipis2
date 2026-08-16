'use client';

import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { formatRupiah } from '@/lib/storefront/formatters';

interface FloatingCartButtonProps {
  totalItems: number;
  totalPrice: number;
  onOpenCart: () => void;
}

export const FloatingCartButton: React.FC<FloatingCartButtonProps> = ({
  totalItems,
  totalPrice,
  onOpenCart,
}) => {
  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:bottom-6 sm:right-6 sm:left-auto z-40 animate-in slide-in-from-bottom-5 duration-300">
      <button
        id="floating-cart-btn"
        onClick={onOpenCart}
        className="w-full sm:w-auto flex items-center justify-center gap-2.5 sm:gap-3 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-4 sm:px-6 py-3 sm:py-3.5 rounded-full shadow-2xl border border-black/20 active:scale-95 transition-all text-[11px] sm:text-sm uppercase tracking-wider"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5 text-black" />
          <span className="absolute -top-2 -right-2 bg-black text-[#C5A059] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#C5A059]">
            {totalItems}
          </span>
        </div>

        <div className="flex items-center gap-2 border-l border-black/20 pl-3 min-w-0">
          <span className="hidden sm:inline text-black/80 font-normal">Keranjang:</span>
          <span className="font-mono font-bold text-black truncate">{formatRupiah(totalPrice)}</span>
        </div>

        <ArrowRight className="w-4 h-4 text-black ml-1 shrink-0" />
      </button>
    </div>
  );
};
