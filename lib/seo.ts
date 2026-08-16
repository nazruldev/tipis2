import type { Product } from '@/lib/storefront-types';
import { formatRupiah } from '@/lib/storefront/formatters';
import { translations } from '@/lib/storefront/translations';

export const SITE = {
  name: 'TIPIS2',
  legalName: 'TIPIS2',
  tagline: 'Toko minuman alkohol original Jakarta',
  description:
    'Beli whiskey, vodka, wine, gin, soju, dan bir original di TIPIS2. Katalog 21+ dengan pengiriman dingin se-Indonesia, packing aman, dan stok resmi tersegel.',
  locale: 'id_ID',
  language: 'id',
  twitter: '@tipis2',
  phone: '+6281234567890',
  email: 'orders@tipis2.id',
  whatsapp: 'https://wa.me/6281234567890',
  city: 'Jakarta',
  region: 'DKI Jakarta',
  country: 'ID',
  postalCode: '11460',
  street: 'Wijaya Kusuma, Grogol Petamburan, Jakarta Barat',
  sameAs: [] as string[],
};

export const CATEGORY_SLUGS: Record<string, string> = {
  Vodka: 'vodka',
  Whiskey: 'whiskey',
  Beer: 'beer',
  Wine: 'wine',
  Gin: 'gin',
  Tequila: 'tequila',
  Rum: 'rum',
  Soju: 'soju',
  Cognac: 'cognac',
  Liqueur: 'liqueur',
};

const SLUG_TO_CATEGORY = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([name, slug]) => [slug, name]),
) as Record<string, string>;

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://tipis2.id';
  return raw.replace(/\/$/, '');
}

export function absoluteUrl(path = '/') {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

export function categoryToSlug(category: string) {
  return CATEGORY_SLUGS[category] || slugify(category);
}

export function slugToCategory(slug: string) {
  return SLUG_TO_CATEGORY[slugify(slug)] || '';
}

export function productPath(product: Pick<Product, 'slug'>) {
  return `/produk/${product.slug}`;
}

export function categoryPath(category: string) {
  if (!category || category === 'Semua') return '/katalog';
  return `/katalog/${categoryToSlug(category)}`;
}

export function productSeoTitle(product: Product) {
  const volume = product.volume && product.volume !== '-' ? ` ${product.volume}` : '';
  return `${product.name}${volume} Original | Beli ${product.brand} ${product.category} — TIPIS2`;
}

export function productSeoDescription(product: Product) {
  const notes = product.tasteNotes.slice(0, 3).join(', ');
  const stock = product.inStock ? 'Stok tersedia.' : 'Stok sedang kosong.';
  const taste = notes ? ` Profil rasa: ${notes}.` : '';
  return `Beli ${product.name} original ${product.volume} (${product.abv}% ABV) di TIPIS2 Jakarta. Harga ${formatRupiah(product.price)}. ${stock}${taste} Pengiriman dingin & packing aman 21+.`;
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LiquorStore'],
    name: SITE.name,
    legalName: SITE.legalName,
    url: getSiteUrl(),
    logo: absoluteUrl('/brand/tipis2-icon.png'),
    image: absoluteUrl('/brand/tipis2-logo.png'),
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    priceRange: '$$',
    currenciesAccepted: 'IDR',
    paymentAccepted: 'QRIS, Bank Transfer, COD',
    areaServed: {
      '@type': 'Country',
      name: 'Indonesia',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.street,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.1665,
      longitude: 106.789,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '23:00',
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      applicableCountry: 'ID',
    },
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: getSiteUrl(),
    inLanguage: 'id-ID',
    description: SITE.description,
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: absoluteUrl('/brand/tipis2-icon.png'),
    },
  };
}

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: translations.id.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: Product) {
  const url = absoluteUrl(productPath(product));
  const image = product.image ? absoluteUrl(product.image) : absoluteUrl('/brand/tipis2-icon.png');
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || productSeoDescription(product),
    sku: product.id,
    mpn: product.id,
    brand: {
      '@type': 'Brand',
      name: product.brand || SITE.name,
    },
    category: product.category,
    image: [image],
    url,
    material: `${product.abv}% ABV`,
    size: product.volume,
    countryOfOrigin: product.origin,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'IDR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: SITE.name,
      },
    },
    aggregateRating:
      product.reviewCount > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
  };
}

export function itemListJsonLd(products: Product[], listName: string, listPath: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    url: absoluteUrl(listPath),
    numberOfItems: products.length,
    itemListElement: products.slice(0, 50).map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(productPath(product)),
      name: product.name,
    })),
  };
}
