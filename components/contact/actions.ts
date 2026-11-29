'use server';

// The address (an iCloud Hide My Email relay) lives in an env var and is only sent on a click,
// so it isn’t in the public repo or the static HTML.
export async function revealEmail(): Promise<string | null> {
  return process.env.CONTACT_EMAIL ?? null;
}
