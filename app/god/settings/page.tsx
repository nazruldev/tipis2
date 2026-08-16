'use client';

import { FormEvent, useEffect, useState } from 'react';

const FIELDS = [
  ['rajaongkir_cost_api_key', 'API Key Shipping Cost'],
  ['rajaongkir_delivery_api_key', 'API Key Shipping Delivery (Enterprise)'],
  ['rajaongkir_delivery_env', 'Environment Delivery (sandbox/production)'],
  ['origin_destination_id', 'Origin Destination ID'],
  ['origin_destination_label', 'Origin Label'],
  ['shipper_name', 'Nama pengirim'],
  ['shipper_phone', 'Telepon pengirim'],
  ['shipper_email', 'Email pengirim'],
  ['shipper_address', 'Alamat gudang / toko'],
  ['brand_name', 'Brand di label'],
  ['whatsapp_number', 'Nomor WhatsApp toko'],
] as const;

export default function GodSettingsPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [flags, setFlags] = useState<{ hasCostKey?: boolean; hasDeliveryKey?: boolean }>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((json) => {
        setForm(json.settings || {});
        setFlags(json.flags || {});
      })
      .catch(() => undefined);
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) setSaved(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 max-w-2xl">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">Konfigurasi</p>
        <h1 className="font-serif text-3xl mt-1">Pengaturan</h1>
        <p className="text-sm text-white/50 mt-2">
          Shipping Cost selalu live. Shipping Delivery butuh paket Enterprise.{' '}
          <a href="https://rajaongkir.com/docs" className="text-[#C5A059]" target="_blank" rel="noreferrer">
            Dokumentasi RajaOngkir
          </a>
        </p>
      </div>
      <div className="flex gap-3 text-xs">
        <span className={`px-3 py-1 rounded-full ${flags.hasCostKey ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/5 text-white/40'}`}>
          Cost API {flags.hasCostKey ? 'siap' : 'belum'}
        </span>
        <span className={`px-3 py-1 rounded-full ${flags.hasDeliveryKey ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/5 text-white/40'}`}>
          Delivery API {flags.hasDeliveryKey ? 'siap' : 'belum'}
        </span>
      </div>
      {FIELDS.map(([key, label]) => (
        <div key={key}>
          <label className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">{label}</label>
          <input
            value={form[key] || ''}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
            className="w-full bg-[#161616] border border-white/10 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#C5A059]"
          />
        </div>
      ))}
      <button className="bg-[#C5A059] text-black text-xs font-semibold uppercase tracking-widest px-6 py-3 rounded-xl">
        Simpan
      </button>
      {saved && <p className="text-xs text-emerald-300">Tersimpan.</p>}
    </form>
  );
}
