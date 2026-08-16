import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { getDb } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = request.nextUrl.searchParams.get('id');
  const db = getDb();
  if (id) {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(id);
    return NextResponse.json({ ok: true, order, items });
  }
  const status = request.nextUrl.searchParams.get('status');
  let sql = 'SELECT * FROM orders WHERE 1=1';
  const params: unknown[] = [];
  if (status) {
    sql += ' AND status = ?';
    params.push(status);
  }
  sql += ' ORDER BY created_at DESC LIMIT 200';
  const orders = db.prepare(sql).all(...params);
  return NextResponse.json({ ok: true, orders });
}

export async function PATCH(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = (await request.json()) as { id?: string; status?: string };
  if (!body.id || !body.status) {
    return NextResponse.json({ ok: false, error: 'id dan status wajib' }, { status: 400 });
  }
  getDb()
    .prepare('UPDATE orders SET status = ?, updated_at = ? WHERE id = ?')
    .run(body.status, new Date().toISOString(), body.id);
  return NextResponse.json({ ok: true });
}
