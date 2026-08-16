'use client';

import { useEffect, useState } from 'react';

type Delivery = Record<string, unknown>;

export default function GodDeliveriesPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().slice(0, 10));
  const [pickupTime, setPickupTime] = useState('09:00');
  const [vehicle, setVehicle] = useState('Motor');
  const [message, setMessage] = useState<string | null>(null);
  const [awb, setAwb] = useState('');
  const [courier, setCourier] = useState('jne');
  const [track, setTrack] = useState<unknown>(null);

  async function load() {
    const res = await fetch('/api/admin/deliveries');
    const json = await res.json();
    setDeliveries(json.deliveries || []);
  }

  useEffect(() => {
    void load();
  }, []);

  async function pickup(orderNo: string) {
    setMessage(null);
    const res = await fetch('/api/admin/deliveries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'pickup',
        pickup_date: pickupDate,
        pickup_time: pickupTime,
        pickup_vehicle: vehicle,
        orders: [{ order_no: orderNo }],
      }),
    });
    const json = await res.json();
    setMessage(json.ok ? 'Pickup diminta' : json.error);
    await load();
  }

  async function label(orderNo: string) {
    const res = await fetch('/api/admin/deliveries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'label', order_no: orderNo, page: 'page_5' }),
    });
    const json = await res.json();
    setMessage(json.ok ? 'Label diproses' : json.error);
  }

  async function doTrack() {
    const res = await fetch('/api/shipping/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ awb, courier }),
    });
    const json = await res.json();
    setTrack(json.data || json);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">RajaOngkir</p>
        <h1 className="font-serif text-3xl mt-1">API Shipping Delivery</h1>
        <p className="text-sm text-white/50 mt-1">Buat order, request pickup, cetak label, dan tracking AWB.</p>
      </div>
      {message && <p className="text-xs text-[#C5A059]">{message}</p>}

      <div className="bg-[#161616] border border-white/5 rounded-2xl p-5 grid sm:grid-cols-4 gap-3">
        <input
          type="date"
          value={pickupDate}
          onChange={(e) => setPickupDate(e.target.value)}
          className="bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10"
        />
        <input
          type="time"
          value={pickupTime}
          onChange={(e) => setPickupTime(e.target.value)}
          className="bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10"
        />
        <select
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
          className="bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10"
        >
          <option>Motor</option>
          <option>Mobil</option>
          <option>Truk</option>
        </select>
        <p className="text-xs text-white/40 self-center">Dipakai saat request pickup.</p>
      </div>

      <div className="bg-[#161616] border border-white/5 rounded-2xl p-5 space-y-3">
        <h2 className="font-serif text-lg">Tracking AWB (Shipping Cost)</h2>
        <div className="flex flex-wrap gap-2">
          <input
            value={awb}
            onChange={(e) => setAwb(e.target.value)}
            placeholder="Nomor resi"
            className="bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10"
          />
          <input
            value={courier}
            onChange={(e) => setCourier(e.target.value)}
            placeholder="jne / jnt / sicepat"
            className="bg-[#121212] rounded-xl px-3 py-2 text-sm border border-white/10 w-36"
          />
          <button onClick={() => void doTrack()} className="bg-[#C5A059] text-black text-xs font-semibold px-4 rounded-xl">
            Lacak
          </button>
        </div>
        {track != null && (
          <pre className="text-[11px] text-white/60 overflow-auto max-h-56 bg-black/30 p-3 rounded-xl">
            {JSON.stringify(track, null, 2)}
          </pre>
        )}
      </div>

      <div className="bg-[#161616] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-[10px] uppercase tracking-widest text-white/40 border-b border-white/5">
            <tr>
              <th className="text-left px-4 py-3">Order toko</th>
              <th className="text-left px-4 py-3">No. Komerce</th>
              <th className="text-left px-4 py-3">Kurir</th>
              <th className="text-left px-4 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-white/40">
                  Belum ada delivery. Buat dari halaman Pesanan.
                </td>
              </tr>
            )}
            {deliveries.map((row) => (
              <tr key={String(row.id)} className="border-b border-white/5">
                <td className="px-4 py-3 font-mono text-xs">{String(row.order_id)}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#C5A059]">{String(row.rajaongkir_order_no || '-')}</td>
                <td className="px-4 py-3 uppercase text-xs">{String(row.courier || '-')}</td>
                <td className="px-4 py-3 space-x-2">
                  <button
                    onClick={() => void pickup(String(row.rajaongkir_order_no))}
                    className="text-[10px] uppercase tracking-wider bg-white/5 px-2 py-1 rounded-full"
                  >
                    Pickup
                  </button>
                  <button
                    onClick={() => void label(String(row.rajaongkir_order_no))}
                    className="text-[10px] uppercase tracking-wider bg-white/5 px-2 py-1 rounded-full"
                  >
                    Label
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
