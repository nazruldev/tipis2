'use client';

import { useEffect, useState } from 'react';
import { formatRupiah } from '@/lib/storefront/formatters';

type Order = Record<string, unknown>;

export default function GodOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);
  const [items, setItems] = useState<Order[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  async function load() {
    const res = await fetch('/api/admin/orders');
    const json = await res.json();
    setOrders(json.orders || []);
  }

  useEffect(() => {
    void load();
  }, []);

  async function openOrder(id: string) {
    const res = await fetch(`/api/admin/orders?id=${encodeURIComponent(id)}`);
    const json = await res.json();
    setSelected(json.order);
    setItems(json.items || []);
  }

  async function setStatus(id: string, status: string) {
    await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    await load();
    if (selected && selected.id === id) await openOrder(id);
  }

  async function createDelivery(id: string) {
    setMessage(null);
    const res = await fetch('/api/admin/deliveries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'store', order_id: id }),
    });
    const json = await res.json();
    setMessage(json.ok ? `Delivery dibuat: ${json.data?.data?.order_no || 'OK'}` : json.error);
    await load();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">Transaksi</p>
        <h1 className="font-serif text-3xl mt-1">Pesanan</h1>
      </div>
      {message && <p className="text-xs text-[#C5A059]">{message}</p>}
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-4">
        <div className="bg-[#161616] border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="text-[10px] uppercase tracking-widest text-white/40 border-b border-white/5">
              <tr>
                <th className="text-left px-4 py-3">Order</th>
                <th className="text-left px-4 py-3">Kurir</th>
                <th className="text-left px-4 py-3">Total</th>
                <th className="text-left px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={String(order.id)}
                  onClick={() => void openOrder(String(order.id))}
                  className="border-b border-white/5 cursor-pointer hover:bg-white/5"
                >
                  <td className="px-4 py-3">
                    <p className="font-mono text-[#C5A059]">{String(order.id)}</p>
                    <p className="text-xs text-white/50">{String(order.customer_name)}</p>
                  </td>
                  <td className="px-4 py-3 uppercase text-xs">
                    {String(order.courier || '-')} {String(order.courier_service || '')}
                  </td>
                  <td className="px-4 py-3">{formatRupiah(Number(order.grand_total || 0))}</td>
                  <td className="px-4 py-3 text-[10px] uppercase">{String(order.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-[#161616] border border-white/5 rounded-2xl p-5 space-y-3">
          {!selected ? (
            <p className="text-sm text-white/40">Pilih pesanan untuk detail dan buat AWB.</p>
          ) : (
            <>
              <h2 className="font-serif text-xl">{String(selected.id)}</h2>
              <p className="text-sm text-white/70">
                {String(selected.customer_name)} · {String(selected.customer_phone)}
              </p>
              <p className="text-xs text-white/50">{String(selected.destination_label)}</p>
              <p className="text-xs text-white/50">{String(selected.customer_address)}</p>
              <div className="space-y-1 text-xs">
                {items.map((item) => (
                  <div key={String(item.id)} className="flex justify-between">
                    <span>
                      {String(item.product_name)} × {String(item.quantity)}
                    </span>
                    <span>{formatRupiah(Number(item.price) * Number(item.quantity))}</span>
                  </div>
                ))}
              </div>
              <p className="font-serif text-lg">{formatRupiah(Number(selected.grand_total || 0))}</p>
              <div className="flex flex-wrap gap-2">
                {['pending', 'paid', 'packing', 'shipped', 'delivered'].map((status) => (
                  <button
                    key={status}
                    onClick={() => void setStatus(String(selected.id), status)}
                    className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/5"
                  >
                    {status}
                  </button>
                ))}
              </div>
              <button
                onClick={() => void createDelivery(String(selected.id))}
                className="w-full bg-[#C5A059] text-black text-xs font-semibold uppercase tracking-widest py-2.5 rounded-xl"
              >
                Buat Delivery RajaOngkir
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
