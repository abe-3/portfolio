import { BlobFileTooLargeError, BlobServiceRateLimited, BlobStoreSuspendedError, list } from '@vercel/blob';
import { NextResponse } from 'next/server';

// Hobby storage limit. Uploads are capped to what's left so the store never goes over and gets suspended.
export const storageLimitBytes = 1_000_000_000;

export async function storageUsedBytes(): Promise<number> {
  let used = 0;
  let cursor: string | undefined;
  do {
    const page = await list({ cursor, limit: 1000 });
    used += page.blobs.reduce((sum, blob) => sum + blob.size, 0);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return used;
}

// Hobby plan limits surface as these errors. Turn them into a message the file manager can show;
// anything else is a real failure and should surface as one.
export function blobLimitResponse(error: unknown): NextResponse {
  if (error instanceof BlobServiceRateLimited) {
    return NextResponse.json({ error: 'Vercel Blob rate limit or monthly operation limit reached. Try again later.' }, { status: 429 });
  }
  if (error instanceof BlobStoreSuspendedError) {
    return NextResponse.json({ error: 'The Blob store is suspended, most likely because it went over the free-tier storage limit.' }, { status: 507 });
  }
  if (error instanceof BlobFileTooLargeError) {
    return NextResponse.json({ error: 'That file is larger than the store allows.' }, { status: 413 });
  }
  throw error;
}
