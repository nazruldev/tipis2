import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://minuman.com';
const OUT_DIR = path.join(process.cwd(), 'out');
const LIMIT = 250;
const DELAY_MS = 400;

type ShopifyImage = {
  id: number;
  src: string;
  alt?: string | null;
  width?: number;
  height?: number;
  position?: number;
};

type ShopifyVariant = {
  id: number;
  title: string;
  sku: string | null;
  available: boolean;
  price: string;
  compare_at_price: string | null;
  grams: number;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  position: number;
};

type ShopifyProduct = {
  id: number;
  title: string;
  handle: string;
  body_html: string | null;
  vendor: string;
  product_type: string;
  tags: string[];
  published_at: string | null;
  created_at: string;
  updated_at: string;
  variants: ShopifyVariant[];
  images: ShopifyImage[];
  options: { name: string; values: string[] }[];
};

type ShopifyCollection = {
  id: number;
  title: string;
  handle: string;
  description: string | null;
  products_count: number;
  published_at: string | null;
  updated_at: string;
  image: { src: string; alt?: string | null } | null;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function tagValue(tags: string[], prefix: string): string | null {
  const hit = tags.find((tag) => tag.toLowerCase().startsWith(prefix.toLowerCase()));
  if (!hit) return null;
  const value = hit.slice(prefix.length).trim();
  return value || null;
}

function parseVolumeMl(tags: string[], title: string): number | null {
  const size = tagValue(tags, 'Size__') || title;
  const match = size.match(/(\d+(?:[.,]\d+)?)\s*(ml|ltr|l|litre|liter)/i);
  if (!match) return null;
  const n = Number(match[1].replace(',', '.'));
  const unit = match[2].toLowerCase();
  if (unit.startsWith('l')) return Math.round(n * 1000);
  return Math.round(n);
}

function parseAbv(tags: string[]): number | null {
  const tagged = tagValue(tags, 'ABV__');
  const raw = tagged || tags.find((tag) => /^\d+(?:[.,]\d+)?%$/.test(tag));
  if (!raw) return null;
  const n = Number(raw.replace('%', '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

function toNumber(value: string | null | undefined): number | null {
  if (!value) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function stripHtml(html: string | null): string {
  if (!html) return '';
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchJson<T>(url: string, attempt = 1): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Mozilla/5.0 (compatible; TIPIS2 catalog sync)',
    },
  });
  if (res.status === 429 && attempt < 6) {
    const wait = DELAY_MS * attempt * 3;
    console.warn(`rate limited ${url} — retry in ${wait}ms`);
    await sleep(wait);
    return fetchJson<T>(url, attempt + 1);
  }
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} for ${url}`);
  }
  return (await res.json()) as T;
}

async function paginate<T>(
  buildUrl: (page: number) => string,
  pick: (payload: unknown) => T[],
  label: string,
): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; page <= 200; page += 1) {
    const url = buildUrl(page);
    const payload = await fetchJson(url);
    const batch = pick(payload);
    console.log(`${label} page ${page}: ${batch.length}`);
    if (!batch.length) break;
    items.push(...batch);
    if (batch.length < LIMIT) break;
    await sleep(DELAY_MS);
  }
  return items;
}

function normalizeProduct(product: ShopifyProduct) {
  const variants = product.variants ?? [];
  const prices = variants.map((v) => toNumber(v.price)).filter((n): n is number => n != null);
  const compare = variants
    .map((v) => toNumber(v.compare_at_price))
    .filter((n): n is number => n != null);
  const available = variants.some((v) => v.available);
  const tags = Array.isArray(product.tags)
    ? product.tags
    : String(product.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    vendor: product.vendor || null,
    productType: product.product_type || null,
    category: tagValue(tags, 'Category__') || product.product_type || null,
    subCategory: tagValue(tags, 'Sub Category__'),
    brand: tagValue(tags, 'Brand__') || product.vendor || null,
    country: tagValue(tags, 'Country__'),
    variety: tagValue(tags, 'Variety__'),
    alcoholPercent: parseAbv(tags),
    volumeMl: parseVolumeMl(tags, product.title),
    tags,
    description: stripHtml(product.body_html),
    descriptionHtml: product.body_html,
    url: `${BASE}/products/${product.handle}`,
    image: product.images?.[0]?.src ?? null,
    images: (product.images ?? []).map((img) => img.src),
    available,
    stockStatus: available ? 'in-stock' : 'out-of-stock',
    price: prices.length ? Math.min(...prices) : null,
    priceMax: prices.length ? Math.max(...prices) : null,
    compareAtPrice: compare.length ? Math.min(...compare) : null,
    sku: variants[0]?.sku ?? null,
    variantCount: variants.length,
    variants: variants.map((v) => ({
      id: v.id,
      title: v.title,
      sku: v.sku,
      available: v.available,
      price: toNumber(v.price),
      compareAtPrice: toNumber(v.compare_at_price),
      grams: v.grams,
    })),
    publishedAt: product.published_at,
    createdAt: product.created_at,
    updatedAt: product.updated_at,
  };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const scrapedAt = new Date().toISOString();

  const rawProducts = await paginate<ShopifyProduct>(
    (page) => `${BASE}/products.json?limit=${LIMIT}&page=${page}`,
    (payload) => ((payload as { products?: ShopifyProduct[] }).products ?? []),
    'products',
  );

  const collections = await paginate<ShopifyCollection>(
    (page) => `${BASE}/collections.json?limit=${LIMIT}&page=${page}`,
    (payload) => ((payload as { collections?: ShopifyCollection[] }).collections ?? []),
    'collections',
  );

  const products = rawProducts.map(normalizeProduct);
  const byType: Record<string, number> = {};
  const byStock = { inStock: 0, outOfStock: 0 };
  for (const p of products) {
    const key = p.productType || 'Unknown';
    byType[key] = (byType[key] || 0) + 1;
    if (p.available) byStock.inStock += 1;
    else byStock.outOfStock += 1;
  }

  const summary = {
    scrapedAt,
    source: BASE,
    totalProducts: products.length,
    totalCollections: collections.length,
    byType,
    byStock,
  };

  await writeFile(path.join(OUT_DIR, 'summary.json'), JSON.stringify(summary, null, 2));
  await writeFile(path.join(OUT_DIR, 'products.json'), JSON.stringify({ meta: summary, products }, null, 2));
  await writeFile(path.join(OUT_DIR, 'products-raw.json'), JSON.stringify({ products: rawProducts }, null, 2));
  await writeFile(
    path.join(OUT_DIR, 'collections.json'),
    JSON.stringify(
      {
        meta: { scrapedAt, source: BASE, total: collections.length },
        collections: collections.map((c) => ({
          id: c.id,
          title: c.title,
          handle: c.handle,
          productsCount: c.products_count,
          url: `${BASE}/collections/${c.handle}`,
          image: c.image?.src ?? null,
          description: stripHtml(c.description),
        })),
      },
      null,
      2,
    ),
  );

  console.log(summary);
  console.log(`saved to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
