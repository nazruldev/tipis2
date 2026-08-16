import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';

export async function GET() {
  const { session, error } = await requireAdmin();
  if (error) return error;
  return NextResponse.json({ ok: true, username: session?.username });
}
