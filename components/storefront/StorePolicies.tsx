'use client';

import { STORE_POLICIES } from '@/lib/store-policies';
import { ArrowLeft, ScrollText } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function StorePolicies() {
  const router = useRouter();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <button
        type="button"
        onClick={() => router.push('/')}
        className="flex items-center gap-1.5 text-[11px] text-white/50 hover:text-[#C5A059] uppercase tracking-widest"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Beranda
      </button>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#C5A059] font-medium">
          <ScrollText className="w-3.5 h-3.5" />
          <span>Syarat & Ketentuan</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-4xl text-white leading-tight">Aturan Pengiriman & Penukaran</h1>
        <p className="text-sm text-white/50 leading-relaxed">
          Dengan melakukan pembelian di TIPIS2, pembeli dianggap telah membaca dan menyetujui seluruh ketentuan di bawah ini.
        </p>
      </div>

      <div className="space-y-4">
        {STORE_POLICIES.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="bg-[#121212] border border-white/5 rounded-3xl p-5 sm:p-7 space-y-4"
          >
            <h2 className="font-serif text-lg text-white uppercase tracking-wide">{section.title}</h2>
            <ul className="space-y-3">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-white/65 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-3xl p-6 text-center space-y-2">
        <p className="font-serif text-2xl text-[#C5A059]">Membeli = Setuju</p>
        <p className="text-xs text-white/50">
          Melanjutkan pemesanan berarti Anda menyetujui seluruh aturan konfirmasi resi, klaim paket, penukaran, dan pengambilan barang.
        </p>
      </div>
    </div>
  );
}
