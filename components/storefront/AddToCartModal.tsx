'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/lib/storefront-types';
import { ABVBadge } from './ABVBadge';
import { formatRupiah, generateWhatsAppLink } from '@/lib/storefront/formatters';
import { X, ShoppingBag, Plus, Minus, Check, MessageCircle, Thermometer, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface AddToCartModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, notes: string) => void;
}

export const AddToCartModal: React.FC<AddToCartModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState<number>(1);
  const [notes, setNotes] = useState<string>('');
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && product) {
      setQuantity(1);
      setNotes('');
      setAddedSuccess(false);
    }
  }, [isOpen, product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const totalPrice = product.price * quantity;

  const handleAddCart = () => {
    onAddToCart(product, quantity, notes);
    setAddedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 900);
  };

  const handleDirectWhatsApp = () => {
    const cartItemData = [
      {
        id: `temp-${Date.now()}`,
        product,
        quantity,
        notes,
      },
    ];
    const waUrl = generateWhatsAppLink(cartItemData);
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto">
      {/* Dark overlay backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        id="add-to-cart-modal-container"
        className="relative w-full max-w-2xl bg-[#161616] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 text-white max-h-[94vh] sm:max-h-[92vh] flex flex-col my-auto animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/5 bg-[#121212]">
          <div className="min-w-0 pr-3">
            <h2 className="font-serif text-base sm:text-xl text-white">
              {t.modalTitle}
            </h2>
            <p className="text-xs text-white/50">{t.modalSubtitle}</p>
          </div>
          <button
            id="close-add-modal-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6 flex-1">
          {/* Top Product Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-start">
            {/* Product Image */}
            <div className="sm:col-span-4 bg-white rounded-2xl p-3 sm:p-4 border border-white/10 flex items-center justify-center relative overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-36 sm:max-h-48 w-full object-contain rounded-lg"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-white/75 flex items-center justify-center">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] bg-black text-white px-3.5 py-1.5 rounded-full">
                    {t.outOfStock}
                  </span>
                </div>
              )}
              <div className="absolute top-2 right-2">
                <ABVBadge abv={product.abv} size="sm" />
              </div>
            </div>

            {/* Product Key Details */}
            <div className="sm:col-span-8 space-y-3 min-w-0">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] tracking-wider uppercase font-semibold px-2 py-0.5 rounded bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20">
                    {product.category}
                  </span>
                  <span className="text-[10px] bg-white/5 text-white/70 px-2 py-0.5 rounded flex items-center gap-1 border border-white/5">
                    <MapPin className="w-3 h-3 text-white/40" /> {product.origin}
                  </span>
                  <span className="text-[10px] bg-white/5 text-white/70 px-2 py-0.5 rounded font-mono border border-white/5">
                    {product.volume}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-2xl text-white leading-snug">
                  {product.name}
                </h3>
                <p className="text-xs text-white/60 mt-1 leading-relaxed line-clamp-3 sm:line-clamp-none">{product.description}</p>
              </div>

              {/* Specifications: ABV %, Origin, Temp */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-[#121212] p-3 rounded-xl border border-white/5">
                <div>
                  <span className="text-white/40 block text-[10px] uppercase tracking-wider">{t.alcoholLevel}</span>
                  <div className="mt-1">
                    <ABVBadge abv={product.abv} size="md" showLabel={true} />
                  </div>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px] uppercase tracking-wider">{t.servingTemp}</span>
                  <p className="text-white/80 font-medium mt-1 flex items-start gap-1 text-xs">
                    <Thermometer className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{product.servingTemp}</span>
                  </p>
                </div>
              </div>

              {/* Tasting Notes */}
              <div>
                <span className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5 font-medium">
                  {t.tasteProfile}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.tasteNotes.map((note, i) => (
                    <span
                      key={i}
                      className="text-xs bg-white/5 text-white/70 border border-white/5 px-2.5 py-0.5 rounded-md font-medium"
                    >
                      • {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price Display */}
              <div className="pt-2 flex flex-wrap items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-serif font-medium text-white">
                  {formatRupiah(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-white/40 line-through">
                    {formatRupiah(product.originalPrice)}
                  </span>
                )}
                <span className="hidden sm:flex text-xs text-[#C5A059] font-medium ml-auto items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> {t.heroBadge1}
                </span>
              </div>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="bg-[#121212] p-4 rounded-2xl border border-white/5 flex items-center justify-between">
            <div>
              <label className="text-xs font-semibold text-white uppercase tracking-wider block">
                {t.quantity}
              </label>
              <p className="text-[11px] text-white/40">{t.stockAvailable}: {product.stockCount} botol</p>
            </div>

            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg p-1">
              <button
                id="modal-qty-minus-btn"
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="w-7 h-7 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white flex items-center justify-center transition-colors text-sm"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-mono font-medium text-sm text-white">
                {quantity}
              </span>
              <button
                id="modal-qty-plus-btn"
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                disabled={quantity >= product.stockCount}
                className="w-7 h-7 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white flex items-center justify-center transition-colors text-sm"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Notes for courier or delivery */}
          <div>
            <label className="text-[10px] font-semibold text-white/60 uppercase tracking-widest block mb-1.5">
              {t.notesLabel}
            </label>
            <input
              id="modal-item-notes-input"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.notesPlaceholder}
              className="w-full bg-[#121212] text-xs text-white placeholder-white/30 rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059] transition-all"
            />
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="p-4 sm:p-5 border-t border-white/5 bg-[#121212] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-white/40 block">{t.totalPurchase}</span>
            <span className="text-xl font-serif text-white">
              {formatRupiah(totalPrice)}
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {/* Direct WhatsApp Order */}
            <button
              id="modal-order-wa-btn"
              type="button"
              onClick={handleDirectWhatsApp}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-[#1A1A1A] hover:bg-white/10 text-white/80 border border-white/10 px-4 py-3 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A059]" />
              <span>WhatsApp</span>
            </button>

            {/* Add To Cart */}
            <button
              id="modal-confirm-add-cart-btn"
              type="button"
              onClick={handleAddCart}
              disabled={addedSuccess || !product.inStock}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all ${
                addedSuccess
                  ? 'bg-emerald-500 text-black'
                  : !product.inStock
                    ? 'bg-white/10 text-white/40 cursor-not-allowed'
                    : 'bg-[#C5A059] hover:bg-[#B38F4D] text-black'
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{t.addedToCartSuccess}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>{product.inStock ? t.addToCartModalBtn : t.outOfStock}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
