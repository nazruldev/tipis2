import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StorefrontApp from '@/components/storefront/StorefrontApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { getStorefrontProducts } from '@/lib/catalog';
import {
  CATEGORY_SLUGS,
  breadcrumbJsonLd,
  categoryPath,
  itemListJsonLd,
  slugToCategory,
} from '@/lib/seo';

export function generateStaticParams() {
  return Object.values(CATEGORY_SLUGS).map((kategori) => ({ kategori }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategori: string }>;
}): Promise<Metadata> {
  const { kategori } = await params;
  const category = slugToCategory(kategori);
  if (!category) return {};

  const title = `Beli ${category} Original di Jakarta`;
  const description = `Koleksi ${category.toLowerCase()} original TIPIS2. Botol resmi tersegel, harga transparan, pengiriman dingin ke seluruh Indonesia. Khusus pembeli 21 tahun ke atas.`;

  return {
    title,
    description,
    keywords: [
      `beli ${category.toLowerCase()} jakarta`,
      `${category.toLowerCase()} original`,
      `toko ${category.toLowerCase()} indonesia`,
      'minuman alkohol 21+',
      'TIPIS2',
    ],
    alternates: { canonical: categoryPath(category) },
    openGraph: {
      title: `${title} | TIPIS2`,
      description,
      url: categoryPath(category),
      type: 'website',
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ kategori: string }>;
}) {
  const { kategori } = await params;
  const category = slugToCategory(kategori);
  if (!category) notFound();

  const products = (await getStorefrontProducts()).filter((item) => item.category === category);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Katalog', path: '/katalog' },
          { name: category, path: categoryPath(category) },
        ])}
      />
      <JsonLd data={itemListJsonLd(products, `Katalog ${category} TIPIS2`, categoryPath(category))} />
      <StorefrontApp mode="catalog" initialCategory={category} initialProducts={products} />
    </>
  );
}
