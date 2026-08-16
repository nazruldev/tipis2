import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { ensureDefaultAdmin } from '@/lib/auth';
import { rowToStorefront, seedProductsFromJson, syncProductImagesFromRmbg } from '@/lib/catalog';

export async function GET(request: NextRequest) {
  ensureDefaultAdmin();
  await seedProductsFromJson();
  syncProductImagesFromRmbg();

  const q = (request.nextUrl.searchParams.get('q') || '').trim().toLowerCase();
  const category = request.nextUrl.searchParams.get('category');
  const inStock = request.nextUrl.searchParams.get('inStock') === '1';

  let sql = 'SELECT * FROM products WHERE 1=1';
  const params: unknown[] = [];
  if (category && category !== 'Semua') {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (q) {
    sql += ' AND (lower(name) LIKE ? OR lower(brand) LIKE ? OR lower(category) LIKE ?)';
    const like = `%${q}%`;
    params.push(like, like, like);
  }
  if (inStock) sql += ' AND in_stock = 1';
  sql += ' ORDER BY name ASC';

  const rows = getDb().prepare(sql).all(...params) as Record<string, unknown>[];
  const products = rows.map(rowToStorefront);
  const categories = getDb()
    .prepare('SELECT category, COUNT(*) as n FROM products GROUP BY category ORDER BY category')
    .all() as { category: string; n: number }[];

  return NextResponse.json({
    ok: true,
    total: products.length,
    categories,
    products,
  });
}
