import { NextRequest, NextResponse } from 'next/server';
import { searchDomesticDestination } from '@/lib/rajaongkir';

export async function GET(request: NextRequest) {
  const search = (request.nextUrl.searchParams.get('q') || '').trim();
  if (search.length < 2) return NextResponse.json({ ok: true, data: [] });
  try {
    const data = await searchDomesticDestination(search);
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal mencari destinasi' },
      { status: 400 },
    );
  }
}
