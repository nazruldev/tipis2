import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getDb } from '@/lib/db';
import type { Catalog, Product as CatalogProduct } from '@/lib/types';
import type { Product, ProductCategory } from '@/lib/storefront-types';
import { slugify } from '@/lib/seo';

const RMBG_FOLDER = 'produk-foto-rmbg-output (1)';

function publicDiskPath(...segments: string[]) {
  return path.join(process.cwd(), 'public', ...segments);
}

export function resolveStorefrontImage(id: string, fallback = ''): string {
  const pngName = `${id}.png`;
  const rmbgPath = publicDiskPath(RMBG_FOLDER, 'app', pngName);
  if (existsSync(rmbgPath)) {
    return encodeURI(`/${RMBG_FOLDER}/app/${pngName}`);
  }
  const localPng = publicDiskPath('products', pngName);
  if (existsSync(localPng)) return `/products/${pngName}`;
  const localJpg = publicDiskPath('products', `${id}.jpg`);
  if (existsSync(localJpg)) return `/products/${id}.jpg`;
  return fallback;
}

export function resolveProductImage(product: CatalogProduct): string {
  const id = product.productId || product.id;
  return resolveStorefrontImage(
    id,
    product.nobgImage ||
      product.studioImage ||
      product.originalImage ||
      product.sourceImage ||
      product.sourceImageUrl ||
      product.image ||
      '',
  );
}

const CATEGORY_MAP: Record<string, ProductCategory> = {
  vodka: 'Vodka',
  whisky: 'Whiskey',
  beer: 'Beer',
  wine: 'Wine',
  gin: 'Gin',
  tequila: 'Tequila',
  rum: 'Rum',
  soju: 'Soju',
  cognac: 'Cognac',
  liqueur: 'Liqueur',
};

export function mapCatalogCategory(raw: string): ProductCategory {
  return CATEGORY_MAP[raw.toLowerCase()] || 'Mixers';
}

function estimateWeight(volumeMl?: number | null) {
  if (volumeMl && volumeMl > 0) return Math.round(volumeMl * 1.2) + 350;
  return 1500;
}

function parseTasteNotes(value?: string | null) {
  if (!value) return [];
  return value
    .split(/[,;/|]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);
}

export function productSlugFromSource(id: string, name: string, handle?: string | null) {
  const raw = String(handle || '')
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\//, '')
    .trim();
  if (raw) {
    const last = raw.split('/').filter(Boolean).pop();
    if (last) return slugify(last);
  }
  const named = slugify(name);
  return named ? `${named}-${slugify(id)}` : slugify(id);
}

export function catalogToStorefront(product: CatalogProduct): Product {
  const volumeMl = product.volumeMl || null;
  const volumeFromTitle = product.title.match(/(\d+)\s?ml/i)?.[0];
  return {
    id: product.productId || product.id,
    name: product.title,
    brand: product.brand || product.producer || product.title.split(' ')[0],
    category: mapCatalogCategory(product.category),
    abv: product.alcoholPercent || 0,
    volume: volumeMl ? `${volumeMl} ml` : volumeFromTitle || '-',
    origin: product.originCountry || product.originRegion || '-',
    price: product.price,
    originalPrice: product.discount > 0 ? product.price + product.discount : undefined,
    badge: product.discount > 0 ? 'Promo' : undefined,
    rating: 4.6,
    reviewCount: 0,
    image: resolveProductImage(product),
    tasteNotes: parseTasteNotes(product.tastingNotes),
    servingTemp: product.serveSuggestion || 'Sajikan dingin',
    description: product.description || product.title,
    inStock: Boolean(product.available),
    stockCount: product.available ? 12 : 0,
    weightGrams: estimateWeight(volumeMl),
    slug: productSlugFromSource(product.productId || product.id, product.title, product.handle),
  };
}

export function rowToStorefront(row: Record<string, unknown>): Product {
  let tasteNotes: string[] = [];
  try {
    tasteNotes = row.taste_notes ? JSON.parse(String(row.taste_notes)) : [];
  } catch {
    tasteNotes = [];
  }
  return {
    id: String(row.id),
    name: String(row.name),
    brand: String(row.brand || ''),
    category: String(row.category),
    abv: Number(row.abv || 0),
    volume: String(row.volume || '-'),
    origin: String(row.origin || '-'),
    price: Number(row.price || 0),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    badge: row.badge ? String(row.badge) : undefined,
    rating: Number(row.rating || 4.6),
    reviewCount: Number(row.review_count || 0),
    image: resolveStorefrontImage(String(row.id), String(row.image || '')),
    tasteNotes,
    servingTemp: String(row.serving_temp || 'Sajikan dingin'),
    description: String(row.description || ''),
    inStock: Boolean(row.in_stock),
    stockCount: Number(row.stock_count || 0),
    weightGrams: Number(row.weight_grams || 1500),
    slug: productSlugFromSource(String(row.id), String(row.name || ''), row.handle ? String(row.handle) : ''),
  };
}

export async function seedProductsFromJson(force = false) {
  const database = getDb();
  const count = database.prepare('SELECT COUNT(*) as n FROM products').get() as { n: number };
  if (count.n > 0 && !force) return { seeded: false, total: count.n };

  const catalogPath = path.join(process.cwd(), 'data', 'products.json');
  let catalog: Catalog;
  try {
    catalog = JSON.parse(await readFile(catalogPath, 'utf8')) as Catalog;
  } catch {
    return { seeded: false, total: count.n, error: 'data/products.json tidak ditemukan' };
  }

  const now = new Date().toISOString();
  const insert = database.prepare(`
    INSERT INTO products (
      id, product_id, name, brand, category, abv, volume, volume_ml, origin, price,
      original_price, badge, rating, review_count, image, taste_notes, serving_temp,
      description, in_stock, stock_count, weight_grams, handle, created_at, updated_at
    ) VALUES (
      @id, @product_id, @name, @brand, @category, @abv, @volume, @volume_ml, @origin, @price,
      @original_price, @badge, @rating, @review_count, @image, @taste_notes, @serving_temp,
      @description, @in_stock, @stock_count, @weight_grams, @handle, @created_at, @updated_at
    )
    ON CONFLICT(id) DO UPDATE SET
      name=excluded.name, brand=excluded.brand, category=excluded.category, abv=excluded.abv,
      volume=excluded.volume, volume_ml=excluded.volume_ml, origin=excluded.origin, price=excluded.price,
      original_price=excluded.original_price, badge=excluded.badge, image=excluded.image,
      taste_notes=excluded.taste_notes, serving_temp=excluded.serving_temp, description=excluded.description,
      in_stock=excluded.in_stock, stock_count=excluded.stock_count, weight_grams=excluded.weight_grams,
      handle=excluded.handle, updated_at=excluded.updated_at
  `);

  const tx = database.transaction((products: CatalogProduct[]) => {
    for (const item of products) {
      const mapped = catalogToStorefront(item);
      insert.run({
        id: mapped.id,
        product_id: item.productId,
        name: mapped.name,
        brand: mapped.brand,
        category: mapped.category,
        abv: mapped.abv,
        volume: mapped.volume,
        volume_ml: item.volumeMl || null,
        origin: mapped.origin,
        price: mapped.price,
        original_price: mapped.originalPrice || null,
        badge: mapped.badge || null,
        rating: mapped.rating,
        review_count: mapped.reviewCount,
        image: mapped.image,
        taste_notes: JSON.stringify(mapped.tasteNotes),
        serving_temp: mapped.servingTemp,
        description: mapped.description,
        in_stock: mapped.inStock ? 1 : 0,
        stock_count: mapped.stockCount,
        weight_grams: mapped.weightGrams || 1500,
        handle: item.handle,
        created_at: now,
        updated_at: now,
      });
    }
  });

  tx(catalog.products);
  const total = database.prepare('SELECT COUNT(*) as n FROM products').get() as { n: number };
  return { seeded: true, total: total.n };
}

export function syncProductImagesFromRmbg() {
  const database = getDb();
  const pending = database
    .prepare(`SELECT id FROM products WHERE image IS NULL OR image NOT LIKE ?`)
    .all(`%${RMBG_FOLDER}%`) as { id: string }[];
  if (!pending.length) return { updated: 0 };
  const update = database.prepare('UPDATE products SET image = ? WHERE id = ?');
  const tx = database.transaction(() => {
    for (const row of pending) {
      const image = resolveStorefrontImage(row.id);
      if (image) update.run(image, row.id);
    }
  });
  tx();
  return { updated: pending.length };
}

export async function getStorefrontProducts() {
  await seedProductsFromJson();
  syncProductImagesFromRmbg();
  const rows = getDb().prepare('SELECT * FROM products ORDER BY name ASC').all() as Record<string, unknown>[];
  return rows.map(rowToStorefront);
}

export async function getStorefrontProductBySlug(slug: string) {
  const products = await getStorefrontProducts();
  const needle = slugify(decodeURIComponent(slug));
  return (
    products.find((item) => item.slug === needle) ||
    products.find((item) => item.id === slug) ||
    null
  );
}

export async function getRelatedProducts(product: Product, limit = 8) {
  const products = await getStorefrontProducts();
  return products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, limit);
}

export async function getSitemapProductEntries() {
  const products = await getStorefrontProducts();
  return products.map((product) => ({
    slug: product.slug,
    updatedAt: new Date(),
  }));
}
