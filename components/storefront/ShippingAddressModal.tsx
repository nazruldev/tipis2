'use client';

import { useEffect, useState } from 'react';
import { Loader2, MapPin, Plus, Search, Star, Trash2, X } from 'lucide-react';
import type { SavedAddress } from '@/lib/address-types';
import type { ShippingDestination } from '@/lib/storefront-types';

interface ShippingAddressModalProps {
  open: boolean;
  onClose: () => void;
  onSelect?: (address: SavedAddress) => void;
}

export function ShippingAddressModal({ open, onClose, onSelect }: ShippingAddressModalProps) {
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [label, setLabel] = useState('Rumah');
  const [destQuery, setDestQuery] = useState('');
  const [destination, setDestination] = useState<ShippingDestination | null>(null);
  const [destinations, setDestinations] = useState<ShippingDestination[]>([]);
  const [searching, setSearching] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/me/addresses');
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setAddresses(json.addresses || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat alamat');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open) void load();
  }, [open]);

  useEffect(() => {
    if (!adding || destination) return;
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
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [destQuery, adding, destination]);

  async function save() {
    if (!recipientName || !phone || !address || !destination) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/me/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          label,
          recipientName,
          phone,
          address,
          destinationId: destination.id,
          destinationLabel: destination.label,
          city: destination.city_name,
          provinceName: destination.province_name,
          districtName: destination.district_name,
          subdistrictName: destination.subdistrict_name,
          zipCode: destination.zip_code,
          isDefault: addresses.length === 0,
        }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setAddresses(json.addresses || []);
      setAdding(false);
      setRecipientName('');
      setPhone('');
      setAddress('');
      setDestination(null);
      setDestQuery('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan');
    } finally {
      setSaving(false);
    }
  }

  async function makeDefault(id: number) {
    const res = await fetch('/api/me/addresses', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    const json = await res.json();
    if (json.ok) setAddresses(json.addresses || []);
  }

  async function remove(id: number) {
    const res = await fetch(`/api/me/addresses?id=${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (json.ok) setAddresses(json.addresses || []);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-[#161616] border border-white/10 rounded-3xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#C5A059]" />
            <h2 className="font-serif text-lg">Lokasi pengiriman</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto space-y-3">
          {error && <p className="text-xs text-rose-300">{error}</p>}
          {loading ? (
            <p className="text-sm text-white/50 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Memuat alamat...
            </p>
          ) : (
            addresses.map((item) => (
              <div key={item.id} className="bg-[#121212] border border-white/5 rounded-2xl p-4 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm text-white font-medium">
                      {item.label} {item.isDefault && <span className="text-[#C5A059] text-[10px] uppercase">Utama</span>}
                    </p>
                    <p className="text-xs text-white/70">{item.recipientName} · {item.phone}</p>
                    <p className="text-xs text-white/50 mt-1">{item.destinationLabel}</p>
                    <p className="text-xs text-white/50">{item.address}</p>
                  </div>
                  <button onClick={() => void remove(item.id)} className="text-white/30 hover:text-rose-300">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-2 pt-2">
                  {!item.isDefault && (
                    <button
                      onClick={() => void makeDefault(item.id)}
                      className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 flex items-center gap-1"
                    >
                      <Star className="w-3 h-3" /> Jadikan utama
                    </button>
                  )}
                  {onSelect && (
                    <button
                      onClick={() => {
                        onSelect(item);
                        onClose();
                      }}
                      className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-[#C5A059] text-black font-semibold"
                    >
                      Pakai alamat ini
                    </button>
                  )}
                </div>
              </div>
            ))
          )}

          {adding ? (
            <div className="space-y-2 border border-white/10 rounded-2xl p-4">
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Label (Rumah / Kantor)"
                className="w-full bg-[#121212] rounded-xl px-3 py-2 text-xs border border-white/10 outline-none focus:border-[#C5A059]"
              />
              <input
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Nama penerima"
                className="w-full bg-[#121212] rounded-xl px-3 py-2 text-xs border border-white/10 outline-none focus:border-[#C5A059]"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="No. WhatsApp"
                className="w-full bg-[#121212] rounded-xl px-3 py-2 text-xs border border-white/10 outline-none focus:border-[#C5A059]"
              />
              {destination ? (
                <div className="flex justify-between bg-[#121212] rounded-xl px-3 py-2 text-xs border border-[#C5A059]/40">
                  <span>{destination.label}</span>
                  <button type="button" className="text-[#C5A059]" onClick={() => setDestination(null)}>
                    Ubah
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-white/30" />
                  <input
                    value={destQuery}
                    onChange={(e) => setDestQuery(e.target.value)}
                    placeholder="Cari kecamatan / kota"
                    className="w-full bg-[#121212] rounded-xl pl-8 pr-3 py-2 text-xs border border-white/10 outline-none focus:border-[#C5A059]"
                  />
                  {searching && <Loader2 className="w-3.5 h-3.5 animate-spin absolute right-3 top-2.5 text-[#C5A059]" />}
                  {destinations.length > 0 && (
                    <div className="absolute z-10 mt-1 w-full max-h-40 overflow-y-auto bg-[#161616] border border-white/10 rounded-xl">
                      {destinations.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setDestination(item);
                            setDestQuery(item.label);
                            setDestinations([]);
                          }}
                          className="block w-full text-left px-3 py-2 text-xs hover:bg-white/5"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Alamat lengkap"
                className="w-full bg-[#121212] rounded-xl px-3 py-2 text-xs border border-white/10 outline-none focus:border-[#C5A059]"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => void save()}
                  disabled={saving}
                  className="flex-1 bg-[#C5A059] text-black text-xs font-semibold uppercase tracking-widest py-2 rounded-xl"
                >
                  {saving ? 'Menyimpan...' : 'Simpan lokasi'}
                </button>
                <button onClick={() => setAdding(false)} className="px-3 text-xs text-white/50">
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAdding(true)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-dashed border-white/15 text-xs text-white/70 hover:border-[#C5A059]/50 hover:text-[#C5A059]"
            >
              <Plus className="w-4 h-4" /> Tambah lokasi pengiriman
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
