import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { getAllSettings, getSetting, setSetting } from '@/lib/db';
import { hasCostKey, hasDeliveryKey } from '@/lib/rajaongkir';

const KEYS = [
  'rajaongkir_cost_api_key',
  'rajaongkir_delivery_api_key',
  'rajaongkir_delivery_env',
  'origin_destination_id',
  'origin_destination_label',
  'shipper_name',
  'shipper_phone',
  'shipper_email',
  'shipper_address',
  'brand_name',
  'whatsapp_number',
] as const;

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const settings = getAllSettings();
  return NextResponse.json({
    ok: true,
    settings: {
      ...Object.fromEntries(KEYS.map((key) => [key, settings[key] || ''])),
      rajaongkir_delivery_env: settings.rajaongkir_delivery_env || 'sandbox',
      shipper_name: settings.shipper_name || 'TIPIS2',
      brand_name: settings.brand_name || 'TIPIS2',
      shipper_address:
        settings.shipper_address ||
        'WIJAYA KUSUMA, GROGOL PETAMBURAN, JAKARTA BARAT, DKI JAKARTA, 11460',
      origin_destination_id: settings.origin_destination_id || '17479',
      origin_destination_label:
        settings.origin_destination_label ||
        'WIJAYA KUSUMA, GROGOL PETAMBURAN, JAKARTA BARAT, DKI JAKARTA, 11460',
    },
    flags: {
      hasCostKey: hasCostKey(),
      hasDeliveryKey: hasDeliveryKey(),
      origin: getSetting('origin_destination_id'),
    },
  });
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = (await request.json()) as Record<string, string>;
  for (const key of KEYS) {
    if (body[key] != null) setSetting(key, String(body[key]));
  }
  return NextResponse.json({ ok: true });
}
