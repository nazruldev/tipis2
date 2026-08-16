import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-[#0A0A0A] text-white flex items-center justify-center px-4">
      <div className="text-center space-y-4 max-w-md">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059]">404</p>
        <h1 className="font-serif text-3xl">Halaman tidak ditemukan</h1>
        <p className="text-sm text-white/50">
          Produk atau halaman yang Anda cari tidak tersedia. Kembali ke katalog TIPIS2.
        </p>
        <Link
          href="/katalog"
          className="inline-flex items-center justify-center bg-[#C5A059] text-black font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-widest"
        >
          Lihat Katalog
        </Link>
      </div>
    </main>
  );
}
