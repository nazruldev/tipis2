import { getSetting } from '@/lib/db';
import type { ShippingCostOption, ShippingDestination } from '@/lib/storefront-types';

const COST_BASE = 'https://rajaongkir.komerce.id/api/v1';

function costKey() {
  return process.env.RAJAONGKIR_COST_API_KEY || getSetting('rajaongkir_cost_api_key');
}

function deliveryKey() {
  return process.env.RAJAONGKIR_DELIVERY_API_KEY || getSetting('rajaongkir_delivery_api_key');
}

function deliveryBase() {
  const env = (process.env.RAJAONGKIR_DELIVERY_ENV || getSetting('rajaongkir_delivery_env') || 'sandbox').toLowerCase();
  return env === 'production'
    ? 'https://api.collaborator.komerce.id'
    : 'https://api-sandbox.collaborator.komerce.id';
}

export function hasCostKey() {
  return Boolean(costKey());
}

export function hasDeliveryKey() {
  return Boolean(deliveryKey());
}

export const DOMESTIC_COURIERS =
  'jne:sicepat:ide:sap:jnt:ninja:tiki:lion:anteraja:pos:ncs:rex:rpx:sentral:star:wahana';

export const DEFAULT_ORIGIN_ID = '17479';
export const DEFAULT_ORIGIN_LABEL =
  'WIJAYA KUSUMA, GROGOL PETAMBURAN, JAKARTA BARAT, DKI JAKARTA, 11460';

export function resolveOriginId(explicit?: string | number | null) {
  if (explicit != null && String(explicit).trim()) return String(explicit);
  return process.env.ORIGIN_DESTINATION_ID || getSetting('origin_destination_id') || DEFAULT_ORIGIN_ID;
}

const JABODETABEK_MARKERS = [
  'dki jakarta',
  'jakarta barat',
  'jakarta timur',
  'jakarta selatan',
  'jakarta utara',
  'jakarta pusat',
  'kepulauan seribu',
  'kota bogor',
  'kabupaten bogor',
  'bogor',
  'kota depok',
  'depok',
  'kota tangerang',
  'kabupaten tangerang',
  'tangerang selatan',
  'tangerang',
  'kota bekasi',
  'kabupaten bekasi',
  'bekasi',
];

export function isJabodetabek(destination?: {
  city_name?: string;
  province_name?: string;
  district_name?: string;
  label?: string;
} | null) {
  if (!destination) return false;
  const hay = [destination.city_name, destination.province_name, destination.district_name, destination.label]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  if (!hay) return false;
  if (hay.includes('jakarta') && hay.includes('dki')) return true;
  return JABODETABEK_MARKERS.some((marker) => hay.includes(marker));
}

export function isSameDayService(rate: ShippingCostOption) {
  const hay = `${rate.code} ${rate.name} ${rate.service} ${rate.description}`.toLowerCase();
  return (
    /same\s*-?\s*day/.test(hay) ||
    /\bsameday\b/.test(hay) ||
    /\bsds\b/.test(hay) ||
    /\binstant\b/.test(hay) ||
    /\bgokil\b/.test(hay) ||
    /\bbest\b/.test(hay) ||
    /\bjz\b/.test(hay) ||
    /\bctc\b/.test(hay) ||
    (rate.code === 'jne' && /\bss\b/.test(hay))
  );
}

const JAVA_PROVINCES = [
  'dki jakarta',
  'jawa barat',
  'jawa tengah',
  'jawa timur',
  'di yogyakarta',
  'daerah istimewa yogyakarta',
  'yogyakarta',
  'banten',
];

export function isJavaIsland(destination?: {
  city_name?: string;
  province_name?: string;
  district_name?: string;
  label?: string;
} | null) {
  if (!destination) return false;
  const hay = [destination.city_name, destination.province_name, destination.district_name, destination.label]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  if (!hay) return false;
  if (hay.includes('jakarta')) return true;
  return JAVA_PROVINCES.some((marker) => hay.includes(marker));
}

export function isJneJtr(rate: ShippingCostOption) {
  const hay = `${rate.code} ${rate.name} ${rate.service} ${rate.description}`.toLowerCase();
  if (rate.code !== 'jne' && !hay.includes('jne')) return false;
  return /\bjtr\b/.test(hay) || /trucking/.test(hay) || /cargo darat/.test(hay);
}

export function filterShippingOptions(
  rates: ShippingCostOption[],
  destination?: {
    city_name?: string;
    province_name?: string;
    district_name?: string;
    label?: string;
  } | null,
) {
  if (!isJavaIsland(destination)) {
    return rates.filter(isJneJtr);
  }
  if (isJabodetabek(destination)) return rates;
  return rates.filter((rate) => !isSameDayService(rate));
}

async function parseJson(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { meta: { message: text || 'Invalid JSON', code: res.status, status: 'error' }, data: null };
  }
}

export async function searchDomesticDestination(search: string, limit = 20): Promise<ShippingDestination[]> {
  const key = costKey();
  if (!key) throw new Error('RajaOngkir Shipping Cost API key belum diisi.');
  const url = new URL(`${COST_BASE}/destination/domestic-destination`);
  url.searchParams.set('search', search);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', '0');
  const res = await fetch(url, { headers: { key }, cache: 'no-store' });
  const json = await parseJson(res);
  if (!res.ok) throw new Error(json?.meta?.message || 'Gagal mencari destinasi');
  return (json.data || []) as ShippingDestination[];
}

export async function calculateDomesticCost(input: {
  origin: string | number;
  destination: string | number;
  weight: number;
  courier?: string;
  price?: 'lowest' | 'highest';
}): Promise<ShippingCostOption[]> {
  const key = costKey();
  if (!key) throw new Error('RajaOngkir Shipping Cost API key belum diisi.');
  const body = new URLSearchParams();
  body.set('origin', String(input.origin));
  body.set('destination', String(input.destination));
  body.set('weight', String(Math.max(1, Math.round(input.weight))));
  body.set('courier', input.courier || DOMESTIC_COURIERS);
  body.set('price', input.price || 'lowest');

  const res = await fetch(`${COST_BASE}/calculate/domestic-cost`, {
    method: 'POST',
    headers: { key, 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    cache: 'no-store',
  });
  const json = await parseJson(res);
  if (!res.ok) throw new Error(json?.meta?.message || 'Gagal menghitung ongkir');
  if (json?.meta?.status && json.meta.status !== 'success') {
    throw new Error(json.meta.message || 'Gagal menghitung ongkir');
  }

  const rows = Array.isArray(json.data) ? json.data : [];
  return rows.map((row: Record<string, unknown>) => ({
    name: String(row.name || row.code || ''),
    code: String(row.code || row.name || '').toLowerCase(),
    service: String(row.service || ''),
    description: String(row.description || row.service || ''),
    cost: Number(row.cost || row.value || 0),
    etd: String(row.etd || row.etd_from || '-'),
  }));
}

export async function trackWaybill(awb: string, courier: string) {
  const key = costKey();
  if (!key) throw new Error('RajaOngkir Shipping Cost API key belum diisi.');
  const body = new URLSearchParams();
  body.set('awb', awb);
  body.set('courier', courier);
  const res = await fetch(`${COST_BASE}/track/waybill`, {
    method: 'POST',
    headers: { key, 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    cache: 'no-store',
  });
  return parseJson(res);
}

async function deliveryFetch(path: string, init: RequestInit = {}) {
  const key = deliveryKey();
  if (!key) throw new Error('RajaOngkir Shipping Delivery API key belum diisi (butuh paket Enterprise).');
  const res = await fetch(`${deliveryBase()}${path}`, {
    ...init,
    headers: {
      'x-api-key': key,
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
    cache: 'no-store',
  });
  const json = await parseJson(res);
  if (!res.ok) {
    throw new Error(json?.meta?.message || `Delivery API error ${res.status}`);
  }
  return json;
}

export async function searchDeliveryDestination(keyword: string) {
  const url = new URL(`${deliveryBase()}/tariff/api/v1/destination/`);
  url.searchParams.set('keyword', keyword);
  return deliveryFetch(`${url.pathname}${url.search}`);
}

export async function calculateDeliveryTariff(params: {
  shipper_destination_id: number;
  receiver_destination_id: number;
  weight: number;
  item_value?: number;
  cod?: number;
}) {
  const url = new URL(`${deliveryBase()}/tariff/api/v1/calculate`);
  url.searchParams.set('shipper_destination_id', String(params.shipper_destination_id));
  url.searchParams.set('receiver_destination_id', String(params.receiver_destination_id));
  url.searchParams.set('weight', String(params.weight));
  if (params.item_value != null) url.searchParams.set('item_value', String(params.item_value));
  if (params.cod != null) url.searchParams.set('cod', String(params.cod));
  return deliveryFetch(`${url.pathname}${url.search}`);
}

export async function storeDeliveryOrder(payload: Record<string, unknown>) {
  return deliveryFetch('/order/api/v1/orders/store', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function cancelDeliveryOrder(payload: Record<string, unknown>) {
  return deliveryFetch('/order/api/v1/orders/cancel', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function getDeliveryOrderDetail(orderNo: string) {
  const url = new URL(`${deliveryBase()}/order/api/v1/orders/detail`);
  url.searchParams.set('order_no', orderNo);
  return deliveryFetch(`${url.pathname}${url.search}`);
}

export async function getDeliveryAwbHistory(shipping: string, airwayBill: string) {
  const url = new URL(`${deliveryBase()}/order/api/v1/orders/history-airway-bill`);
  url.searchParams.set('shipping', shipping);
  url.searchParams.set('airway_bill', airwayBill);
  return deliveryFetch(`${url.pathname}${url.search}`);
}

export async function requestPickup(payload: {
  pickup_date: string;
  pickup_time: string;
  pickup_vehicle: string;
  orders: { order_no: string }[];
}) {
  return deliveryFetch('/order/api/v1/pickup/request', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function printDeliveryLabel(orderNo: string, page = 'page_5') {
  const url = new URL(`${deliveryBase()}/order/api/v1/orders/print-label`);
  url.searchParams.set('page', page);
  url.searchParams.set('order_no', orderNo);
  return deliveryFetch(`${url.pathname}${url.search}`, { method: 'POST' });
}
