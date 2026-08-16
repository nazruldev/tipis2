import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

function resolveDataDir() {
  if (process.env.SQLITE_PATH) return path.dirname(process.env.SQLITE_PATH);
  if (process.env.VERCEL) return path.join('/tmp', 'tipis2');
  return path.join(process.cwd(), 'data');
}

function resolveDbPath() {
  if (process.env.SQLITE_PATH) return process.env.SQLITE_PATH;
  return path.join(resolveDataDir(), 'minuman.db');
}

const DATA_DIR = resolveDataDir();
const DB_PATH = resolveDbPath();

let db: Database.Database | null = null;

function ensureSchema(database: Database.Database) {
  database.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      product_id TEXT UNIQUE,
      name TEXT NOT NULL,
      brand TEXT,
      category TEXT NOT NULL,
      abv REAL DEFAULT 0,
      volume TEXT,
      volume_ml INTEGER,
      origin TEXT,
      price INTEGER NOT NULL,
      original_price INTEGER,
      badge TEXT,
      rating REAL DEFAULT 4.6,
      review_count INTEGER DEFAULT 0,
      image TEXT,
      taste_notes TEXT,
      serving_temp TEXT,
      description TEXT,
      in_stock INTEGER DEFAULT 1,
      stock_count INTEGER DEFAULT 0,
      weight_grams INTEGER DEFAULT 1500,
      handle TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_address TEXT NOT NULL,
      destination_id INTEGER,
      destination_label TEXT,
      city TEXT,
      courier TEXT,
      courier_service TEXT,
      courier_description TEXT,
      etd TEXT,
      shipping_cost INTEGER DEFAULT 0,
      payment_method TEXT,
      subtotal INTEGER DEFAULT 0,
      discount INTEGER DEFAULT 0,
      promo_code TEXT,
      grand_total INTEGER DEFAULT 0,
      weight_grams INTEGER DEFAULT 0,
      notes TEXT,
      status TEXT DEFAULT 'pending',
      rajaongkir_order_no TEXT,
      rajaongkir_order_id TEXT,
      awb TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      product_id TEXT,
      product_name TEXT,
      quantity INTEGER,
      price INTEGER,
      notes TEXT,
      FOREIGN KEY (order_id) REFERENCES orders(id)
    );

    CREATE TABLE IF NOT EXISTS deliveries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT,
      rajaongkir_order_no TEXT,
      rajaongkir_order_id TEXT,
      awb TEXT,
      courier TEXT,
      shipping_type TEXT,
      status TEXT,
      payload_json TEXT,
      response_json TEXT,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
    CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
    CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
    CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at);

    CREATE TABLE IF NOT EXISTS user_addresses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clerk_user_id TEXT NOT NULL,
      label TEXT,
      recipient_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      destination_id INTEGER,
      destination_label TEXT,
      city TEXT,
      province_name TEXT,
      district_name TEXT,
      subdistrict_name TEXT,
      zip_code TEXT,
      is_default INTEGER DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_user_addresses_user ON user_addresses(clerk_user_id);
  `);

  const columns = database.prepare('PRAGMA table_info(orders)').all() as { name: string }[];
  if (!columns.some((col) => col.name === 'clerk_user_id')) {
    database.exec('ALTER TABLE orders ADD COLUMN clerk_user_id TEXT');
  }

  const itemColumns = database.prepare('PRAGMA table_info(order_items)').all() as { name: string }[];
  if (itemColumns.some((col) => col.name === 'chasers_json')) {
    database.exec('ALTER TABLE order_items DROP COLUMN chasers_json');
  }

  const origin = database.prepare('SELECT value FROM settings WHERE key = ?').get('origin_destination_id') as
    | { value: string }
    | undefined;
  if (!origin?.value) {
    database
      .prepare('INSERT INTO settings (key, value) VALUES (?, ?)')
      .run('origin_destination_id', '17479');
    database
      .prepare('INSERT INTO settings (key, value) VALUES (?, ?)')
      .run(
        'origin_destination_label',
        'WIJAYA KUSUMA, GROGOL PETAMBURAN, JAKARTA BARAT, DKI JAKARTA, 11460',
      );
  }
}

export function getDb(): Database.Database {
  if (db) return db;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  db = new Database(DB_PATH);
  ensureSchema(db);
  return db;
}

export function getSetting(key: string, fallback = ''): string {
  const row = getDb().prepare('SELECT value FROM settings WHERE key = ?').get(key) as { value: string } | undefined;
  return row?.value ?? fallback;
}

export function setSetting(key: string, value: string) {
  getDb()
    .prepare(
      `INSERT INTO settings (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    )
    .run(key, value);
}

export function getAllSettings(): Record<string, string> {
  const rows = getDb().prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}
