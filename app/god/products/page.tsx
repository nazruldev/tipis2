'use client';

import { useEffect, useState } from 'react';
import { formatRupiah } from '@/lib/storefront/formatters';
import type { Product } from '@/lib/storefront-types';

export default function GodProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  async function load() {
    const res = await fetch(`/api/admin/products?q=${encodeURIComponent(q)}`);
    const json = await res.json();
    setProducts(json.products || []);
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function reseed() {
    const res = await fetch('/api/admin/products', { method: 'POST' });
    const json = await res.json();
    setMessage(json.ok ? `Sinkron ${json.total} produk dari katalog` : json.error);
    await load();
  }

  async function toggleStock(product: Product) {
    await fetch('/api/admin/products', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: product.id, inStock: !product.inStock }),
    });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">Katalog</p>
          <h1 className="font-serif text-3xl mt-1">Produk</h1>
        </div>
        <button
          onClick={() => void reseed()}
          className="bg-[#C5A059] text-black text-xs font-semibold uppercase tracking-widest px-4 py-2.5 rounded-xl"
        >
          Sinkron dari JSON
        </button>
      </div>
      {message && <p className="text-xs text-[#C5A059]">{message}</p>}
      <div className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari produk..."
          className="flex-1 bg-[#161616] border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#C5A059]"
        />
        <button onClick={() => void load()} className="px-4 py-2 rounded-xl bg-white/5 text-sm">
          Cari
        </button>
      </div>
      <div className="bg-[#161616] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-[10px] uppercase tracking-widest text-white/40 border-b border-white/5">
            <tr>
              <th className="text-left px-4 py-3">Produk</th>
              <th className="text-left px-4 py-3">Kategori</th>
              <th className="text-left px-4 py-3">Harga</th>
              <th className="text-left px-4 py-3">Stok</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-white/5">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt="" className="w-10 h-10 object-contain bg-white/5 rounded" />
                    <div>
                      <p className="text-white">{product.name}</p>
                      <p className="text-[11px] text-white/40">{product.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-white/60">{product.category}</td>
                <td className="px-4 py-3 font-mono">{formatRupiah(product.price)}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => void toggleStock(product)}
                    className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full ${
                      product.inStock ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/5 text-white/40'
                    }`}
                  >
                    {product.inStock ? 'Tersedia' : 'Habis'}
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
