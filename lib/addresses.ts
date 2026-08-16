import { getDb } from '@/lib/db';
import type { SavedAddress } from '@/lib/address-types';

type AddressRow = {
  id: number;
  clerk_user_id: string;
  label: string | null;
  recipient_name: string;
  phone: string;
  address: string;
  destination_id: number | null;
  destination_label: string | null;
  city: string | null;
  province_name: string | null;
  district_name: string | null;
  subdistrict_name: string | null;
  zip_code: string | null;
  is_default: number;
};

function mapRow(row: AddressRow): SavedAddress {
  return {
    id: row.id,
    label: row.label || 'Alamat',
    recipientName: row.recipient_name,
    phone: row.phone,
    address: row.address,
    destinationId: Number(row.destination_id || 0),
    destinationLabel: row.destination_label || '',
    city: row.city || '',
    provinceName: row.province_name || '',
    districtName: row.district_name || '',
    subdistrictName: row.subdistrict_name || '',
    zipCode: row.zip_code || '',
    isDefault: Boolean(row.is_default),
  };
}

export function listAddresses(clerkUserId: string): SavedAddress[] {
  const rows = getDb()
    .prepare('SELECT * FROM user_addresses WHERE clerk_user_id = ? ORDER BY is_default DESC, updated_at DESC')
    .all(clerkUserId) as AddressRow[];
  return rows.map(mapRow);
}

export function saveAddress(
  clerkUserId: string,
  input: Omit<SavedAddress, 'id' | 'isDefault'> & { isDefault?: boolean; id?: number },
): SavedAddress {
  const db = getDb();
  const now = new Date().toISOString();
  const makeDefault = input.isDefault !== false;

  const tx = db.transaction(() => {
    if (makeDefault) {
      db.prepare('UPDATE user_addresses SET is_default = 0 WHERE clerk_user_id = ?').run(clerkUserId);
    }
    if (input.id) {
      db.prepare(
        `UPDATE user_addresses SET
          label = ?, recipient_name = ?, phone = ?, address = ?, destination_id = ?, destination_label = ?,
          city = ?, province_name = ?, district_name = ?, subdistrict_name = ?, zip_code = ?,
          is_default = ?, updated_at = ?
         WHERE id = ? AND clerk_user_id = ?`,
      ).run(
        input.label,
        input.recipientName,
        input.phone,
        input.address,
        input.destinationId,
        input.destinationLabel,
        input.city,
        input.provinceName,
        input.districtName,
        input.subdistrictName,
        input.zipCode,
        makeDefault ? 1 : 0,
        now,
        input.id,
        clerkUserId,
      );
      return input.id;
    }
    const result = db
      .prepare(
        `INSERT INTO user_addresses (
          clerk_user_id, label, recipient_name, phone, address, destination_id, destination_label,
          city, province_name, district_name, subdistrict_name, zip_code, is_default, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        clerkUserId,
        input.label,
        input.recipientName,
        input.phone,
        input.address,
        input.destinationId,
        input.destinationLabel,
        input.city,
        input.provinceName,
        input.districtName,
        input.subdistrictName,
        input.zipCode,
        makeDefault ? 1 : 0,
        now,
        now,
      );
    return Number(result.lastInsertRowid);
  });

  const id = tx();
  const row = db
    .prepare('SELECT * FROM user_addresses WHERE id = ? AND clerk_user_id = ?')
    .get(id, clerkUserId) as AddressRow;
  return mapRow(row);
}

export function deleteAddress(clerkUserId: string, id: number) {
  getDb().prepare('DELETE FROM user_addresses WHERE id = ? AND clerk_user_id = ?').run(id, clerkUserId);
}

export function setDefaultAddress(clerkUserId: string, id: number) {
  const db = getDb();
  const tx = db.transaction(() => {
    db.prepare('UPDATE user_addresses SET is_default = 0 WHERE clerk_user_id = ?').run(clerkUserId);
    db.prepare('UPDATE user_addresses SET is_default = 1, updated_at = ? WHERE id = ? AND clerk_user_id = ?').run(
      new Date().toISOString(),
      id,
      clerkUserId,
    );
  });
  tx();
}
