import { NextRequest, NextResponse } from 'next/server';
import { trackWaybill } from '@/lib/rajaongkir';

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { awb?: string; courier?: string };
  if (!body.awb || !body.courier) {
    return NextResponse.json({ ok: false, error: 'AWB dan courier wajib' }, { status: 400 });
  }
  try {
    const data = await trackWaybill(body.awb, body.courier);
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal tracking' },
      { status: 400 },
    );
  }
}
