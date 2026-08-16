import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';

export async function requireClerkUser() {
  const { userId } = await auth();
  if (!userId) {
    return {
      userId: null as string | null,
      error: NextResponse.json({ ok: false, error: 'Silakan masuk dulu' }, { status: 401 }),
    };
  }
  return { userId, error: null };
}
