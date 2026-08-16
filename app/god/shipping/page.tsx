'use client';

import { useState } from 'react';
import { formatRupiah } from '@/lib/storefront/formatters';
import type { ShippingCostOption, ShippingDestination } from '@/lib/storefront-types';

export default function GodShippingPage() {
  const [originQ, setOriginQ] = useState('');
  const [destQ, setDestQ] = useState('');
  const [origin, setOrigin] = useState<ShippingDestination | null>(null);
  const [destination, setDestination] = useState<ShippingDestination | null>(null);
  const [originList, setOriginList] = useState<ShippingDestination[]>([]);
  const [destList, setDestList] = useState<ShippingDestination[]>([]);
  const [weight, setWeight] = useState(1500);
  const [rates, setRates] = useState<ShippingCostOption[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function search(q: string, kind: 'origin' | 'dest') {
    if (q.trim().length < 3) return;
    const res = await fetch(`/api/shipping/destinations?q=${encodeURIComponent(q)}`);
    const json = await res.json();
    if (!json.ok) setError(json.error);
    if (kind === 'origin') setOriginList(json.data || []);
    else setDestList(json.data || []);
  }

  async function calculate() {
    setError(null);
    setLoading(true);
    try {
      if (origin) {
        await fetch('/api/admin/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            origin_destination_id: String(origin.id),
            origin_destination_label: origin.label,
          }),
        });
      }
      const res = await fetch('/api/shipping/cost', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin: origin?.id,
          destination: destination?.id,
          weight,
          city_name: destination?.city_name,
          province_name: destination?.province_name,
          district_name: destination?.district_name,
          label: destination?.label,
        }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      setRates(json.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal hitung');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">RajaOngkir</p>
        <h1 className="font-serif text-3xl mt-1">API Shipping Cost</h1>
        <p className="text-sm text-white/50 mt-1">Cek ongkir domestik realtime dari 20+ kurir.</p>
      </div>
      {error && <p className="text-xs text-rose-300">{error}</p>}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-[#161616] border border-white/5 rounded-2xl p-4 space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40">Asal (origin toko)</label>
          <input
            value={origin ? origin.label : originQ}
            onChange={(e) => {
              setOrigin(null);
              setOriginQ(e.target.value);
              void search(e.target.value, 'origin');
            }}
            placeholder="Cari Grogol, Jakarta Barat..."
            className="w-full bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10 outline-none focus:border-[#C5A059]"
          />
          {!origin &&
            originList.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setOrigin(item);
                  setOriginList([]);
                }}
                className="block w-full text-left text-xs text-white/70 hover:text-white py-1"
              >
                {item.label}
              </button>
            ))}
        </div>
        <div className="bg-[#161616] border border-white/5 rounded-2xl p-4 space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40">Tujuan</label>
          <input
            value={destination ? destination.label : destQ}
            onChange={(e) => {
              setDestination(null);
              setDestQ(e.target.value);
              void search(e.target.value, 'dest');
            }}
            placeholder="Cari kecamatan tujuan..."
            className="w-full bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10 outline-none focus:border-[#C5A059]"
          />
          {!destination &&
            destList.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setDestination(item);
                  setDestList([]);
                }}
                className="block w-full text-left text-xs text-white/70 hover:text-white py-1"
              >
                {item.label}
              </button>
            ))}
        </div>
      </div>
      <div className="flex items-end gap-3">
        <div>
          <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Berat (gram)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="bg-[#161616] border border-white/10 rounded-xl px-3 py-2 text-sm w-32"
          />
        </div>
        <button
          onClick={() => void calculate()}
          disabled={!origin || !destination || loading}
          className="bg-[#C5A059] text-black text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-xl disabled:opacity-40"
        >
          {loading ? 'Menghitung...' : 'Hitung Ongkir'}
        </button>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {rates.map((rate) => (
          <div key={`${rate.code}-${rate.service}-${rate.cost}`} className="bg-[#161616] border border-white/5 rounded-2xl p-4">
            <p className="uppercase text-sm font-semibold">
              {rate.name} · {rate.service}
            </p>
            <p className="text-xs text-white/40 mt-1">
              {rate.description} · ETD {rate.etd}
            </p>
            <p className="font-mono text-[#C5A059] mt-2">{formatRupiah(rate.cost)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
