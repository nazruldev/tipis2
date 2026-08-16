import type { Metadata } from 'next';
import StorefrontApp from '@/components/storefront/StorefrontApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { getStorefrontProducts } from '@/lib/catalog';
import { SITE, breadcrumbJsonLd, faqJsonLd, itemListJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.name} | Beli Minuman Alkohol Original Jakarta — Whiskey, Vodka, Wine & Bir`,
  },
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE.name} | Beli Minuman Alkohol Original Jakarta`,
    description: SITE.description,
    url: '/',
    type: 'website',
  },
};

export default async function HomePage() {
  const products = await getStorefrontProducts();
  const preview = products.slice(0, 20);

  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Beranda', path: '/' }])} />
      <JsonLd data={itemListJsonLd(preview, 'Pilihan minuman TIPIS2', '/')} />
      <StorefrontApp initialProducts={preview} />
    </>
  );
}
