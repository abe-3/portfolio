import { NextResponse, type NextRequest } from 'next/server';
import { isSignedIn, sessionCookie } from '@/lib/auth';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const signedIn = isSignedIn(request.cookies.get(sessionCookie)?.value);

  if (pathname === '/files/login') {
    return signedIn ? NextResponse.redirect(new URL('/files', request.url)) : NextResponse.next();
  }
  if (signedIn) return NextResponse.next();
  if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  return NextResponse.redirect(new URL('/files/login', request.url));
}

export const config = {
  matcher: ['/files/:path*', '/api/files/:path*'],
};
