import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ensureDefaultAdmin, readSession, sessionCookie } from '@/lib/auth';
import { seedProductsFromJson } from '@/lib/catalog';

export async function requireAdmin() {
  ensureDefaultAdmin();
  await seedProductsFromJson();
  const jar = await cookies();
  const session = readSession(jar.get(sessionCookie.name)?.value);
  if (!session) {
    return { session: null, error: NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 }) };
  }
  return { session, error: null };
}
