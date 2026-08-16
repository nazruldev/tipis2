'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Wine,
  ShoppingBag,
  Truck,
  Package,
  Settings,
  LogOut,
  Shield,
} from 'lucide-react';
import { Tipis2Logo } from '@/components/storefront/Tipis2Logo';

const NAV = [
  { href: '/god', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/god/products', label: 'Produk', icon: Wine },
  { href: '/god/orders', label: 'Pesanan', icon: ShoppingBag },
  { href: '/god/shipping', label: 'Cek Ongkir', icon: Truck },
  { href: '/god/deliveries', label: 'Delivery AWB', icon: Package },
  { href: '/god/settings', label: 'Pengaturan', icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/god/login') return <>{children}</>;

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/god/login');
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex">
      <aside className="w-64 shrink-0 border-r border-white/5 bg-[#111111] flex flex-col">
        <div className="px-5 py-6 border-b border-white/5">
          <Tipis2Logo size="sm" showTagline={false} />
          <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-[#C5A059] flex items-center gap-1.5">
            <Shield className="w-3 h-3" /> Admin Portal
          </p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  active
                    ? 'bg-[#C5A059] text-black font-semibold'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/5">
          <Link href="/" className="block text-xs text-white/40 hover:text-[#C5A059] px-3 py-2">
            ← Lihat toko
          </Link>
          <button
            onClick={() => void logout()}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/5"
          >
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-6 lg:p-8">{children}</main>
    </div>
  );
}
