'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { CartItem } from '@/lib/storefront-types';
import { formatRupiah, generateWhatsAppLink } from '@/lib/storefront/formatters';
import {
  X,
  CheckCircle2,
  MessageCircle,
  Truck,
  CreditCard,
  ShieldCheck,
  MapPin,
  Copy,
  Check,
  Loader2,
  Search,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '@/context/LanguageContext';
import type { CheckoutPayload, ShippingCostOption, ShippingDestination } from '@/lib/storefront-types';
import type { SavedAddress } from '@/lib/address-types';
import { SignInButton, useUser } from '@clerk/nextjs';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedPromo: { code: string; discountPercent: number; maxDiscount: number } | null;
  onClearCart: () => void;
}

function cartWeight(items: CartItem[]) {
  return items.reduce((sum, item) => sum + (item.product.weightGrams || 1500) * item.quantity, 0);
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  appliedPromo,
  onClearCart,
}) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [destQuery, setDestQuery] = useState('');
  const [destinations, setDestinations] = useState<ShippingDestination[]>([]);
  const [destination, setDestination] = useState<ShippingDestination | null>(null);
  const [searching, setSearching] = useState(false);
  const [rates, setRates] = useState<ShippingCostOption[]>([]);
  const [jabodetabek, setJabodetabek] = useState(false);
  const [outsideJava, setOutsideJava] = useState(false);
  const [selectedRate, setSelectedRate] = useState<ShippingCostOption | null>(null);
  const [rateError, setRateError] = useState<string | null>(null);
  const [loadingRates, setLoadingRates] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'bca' | 'mandiri' | 'cod'>('qris');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [saveLocation, setSaveLocation] = useState(true);
  const { isSignedIn, user } = useUser();

  const weight = useMemo(() => cartWeight(items), [items]);

  useEffect(() => {
    if (!isOpen || !isSignedIn) return;
    fetch('/api/me/addresses')
      .then((res) => res.json())
      .then((json) => {
        const list = (json.addresses || []) as SavedAddress[];
        setSavedAddresses(list);
        const preferred = list.find((item) => item.isDefault) || list[0];
        if (preferred && !name) applySavedAddress(preferred);
      })
      .catch(() => undefined);
    if (user?.fullName && !name) setName(user.fullName);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isSignedIn]);

  function applySavedAddress(item: SavedAddress) {
    setName(item.recipientName);
    setPhone(item.phone);
    setAddress(item.address);
    setDestination({
      id: item.destinationId,
      label: item.destinationLabel,
      city_name: item.city,
      province_name: item.provinceName,
      district_name: item.districtName,
      subdistrict_name: item.subdistrictName,
      zip_code: item.zipCode,
    });
    setDestQuery(item.destinationLabel);
    setDestinations([]);
  }

  const rawSubtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo && rawSubtotal > 0) {
    discountAmount = Math.min(
      Math.round((rawSubtotal * appliedPromo.discountPercent) / 100),
      appliedPromo.maxDiscount,
    );
  }

  const deliveryCost = selectedRate?.cost || 0;
  const grandTotal = Math.max(0, rawSubtotal - discountAmount + deliveryCost);

  useEffect(() => {
    if (!isOpen || destination) return;
    const q = destQuery.trim();
    if (q.length < 3) {
      setDestinations([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/shipping/destinations?q=${encodeURIComponent(q)}`);
        const json = await res.json();
        setDestinations(json.data || []);
        if (!json.ok && json.error) setRateError(json.error);
      } catch {
        setDestinations([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [destQuery, isOpen, destination]);

  useEffect(() => {
    if (!destination) {
      setRates([]);
      setSelectedRate(null);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoadingRates(true);
      setRateError(null);
      try {
        const res = await fetch('/api/shipping/cost', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            destination: destination.id,
            weight,
            city_name: destination.city_name,
            province_name: destination.province_name,
            district_name: destination.district_name,
            label: destination.label,
          }),
        });
        const json = await res.json();
        if (cancelled) return;
        if (!json.ok) throw new Error(json.error || 'Gagal hitung ongkir');
        const data = (json.data || []) as ShippingCostOption[];
        setRates(data);
        setJabodetabek(Boolean(json.jabodetabek));
        setOutsideJava(Boolean(json.outsideJava));
        setSelectedRate(data[0] || null);
      } catch (err) {
        if (!cancelled) {
          setRates([]);
          setSelectedRate(null);
          setRateError(err instanceof Error ? err.message : 'Gagal hitung ongkir');
        }
      } finally {
        if (!cancelled) setLoadingRates(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [destination, weight]);

  if (!isOpen) return null;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address || !ageConfirmed || !destination || !selectedRate) return;
    setSubmitting(true);
    try {
      const checkout: CheckoutPayload = {
        name,
        phone,
        address,
        city: destination.city_name,
        destinationId: destination.id,
        destinationLabel: destination.label,
        courier: selectedRate.code,
        courierService: selectedRate.service,
        courierDescription: selectedRate.description,
        etd: selectedRate.etd,
        shippingCost: selectedRate.cost,
        paymentMethod,
        promoCode: appliedPromo?.code || null,
        discount: discountAmount,
      };
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, checkout }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Gagal membuat pesanan');
      if (isSignedIn && saveLocation && destination) {
        await fetch('/api/me/addresses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            label: 'Alamat checkout',
            recipientName: name,
            phone,
            address,
            destinationId: destination.id,
            destinationLabel: destination.label,
            city: destination.city_name,
            provinceName: destination.province_name,
            districtName: destination.district_name,
            subdistrictName: destination.subdistrict_name,
            zipCode: destination.zip_code,
            isDefault: savedAddresses.length === 0,
          }),
        }).catch(() => undefined);
      }
      setOrderId(json.orderId);
      setIsSuccess(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C5A059', '#ffffff', '#10b981'],
        });
      } catch {
        // ignore
      }
      onClearCart();
    } catch (err) {
      setRateError(err instanceof Error ? err.message : 'Gagal checkout');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendWhatsApp = () => {
    const customerInfo = {
      name,
      phone,
      address: `${address}, ${destination?.label || ''}`,
      notes: `Kurir: ${(selectedRate?.name || '').toUpperCase()} ${selectedRate?.service || ''} | Ongkir: ${formatRupiah(deliveryCost)} | Pembayaran: ${paymentMethod.toUpperCase()}`,
    };
    const waUrl = generateWhatsAppLink(items, customerInfo);
    window.open(waUrl, '_blank');
  };

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => {
          if (!isSuccess) onClose();
        }}
      />

      <div
        id="checkout-modal-container"
        className="relative w-full max-w-2xl bg-[#161616] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 text-white max-h-[94vh] sm:max-h-[92vh] flex flex-col my-auto animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/5 bg-[#121212]">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
            <h2 className="font-serif text-base sm:text-xl text-white truncate">
              {isSuccess ? t.orderSuccessTitle : t.checkoutModalTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-5 sm:space-y-6">
          {isSuccess ? (
            <div className="text-center py-4 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="text-[10px] font-semibold text-[#C5A059] uppercase tracking-widest block">
                  {t.thankYouOrder}
                </span>
                <h3 className="font-serif text-2xl font-normal text-white mt-1">{t.orderReadyToProcess}</h3>
              </div>
              <div className="bg-[#121212] p-5 rounded-2xl border border-white/5 max-w-md mx-auto text-left space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-white/5 pb-2.5 gap-2">
                  <span className="text-white/40 shrink-0">{t.orderCode}</span>
                  <div className="flex items-center gap-1.5 font-mono text-[#C5A059] text-sm font-semibold min-w-0">
                    <span className="truncate">{orderId}</span>
                    <button onClick={handleCopyOrderId} className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70">
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">{t.recipientName}</span>
                  <span className="text-white">{name}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/40 shrink-0">{t.cityArea}</span>
                  <span className="text-white text-right min-w-0 break-words">{destination?.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">{t.deliveryService}</span>
                  <span className="text-white uppercase">
                    {selectedRate?.name} {selectedRate?.service}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">{t.paymentMethod}</span>
                  <span className="text-[#C5A059] uppercase font-medium">{paymentMethod}</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-2.5 text-sm font-serif">
                  <span className="text-white">{t.total}</span>
                  <span className="text-white font-mono font-medium">{formatRupiah(grandTotal)}</span>
                </div>
              </div>
              <p className="text-xs text-white/50 max-w-sm mx-auto leading-relaxed">
                Silakan konfirmasi ke WhatsApp Admin TIPIS2 agar pesanan Anda segera disiapkan dalam kondisi dingin dan aman.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleSendWhatsApp}
                  className="flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.sendWhatsAppBtn}</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-white/5 hover:bg-white/10 text-white/70 font-medium px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
                >
                  {t.finishBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitOrder} className="space-y-5">
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{t.recipientAndAddress}</span>
                </h4>
                {!isSignedIn && (
                  <div className="flex items-center justify-between gap-2 bg-[#121212] border border-white/5 rounded-xl px-3 py-2">
                    <p className="text-[11px] text-white/50 min-w-0 leading-snug">Masuk untuk menyimpan lokasi pengiriman.</p>
                    <SignInButton mode="modal">
                      <button type="button" className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold">
                        Masuk
                      </button>
                    </SignInButton>
                  </div>
                )}
                {isSignedIn && savedAddresses.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {savedAddresses.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => applySavedAddress(item)}
                        className={`shrink-0 text-left px-3 py-2 rounded-xl border text-[11px] ${
                          destination?.id === item.destinationId && address === item.address
                            ? 'border-[#C5A059]/50 bg-[#C5A059]/10'
                            : 'border-white/10 bg-[#121212]'
                        }`}
                      >
                        <span className="block font-medium text-white">{item.label}</span>
                        <span className="text-white/40">{item.city || item.destinationLabel}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">{t.recipientName} *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full bg-[#121212] text-xs text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">{t.whatsappNumber} *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Contoh: 081298765432"
                      className="w-full bg-[#121212] text-xs text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">Kecamatan / Kota tujuan *</label>
                  {destination ? (
                    <div className="flex items-center justify-between gap-2 bg-[#121212] rounded-xl px-3.5 py-2.5 border border-[#C5A059]/40 min-w-0">
                      <span className="text-xs text-white truncate">{destination.label}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setDestination(null);
                          setDestQuery('');
                          setRates([]);
                          setSelectedRate(null);
                        }}
                        className="text-[10px] uppercase tracking-wider text-[#C5A059]"
                      >
                        Ubah
                      </button>
                    </div>
                  ) : (
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-white/30 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={destQuery}
                        onChange={(e) => setDestQuery(e.target.value)}
                        placeholder="Cari kecamatan, kota, atau kode pos"
                        className="w-full bg-[#121212] text-xs text-white rounded-xl pl-9 pr-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                      />
                      {searching && <Loader2 className="w-3.5 h-3.5 animate-spin absolute right-3 top-3 text-[#C5A059]" />}
                      {destinations.length > 0 && (
                        <div className="absolute z-20 mt-1 w-full max-h-48 overflow-y-auto rounded-xl border border-white/10 bg-[#161616] shadow-xl">
                          {destinations.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setDestination(item);
                                setDestQuery(item.label);
                                setDestinations([]);
                              }}
                              className="block w-full text-left px-3 py-2 text-xs text-white/80 hover:bg-white/5"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">{t.fullAddress} *</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Jalan, Nomor Rumah/Apartemen, Tower, Unit"
                    className="w-full bg-[#121212] text-xs text-white rounded-xl px-3.5 py-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
                {isSignedIn && (
                  <label className="flex items-center gap-2 text-xs text-white/60">
                    <input
                      type="checkbox"
                      checked={saveLocation}
                      onChange={(e) => setSaveLocation(e.target.checked)}
                      className="rounded text-[#C5A059] bg-[#161616] border-white/20"
                    />
                    Simpan lokasi pengiriman ini ke akun saya
                  </label>
                )}
              </div>

              <div className="space-y-2 pt-3 border-t border-white/5">
                <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Ongkir RajaOngkir · {weight} gram</span>
                </h4>
                {rateError && (
                  <p className="text-[11px] text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded-xl px-3 py-2">
                    {rateError}
                  </p>
                )}
                {loadingRates ? (
                  <p className="text-xs text-white/50 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Menghitung ongkir...
                  </p>
                ) : !destination ? (
                  <p className="text-xs text-white/40">Pilih kecamatan tujuan untuk menampilkan kurir realtime.</p>
                ) : (
                  <>
                    {outsideJava && (
                      <p className="text-[11px] text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-xl px-3 py-2">
                        Pengiriman keluar pulau Jawa disarankan menggunakan jasa pengiriman darat (JNE JTR).
                      </p>
                    )}
                    {!outsideJava && !jabodetabek && (
                      <p className="text-[11px] text-white/45 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
                        Same day hanya tersedia untuk area Jabodetabek. Tujuan di luar itu memakai kurir reguler.
                      </p>
                    )}
                    {rates.length === 0 ? (
                      <p className="text-xs text-white/40">
                        {outsideJava
                          ? 'Hanya JNE JTR (darat) yang aktif untuk tujuan di luar pulau Jawa.'
                          : 'Kurir tidak tersedia untuk tujuan ini.'}
                      </p>
                    ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs max-h-56 overflow-y-auto pr-1">
                    {rates.map((rate) => {
                      const active =
                        selectedRate?.code === rate.code && selectedRate?.service === rate.service && selectedRate?.cost === rate.cost;
                      return (
                        <button
                          key={`${rate.code}-${rate.service}-${rate.cost}`}
                          type="button"
                          onClick={() => setSelectedRate(rate)}
                          className={`text-left p-3 rounded-2xl border flex flex-col justify-between transition-all ${
                            active
                              ? 'bg-[#C5A059]/10 border-[#C5A059]/50 text-white'
                              : 'bg-[#121212] border-white/5 text-white/60 hover:border-white/20'
                          }`}
                        >
                          <div className="font-semibold text-white uppercase">
                            {rate.name} · {rate.service}
                          </div>
                          <div className="text-[10px] text-white/40 mt-1">{rate.description} · ETD {rate.etd}</div>
                          <div className="font-mono text-[#C5A059] font-medium mt-2">{formatRupiah(rate.cost)}</div>
                        </button>
                      );
                    })}
                  </div>
                    )}
                  </>
                )}
              </div>

              <div className="space-y-2 pt-3 border-t border-white/5">
                <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{t.paymentMethod}</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'qris', label: 'QRIS All Payment', desc: 'BCA, Mandiri, GoPay' },
                    { id: 'bca', label: 'Transfer BCA', desc: 'Verifikasi cepat' },
                    { id: 'mandiri', label: 'Transfer Mandiri', desc: 'Verifikasi cepat' },
                    { id: 'cod', label: 'Cash on Delivery', desc: 'Area Jakarta' },
                  ].map((pay) => (
                    <div
                      key={pay.id}
                      onClick={() => setPaymentMethod(pay.id as typeof paymentMethod)}
                      className={`cursor-pointer p-2.5 rounded-xl border transition-all ${
                        paymentMethod === pay.id
                          ? 'bg-[#C5A059]/10 border-[#C5A059]/50 text-white'
                          : 'bg-[#121212] border-white/5 text-white/60 hover:border-white/20'
                      }`}
                    >
                      <div className="font-medium text-white text-[10px] sm:text-[11px] leading-snug line-clamp-2">{pay.label}</div>
                      <div className="text-[10px] text-white/40 mt-0.5">{pay.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-white/5">
                <label className="flex items-start gap-2.5 cursor-pointer bg-[#121212] p-3.5 rounded-2xl border border-white/5">
                  <input
                    type="checkbox"
                    required
                    checked={ageConfirmed}
                    onChange={(e) => setAgeConfirmed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-[#C5A059] bg-[#161616] border-white/20 focus:ring-[#C5A059]"
                  />
                  <div className="text-xs text-white/70 space-y-1.5">
                    <p>
                      <span className="font-semibold text-[#C5A059]">{t.confirmAgeCheckout}:</span> {t.confirmAgeCheckbox}
                    </p>
                    <p>
                      {t.agreePoliciesCheckout}{' '}
                      <a href="/aturan" className="text-[#C5A059] underline underline-offset-2 hover:text-[#B38F4D]">
                        {t.policiesLink}
                      </a>
                      . <span className="font-semibold text-[#C5A059]">{t.buyingMeansAgree}</span>
                    </p>
                  </div>
                </label>
              </div>

              <div className="p-3.5 sm:p-4 bg-[#121212] rounded-2xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 block">{t.totalPayment}</span>
                  <span className="text-lg sm:text-xl font-serif text-white font-medium">{formatRupiah(grandTotal)}</span>
                </div>
                <button
                  type="submit"
                  disabled={!ageConfirmed || !name || !phone || !address || !destination || !selectedRate || submitting}
                  className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#B38F4D] disabled:opacity-30 text-black font-semibold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-all shadow-lg"
                >
                  {submitting ? 'Memproses...' : t.confirmAndPayBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
