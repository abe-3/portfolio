import { describe, expect, it } from 'vitest';
import { createSession, hashPassword, sessionMaxAge, verifyPassword, verifySession } from '@/lib/auth';

describe('passwords', () => {
  it('verifies the right password and rejects others', async () => {
    const stored = await hashPassword('correct horse');
    expect(await verifyPassword('correct horse', stored)).toBe(true);
    expect(await verifyPassword('wrong horse', stored)).toBe(false);
  });
});

describe('sessions', () => {
  const secret = 'test-secret';
  const t = 1_800_000_000_000;

  it('accepts a fresh session and rejects it after expiry', () => {
    const token = createSession(secret, t);
    expect(verifySession(token, secret, t + 1000)).toBe(true);
    expect(verifySession(token, secret, t + sessionMaxAge * 1000 + 1)).toBe(false);
  });

  it('rejects tampered or foreign tokens', () => {
    const token = createSession(secret, t);
    const [, signature] = token.split('.');
    expect(verifySession(`${t + 10 ** 12}.${signature}`, secret, t)).toBe(false);
    expect(verifySession(token, 'other-secret', t)).toBe(false);
    expect(verifySession('garbage', secret, t)).toBe(false);
    expect(verifySession(undefined, secret, t)).toBe(false);
  });
});
