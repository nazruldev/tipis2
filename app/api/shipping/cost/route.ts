import { NextRequest, NextResponse } from 'next/server';
import { calculateDomesticCost, filterShippingOptions, isJabodetabek, isJavaIsland, resolveOriginId } from '@/lib/rajaongkir';

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    origin?: number | string;
    destination?: number;
    weight?: number;
    courier?: string;
    city_name?: string;
    province_name?: string;
    district_name?: string;
    label?: string;
  };
  const origin = resolveOriginId(body.origin);
  if (!origin) {
    return NextResponse.json(
      { ok: false, error: 'Lokasi toko (origin) belum diatur di admin /god/settings' },
      { status: 400 },
    );
  }
  if (!body.destination) {
    return NextResponse.json({ ok: false, error: 'Pilih kecamatan tujuan' }, { status: 400 });
  }
  try {
    const destinationMeta = {
      city_name: body.city_name,
      province_name: body.province_name,
      district_name: body.district_name,
      label: body.label,
    };
    const outsideJava = !isJavaIsland(destinationMeta);
    const data = await calculateDomesticCost({
      origin,
      destination: body.destination,
      weight: body.weight || 1000,
      courier: outsideJava ? 'jne' : body.courier,
    });
    const filtered = filterShippingOptions(data, destinationMeta);
    return NextResponse.json({
      ok: true,
      data: filtered,
      origin,
      jabodetabek: isJabodetabek(destinationMeta),
      outsideJava,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal hitung ongkir' },
      { status: 400 },
    );
  }
}
