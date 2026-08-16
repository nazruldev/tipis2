import type { Metadata } from 'next';
import StorefrontApp from '@/components/storefront/StorefrontApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { getStorefrontProducts } from '@/lib/catalog';
import { breadcrumbJsonLd, categoryPath, itemListJsonLd, slugToCategory } from '@/lib/seo';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const category = params.category && params.category !== 'Semua' ? params.category : '';
  const title = category
    ? `Katalog ${category} Original Jakarta`
    : 'Katalog Minuman Alkohol Original Jakarta';
  const description = category
    ? `Lihat koleksi ${category.toLowerCase()} original TIPIS2. Harga transparan, stok resmi, pengiriman dingin se-Indonesia. Khusus usia 21 tahun ke atas.`
    : 'Katalog lengkap whiskey, vodka, wine, gin, soju, rum, tequila, dan bir original TIPIS2. Beli online dari Jakarta dengan packing aman.';

  return {
    title,
    description,
    alternates: { canonical: category ? categoryPath(category) : '/katalog' },
    openGraph: {
      title: `${title} | TIPIS2`,
      description,
      url: '/katalog',
      type: 'website',
    },
  };
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const products = await getStorefrontProducts();
  const category = slugToCategory(params.category || '') || params.category;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Katalog', path: '/katalog' },
        ])}
      />
      <JsonLd data={itemListJsonLd(products, 'Katalog minuman TIPIS2', '/katalog')} />
      <StorefrontApp mode="catalog" initialCategory={category} initialProducts={products} />
    </>
  );
}
