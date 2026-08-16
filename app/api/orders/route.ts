import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { getDb } from '@/lib/db';
import type { CartItem, CheckoutPayload } from '@/lib/storefront-types';

function makeOrderId() {
  return `TIPIS2-${Math.floor(100000 + Math.random() * 900000)}`;
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  const body = (await request.json()) as { items: CartItem[]; checkout: CheckoutPayload };
  const items = body.items || [];
  const checkout = body.checkout;
  if (!items.length || !checkout?.name || !checkout.phone || !checkout.address) {
    return NextResponse.json({ ok: false, error: 'Data pesanan tidak lengkap' }, { status: 400 });
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = checkout.discount || 0;
  const shippingCost = checkout.shippingCost || 0;
  const grandTotal = Math.max(0, subtotal - discount + shippingCost);
  const weight = items.reduce((sum, item) => sum + (item.product.weightGrams || 1500) * item.quantity, 0);

  const id = makeOrderId();
  const now = new Date().toISOString();
  const db = getDb();
  const tx = db.transaction(() => {
    db.prepare(
      `INSERT INTO orders (
        id, customer_name, customer_phone, customer_address, destination_id, destination_label, city,
        courier, courier_service, courier_description, etd, shipping_cost, payment_method, subtotal,
        discount, promo_code, grand_total, weight_grams, notes, status, clerk_user_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)`,
    ).run(
      id,
      checkout.name,
      checkout.phone,
      checkout.address,
      checkout.destinationId,
      checkout.destinationLabel,
      checkout.city,
      checkout.courier,
      checkout.courierService,
      checkout.courierDescription,
      checkout.etd,
      shippingCost,
      checkout.paymentMethod,
      subtotal,
      discount,
      checkout.promoCode || null,
      grandTotal,
      weight,
      checkout.notes || '',
      userId || null,
      now,
      now,
    );

    const insertItem = db.prepare(
      `INSERT INTO order_items (order_id, product_id, product_name, quantity, price, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
    );
    for (const item of items) {
      insertItem.run(
        id,
        item.product.id,
        item.product.name,
        item.quantity,
        item.product.price,
        item.notes || '',
      );
    }
  });
  tx();

  return NextResponse.json({ ok: true, orderId: id, grandTotal, shippingCost, weight });
}
