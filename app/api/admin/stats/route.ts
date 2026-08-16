import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { getDb } from '@/lib/db';

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const db = getDb();
  const products = db.prepare('SELECT COUNT(*) as n FROM products').get() as { n: number };
  const orders = db.prepare('SELECT COUNT(*) as n FROM orders').get() as { n: number };
  const pending = db.prepare("SELECT COUNT(*) as n FROM orders WHERE status = 'pending'").get() as { n: number };
  const shipped = db.prepare("SELECT COUNT(*) as n FROM orders WHERE status IN ('shipped','packing')").get() as {
    n: number;
  };
  const revenue = db.prepare('SELECT COALESCE(SUM(grand_total),0) as n FROM orders').get() as { n: number };
  const recent = db.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 8').all();
  return NextResponse.json({
    ok: true,
    stats: {
      products: products.n,
      orders: orders.n,
      pending: pending.n,
      shipped: shipped.n,
      revenue: revenue.n,
    },
    recent,
  });
}
