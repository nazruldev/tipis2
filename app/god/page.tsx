'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatRupiah } from '@/lib/storefront/formatters';

type Stats = {
  products: number;
  orders: number;
  pending: number;
  shipped: number;
  revenue: number;
};

export default function GodDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((json) => {
        setStats(json.stats);
        setRecent(json.recent || []);
      })
      .catch(() => undefined);
  }, []);

  const cards = [
    { label: 'Produk', value: stats?.products ?? '—' },
    { label: 'Pesanan', value: stats?.orders ?? '—' },
    { label: 'Pending', value: stats?.pending ?? '—' },
    { label: 'Omzet', value: stats ? formatRupiah(stats.revenue) : '—' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">Admin</p>
        <h1 className="font-serif text-3xl mt-1">Dashboard</h1>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-[#161616] border border-white/5 rounded-2xl p-5">
            <p className="text-[10px] uppercase tracking-widest text-white/40">{card.label}</p>
            <p className="font-serif text-2xl mt-2 text-white">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-[#161616] border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-serif text-lg">Pesanan terbaru</h2>
          <Link href="/god/orders" className="text-xs text-[#C5A059]">
            Lihat semua
          </Link>
        </div>
        <div className="divide-y divide-white/5">
          {recent.length === 0 && <p className="p-5 text-sm text-white/40">Belum ada pesanan.</p>}
          {recent.map((order) => (
            <div key={String(order.id)} className="px-5 py-3 flex items-center justify-between text-sm">
              <div>
                <p className="font-mono text-[#C5A059]">{String(order.id)}</p>
                <p className="text-white/50 text-xs">{String(order.customer_name)}</p>
              </div>
              <div className="text-right">
                <p>{formatRupiah(Number(order.grand_total || 0))}</p>
                <p className="text-[10px] uppercase text-white/40">{String(order.status)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
