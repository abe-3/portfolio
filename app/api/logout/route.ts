import { NextResponse } from 'next/server';
import { sessionCookie } from '@/lib/auth';

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL('/files/login', request.url), 303);
  response.cookies.delete(sessionCookie);
  return response;
}
