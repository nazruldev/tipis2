import { createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE_NAME = 'god_session';
export const MAX_AGE_SEC = 60 * 60 * 24 * 7;

function secret() {
  return process.env.SESSION_SECRET || 'tipis2-god-dev-secret-change-me';
}

export function signSession(username: string) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + MAX_AGE_SEC * 1000 }),
  ).toString('base64url');
  const sig = createHmac('sha256', secret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function readSession(token: string | undefined | null): { username: string } | null {
  if (!token) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = createHmac('sha256', secret()).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { u: string; exp: number };
    if (!data.u || data.exp < Date.now()) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

export const sessionCookie = {
  name: COOKIE_NAME,
  maxAge: MAX_AGE_SEC,
};
