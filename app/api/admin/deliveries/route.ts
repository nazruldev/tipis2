import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { getDb, getSetting } from '@/lib/db';
import {
  DEFAULT_ORIGIN_ID,
  DEFAULT_ORIGIN_LABEL,
  calculateDeliveryTariff,
  cancelDeliveryOrder,
  getDeliveryAwbHistory,
  getDeliveryOrderDetail,
  printDeliveryLabel,
  requestPickup,
  storeDeliveryOrder,
} from '@/lib/rajaongkir';

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const action = request.nextUrl.searchParams.get('action');
  const orderNo = request.nextUrl.searchParams.get('orderNo') || '';
  const awb = request.nextUrl.searchParams.get('awb') || '';
  const shipping = request.nextUrl.searchParams.get('shipping') || '';

  try {
    if (action === 'detail' && orderNo) {
      return NextResponse.json({ ok: true, data: await getDeliveryOrderDetail(orderNo) });
    }
    if (action === 'history' && awb && shipping) {
      return NextResponse.json({ ok: true, data: await getDeliveryAwbHistory(shipping, awb) });
    }
    const deliveries = getDb().prepare('SELECT * FROM deliveries ORDER BY created_at DESC LIMIT 100').all();
    return NextResponse.json({ ok: true, deliveries });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal memuat delivery' },
      { status: 400 },
    );
  }
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = (await request.json()) as Record<string, unknown>;
  const action = String(body.action || 'store');
  const db = getDb();

  try {
    if (action === 'tariff') {
      const data = await calculateDeliveryTariff({
        shipper_destination_id: Number(body.shipper_destination_id || getSetting('origin_destination_id') || DEFAULT_ORIGIN_ID),
        receiver_destination_id: Number(body.receiver_destination_id),
        weight: Number(body.weight || 1000),
        item_value: Number(body.item_value || 0),
        cod: Number(body.cod || 0),
      });
      return NextResponse.json({ ok: true, data });
    }

    if (action === 'pickup') {
      const data = await requestPickup({
        pickup_date: String(body.pickup_date),
        pickup_time: String(body.pickup_time),
        pickup_vehicle: String(body.pickup_vehicle || 'Motor'),
        orders: (body.orders as { order_no: string }[]) || [],
      });
      return NextResponse.json({ ok: true, data });
    }

    if (action === 'label') {
      const data = await printDeliveryLabel(String(body.order_no), String(body.page || 'page_5'));
      return NextResponse.json({ ok: true, data });
    }

    if (action === 'cancel') {
      const data = await cancelDeliveryOrder(body.payload as Record<string, unknown>);
      return NextResponse.json({ ok: true, data });
    }

    const orderId = String(body.order_id || '');
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as Record<string, unknown> | undefined;
    if (!order) return NextResponse.json({ ok: false, error: 'Order tidak ditemukan' }, { status: 404 });
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId) as Record<string, unknown>[];

    const payload = {
      order_date: new Date().toISOString().slice(0, 10),
      brand_name: getSetting('brand_name', 'TIPIS2'),
      shipper_name: getSetting('shipper_name', 'TIPIS2'),
      shipper_phone: getSetting('shipper_phone', '081234567890'),
      shipper_destination_id: Number(getSetting('origin_destination_id') || DEFAULT_ORIGIN_ID),
      shipper_address: getSetting('shipper_address', DEFAULT_ORIGIN_LABEL),
      receiver_name: String(order.customer_name),
      receiver_phone: String(order.customer_phone),
      receiver_destination_id: Number(order.destination_id),
      receiver_address: String(order.customer_address),
      shipper_email: getSetting('shipper_email', 'admin@tipis2.com'),
      shipping: String(order.courier || body.shipping || 'JNE').toUpperCase(),
      shipping_type: String(order.courier_service || body.shipping_type || 'REG'),
      payment_method: String(order.payment_method).toLowerCase() === 'cod' ? 'COD' : 'BANK TRANSFER',
      shipping_cost: Number(order.shipping_cost || 0),
      shipping_cashback: 0,
      service_fee: 0,
      additional_cost: 0,
      grand_total: Number(order.grand_total || 0),
      cod_value: String(order.payment_method).toLowerCase() === 'cod' ? Number(order.grand_total || 0) : 0,
      insurance_value: 0,
      notes: String(order.notes || `Order ${orderId}`),
      order_details: items.map((item) => ({
        product_name: String(item.product_name),
        product_variant_name: '-',
        product_price: Number(item.price),
        product_weight: Math.round(Number(order.weight_grams || 1500) / Math.max(1, items.length)),
        product_width: 10,
        product_height: 30,
        product_length: 10,
        qty: Number(item.quantity),
        subtotal: Number(item.price) * Number(item.quantity),
      })),
    };

    const data = await storeDeliveryOrder(payload);
    const orderNo = data?.data?.order_no || null;
    const rajaId = data?.data?.order_id || null;
    const now = new Date().toISOString();
    db.prepare(
      `INSERT INTO deliveries (order_id, rajaongkir_order_no, rajaongkir_order_id, courier, shipping_type, status, payload_json, response_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      orderId,
      orderNo,
      rajaId != null ? String(rajaId) : null,
      payload.shipping,
      payload.shipping_type,
      'created',
      JSON.stringify(payload),
      JSON.stringify(data),
      now,
    );
    db.prepare(
      `UPDATE orders SET rajaongkir_order_no = ?, rajaongkir_order_id = ?, status = 'packing', updated_at = ? WHERE id = ?`,
    ).run(orderNo, rajaId != null ? String(rajaId) : null, now, orderId);

    return NextResponse.json({ ok: true, data, payload });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Gagal memproses delivery' },
      { status: 400 },
    );
  }
}
