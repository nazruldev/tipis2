import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { getDb } from '@/lib/db';
import { rowToStorefront, seedProductsFromJson, syncProductImagesFromRmbg } from '@/lib/catalog';

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  syncProductImagesFromRmbg();
  const q = (request.nextUrl.searchParams.get('q') || '').trim().toLowerCase();
  let sql = 'SELECT * FROM products WHERE 1=1';
  const params: unknown[] = [];
  if (q) {
    sql += ' AND (lower(name) LIKE ? OR lower(brand) LIKE ? OR id LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  sql += ' ORDER BY updated_at DESC LIMIT 500';
  const rows = getDb().prepare(sql).all(...params) as Record<string, unknown>[];
  return NextResponse.json({ ok: true, products: rows.map(rowToStorefront), raw: rows });
}

export async function POST() {
  const { error } = await requireAdmin();
  if (error) return error;
  const result = await seedProductsFromJson(true);
  syncProductImagesFromRmbg();
  return NextResponse.json({ ok: true, ...result });
}

export async function PATCH(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = (await request.json()) as Record<string, unknown>;
  if (!body.id) return NextResponse.json({ ok: false, error: 'id wajib' }, { status: 400 });
  const now = new Date().toISOString();
  getDb()
    .prepare(
      `UPDATE products SET
        name = COALESCE(?, name),
        brand = COALESCE(?, brand),
        category = COALESCE(?, category),
        price = COALESCE(?, price),
        original_price = COALESCE(?, original_price),
        in_stock = COALESCE(?, in_stock),
        stock_count = COALESCE(?, stock_count),
        weight_grams = COALESCE(?, weight_grams),
        description = COALESCE(?, description),
        updated_at = ?
      WHERE id = ?`,
    )
    .run(
      body.name ?? null,
      body.brand ?? null,
      body.category ?? null,
      body.price ?? null,
      body.originalPrice ?? null,
      body.inStock == null ? null : body.inStock ? 1 : 0,
      body.stockCount ?? null,
      body.weightGrams ?? null,
      body.description ?? null,
      now,
      body.id,
    );
  return NextResponse.json({ ok: true });
}
