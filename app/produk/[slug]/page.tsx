import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StorefrontApp from '@/components/storefront/StorefrontApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { getRelatedProducts, getStorefrontProductBySlug, getStorefrontProducts } from '@/lib/catalog';
import {
  absoluteUrl,
  breadcrumbJsonLd,
  categoryPath,
  productJsonLd,
  productPath,
  productSeoDescription,
  productSeoTitle,
} from '@/lib/seo';

export const revalidate = 3600;

export async function generateStaticParams() {
  const products = await getStorefrontProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStorefrontProductBySlug(slug);
  if (!product) return { title: 'Produk tidak ditemukan' };

  const title = productSeoTitle(product);
  const description = productSeoDescription(product);
  const url = productPath(product);
  const image = product.image ? absoluteUrl(product.image) : absoluteUrl('/brand/tipis2-icon.png');

  return {
    title: { absolute: title },
    description,
    keywords: [
      product.name,
      product.brand,
      `beli ${product.category.toLowerCase()} original`,
      `${product.brand} ${product.volume}`,
      'TIPIS2',
      'minuman alkohol jakarta',
    ],
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      images: [{ url: image, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getStorefrontProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 8);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Katalog', path: '/katalog' },
          { name: product.category, path: categoryPath(product.category) },
          { name: product.name, path: productPath(product) },
        ])}
      />
      <StorefrontApp
        mode="product"
        initialProduct={product}
        relatedProducts={related}
        initialProducts={[product, ...related]}
      />
    </>
  );
}
