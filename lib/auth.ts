import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { getDb } from '@/lib/db';
import { signSession } from '@/lib/session';

export { readSession, sessionCookie, signSession } from '@/lib/session';

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const next = scryptSync(password, salt, 64);
  const prev = Buffer.from(hash, 'hex');
  if (next.length !== prev.length) return false;
  return timingSafeEqual(next, prev);
}

export function ensureDefaultAdmin() {
  const database = getDb();
  const count = database.prepare('SELECT COUNT(*) as n FROM admins').get() as { n: number };
  if (count.n > 0) return;
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'tipis2god';
  database
    .prepare('INSERT INTO admins (username, password_hash, created_at) VALUES (?, ?, ?)')
    .run(username, hashPassword(password), new Date().toISOString());
}

export function loginAdmin(username: string, password: string) {
  ensureDefaultAdmin();
  const row = getDb()
    .prepare('SELECT username, password_hash FROM admins WHERE username = ?')
    .get(username) as { username: string; password_hash: string } | undefined;
  if (!row || !verifyPassword(password, row.password_hash)) return null;
  return signSession(row.username);
}
