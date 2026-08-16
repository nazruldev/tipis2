import type { MetadataRoute } from 'next';
import { getSitemapProductEntries } from '@/lib/catalog';
import { CATEGORY_SLUGS, absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const products = await getSitemapProductEntries();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: absoluteUrl('/katalog'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: absoluteUrl('/aturan'), lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    ...Object.values(CATEGORY_SLUGS).map((slug) => ({
      url: absoluteUrl(`/katalog/${slug}`),
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((item) => ({
    url: absoluteUrl(`/produk/${item.slug}`),
    lastModified: item.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
