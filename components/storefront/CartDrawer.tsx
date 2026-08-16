'use client';

import React, { useState } from 'react';
import { CartItem } from '@/lib/storefront-types';
import { formatRupiah, generateWhatsAppLink } from '@/lib/storefront/formatters';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageCircle, Tag, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onProceedCheckout: () => void;
  appliedPromo: { code: string; discountPercent: number; maxDiscount: number } | null;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedCheckout,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
}) => {
  const { t } = useLanguage();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  // Calculate raw subtotal
  const rawSubtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Calculate promo discount
  let discountAmount = 0;
  if (appliedPromo && rawSubtotal > 0) {
    discountAmount = Math.min(
      Math.round((rawSubtotal * appliedPromo.discountPercent) / 100),
      appliedPromo.maxDiscount
    );
  }

  const grandTotal = Math.max(0, rawSubtotal - discountAmount);

  const handleApplyPromoCode = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    if (!promoInput.trim()) return;

    const success = onApplyPromo(promoInput.trim().toUpperCase());
    if (!success) {
      setPromoError('Kode promo tidak valid. Coba: CHEERS10 atau WEEKEND5');
    } else {
      setPromoInput('');
    }
  };

  const handleWhatsAppCheckout = () => {
    const waUrl = generateWhatsAppLink(items);
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div
          id="cart-drawer-panel"
          className="w-screen max-w-md bg-[#121212] border-l border-white/5 text-white flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-white/5 flex items-center justify-between bg-[#0A0A0A]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
              <h2 className="font-serif text-lg text-white">
                {t.cart} ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  id="clear-all-cart-btn"
                  onClick={onClearCart}
                  className="text-[11px] uppercase tracking-wider text-white/40 hover:text-rose-400 font-medium px-2 py-1 rounded transition-colors"
                >
                  {t.clearCart}
                </button>
              )}
              <button
                id="close-cart-drawer-btn"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-white/40">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-3">
                  <ShoppingBag className="w-8 h-8 text-white/30" />
                </div>
                <h3 className="font-serif text-white text-lg">
                  {t.emptyCartTitle}
                </h3>
                <p className="text-xs text-white/50 mt-1 max-w-xs leading-relaxed">
                  {t.emptyCartDesc}
                </p>
                <button
                  onClick={onClose}
                  className="mt-5 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all"
                >
                  {t.heroExploreBtn}
                </button>
              </div>
            ) : (
              items.map((item) => {
                const itemTotal = item.product.price * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="bg-[#161616] p-4 rounded-2xl border border-white/5 space-y-2.5"
                  >
                    <div className="flex gap-3 items-start">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-16 object-contain rounded-xl bg-white p-1 border border-white/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-serif text-sm text-white line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-white/40 hover:text-rose-400 p-1 transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[10px] text-white/40 mt-0.5 font-mono">
                          <span className="text-[#C5A059] font-medium">
                            {item.product.abv}% ABV
                          </span>
                          <span>•</span>
                          <span>{item.product.volume}</span>
                          <span>•</span>
                          <span className="text-white/70">
                            {formatRupiah(item.product.price)}
                          </span>
                        </div>

                        {item.notes && (
                          <p className="text-[10px] text-[#C5A059] italic mt-1 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                            "{item.notes}"
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Quantity & Subtotal */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded bg-white/5 hover:bg-white/10 text-white/70 flex items-center justify-center text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-medium font-mono text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded bg-white/5 hover:bg-white/10 text-white/70 flex items-center justify-center text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-serif text-sm font-medium text-white">
                        {formatRupiah(itemTotal)}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer with Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 bg-[#0A0A0A] border-t border-white/5 space-y-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {/* Promo code input */}
              {!appliedPromo ? (
                <form onSubmit={handleApplyPromoCode} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={t.promoPlaceholder}
                      className="w-full bg-[#161616] uppercase text-xs text-white placeholder-white/30 rounded-xl px-3 py-2 border border-white/10 focus:outline-none focus:border-[#C5A059] font-mono"
                    />
                    <Tag className="w-3.5 h-3.5 text-white/40 absolute right-3 top-2.5" />
                  </div>
                  <button
                    type="submit"
                    className="bg-white/10 hover:bg-white/20 text-white font-medium px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition-colors"
                  >
                    {t.usePromoBtn}
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between bg-[#C5A059]/10 border border-[#C5A059]/30 px-3 py-2 rounded-xl text-xs text-[#C5A059]">
                  <span className="flex items-center gap-1.5 font-medium">
                    Promo: {appliedPromo.code} (-{appliedPromo.discountPercent}%)
                  </span>
                  <button
                    onClick={onRemovePromo}
                    className="text-[10px] text-white/60 hover:text-rose-400 uppercase tracking-wider underline font-medium"
                  >
                    {t.removePromo}
                  </button>
                </div>
              )}

              {promoError && (
                <p className="text-[11px] text-rose-400">{promoError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1 text-xs text-white/50">
                <div className="flex justify-between">
                  <span>{t.subtotal}</span>
                  <span className="font-mono text-white">{formatRupiah(rawSubtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#C5A059]">
                    <span>{t.promoDiscount}</span>
                    <span className="font-mono font-medium">-{formatRupiah(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-white/50">
                  <span>{t.shipping}</span>
                  <span className="font-mono text-white/80">{t.calculatedAtCheckout}</span>
                </div>

                <div className="flex justify-between text-base font-serif text-white pt-2 border-t border-white/10">
                  <span>{t.total}</span>
                  <span className="font-medium text-lg text-white">
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-2 pt-1">
                {/* Proceed in-app checkout */}
                <button
                  id="drawer-proceed-checkout-btn"
                  onClick={onProceedCheckout}
                  className="w-full flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold py-3 rounded-xl text-xs uppercase tracking-widest transition-all"
                >
                  <span>{t.checkoutBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Direct WhatsApp Quick Dispatch */}
                <button
                  id="drawer-quick-wa-btn"
                  onClick={handleWhatsAppCheckout}
                  className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-white/10 text-white/80 border border-white/10 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                  <span>{t.orderWhatsAppBtn}</span>
                </button>
              </div>

              <div className="text-center pt-1">
                <span className="text-[10px] text-white/30 uppercase tracking-widest inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
                  {t.badge21} • 100% Cukai Asli
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
