import { NextRequest, NextResponse } from 'next/server';
import { requireClerkUser } from '@/lib/clerk';
import { deleteAddress, listAddresses, saveAddress, setDefaultAddress } from '@/lib/addresses';

export async function GET() {
  const { userId, error } = await requireClerkUser();
  if (error || !userId) return error!;
  return NextResponse.json({ ok: true, addresses: listAddresses(userId) });
}

export async function POST(request: NextRequest) {
  const { userId, error } = await requireClerkUser();
  if (error || !userId) return error!;
  const body = (await request.json()) as {
    id?: number;
    label?: string;
    recipientName?: string;
    phone?: string;
    address?: string;
    destinationId?: number;
    destinationLabel?: string;
    city?: string;
    provinceName?: string;
    districtName?: string;
    subdistrictName?: string;
    zipCode?: string;
    isDefault?: boolean;
  };
  if (!body.recipientName || !body.phone || !body.address || !body.destinationId) {
    return NextResponse.json({ ok: false, error: 'Nama, telepon, alamat, dan kecamatan wajib' }, { status: 400 });
  }
  const saved = saveAddress(userId, {
    id: body.id,
    label: body.label || 'Alamat utama',
    recipientName: body.recipientName,
    phone: body.phone,
    address: body.address,
    destinationId: body.destinationId,
    destinationLabel: body.destinationLabel || '',
    city: body.city || '',
    provinceName: body.provinceName || '',
    districtName: body.districtName || '',
    subdistrictName: body.subdistrictName || '',
    zipCode: body.zipCode || '',
    isDefault: body.isDefault,
  });
  return NextResponse.json({ ok: true, address: saved, addresses: listAddresses(userId) });
}

export async function PATCH(request: NextRequest) {
  const { userId, error } = await requireClerkUser();
  if (error || !userId) return error!;
  const body = (await request.json()) as { id?: number };
  if (!body.id) return NextResponse.json({ ok: false, error: 'id wajib' }, { status: 400 });
  setDefaultAddress(userId, body.id);
  return NextResponse.json({ ok: true, addresses: listAddresses(userId) });
}

export async function DELETE(request: NextRequest) {
  const { userId, error } = await requireClerkUser();
  if (error || !userId) return error!;
  const id = Number(request.nextUrl.searchParams.get('id'));
  if (!id) return NextResponse.json({ ok: false, error: 'id wajib' }, { status: 400 });
  deleteAddress(userId, id);
  return NextResponse.json({ ok: true, addresses: listAddresses(userId) });
}
