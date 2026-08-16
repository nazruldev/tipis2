import { NextRequest, NextResponse } from 'next/server';
import { loginAdmin, sessionCookie } from '@/lib/auth';
import { seedProductsFromJson } from '@/lib/catalog';

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { username?: string; password?: string };
  const token = loginAdmin(body.username || '', body.password || '');
  if (!token) {
    return NextResponse.json({ ok: false, error: 'Username atau password salah' }, { status: 401 });
  }
  await seedProductsFromJson();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(sessionCookie.name, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: sessionCookie.maxAge,
    secure: process.env.NODE_ENV === 'production',
  });
  return res;
}
