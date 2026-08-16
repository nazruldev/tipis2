import type { Metadata } from 'next';
import StorefrontApp from '@/components/storefront/StorefrontApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Aturan Pengiriman, Resi, Klaim Paket & Penukaran',
  description:
    'Syarat TIPIS2: resi H+1 setelah jemput, klaim paket bocor wajib video unboxing, tidak ada retur, penukaran tidak berlaku setelah dibayar, dan aturan pick-up 24 jam / 2 minggu. Membeli = Setuju.',
  alternates: { canonical: '/aturan' },
  openGraph: {
    title: 'Aturan Pengiriman & Penukaran | TIPIS2',
    description:
      'Ketentuan resi, klaim paket rusak, penukaran, dan barang tidak diambil di TIPIS2. Membeli berarti menyetujui seluruh aturan.',
    url: '/aturan',
    type: 'article',
  },
};

export default function PoliciesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Aturan Pengiriman & Penukaran', path: '/aturan' },
        ])}
      />
      <StorefrontApp mode="policies" />
    </>
  );
}
