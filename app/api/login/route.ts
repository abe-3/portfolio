import { NextResponse } from 'next/server';
import { createSession, sessionCookie, sessionMaxAge, sessionSecret, verifyPassword } from '@/lib/auth';

const failureDelayMs = 1000;

export async function POST(request: Request) {
  const stored = process.env.FILES_PASSWORD_HASH;
  if (!stored) throw new Error('FILES_PASSWORD_HASH is not set');

  const password = (await request.formData()).get('password');
  if (typeof password !== 'string' || !(await verifyPassword(password, stored))) {
    await new Promise((resolve) => setTimeout(resolve, failureDelayMs));
    return NextResponse.json({ error: 'Wrong password' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, createSession(sessionSecret()), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: sessionMaxAge,
  });
  return response;
}
