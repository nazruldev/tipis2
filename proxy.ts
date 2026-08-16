import { clerkMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { readSession, sessionCookie } from '@/lib/session';

export default clerkMiddleware(async (_auth, request) => {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith('/god')) return;
  if (pathname === '/god/login') return;

  const session = readSession(request.cookies.get(sessionCookie.name)?.value);
  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = '/god/login';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
