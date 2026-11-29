import { del, list } from '@vercel/blob';
import { NextResponse, type NextRequest } from 'next/server';
import { isSignedIn, sessionCookie } from '@/lib/auth';
import { blobLimitResponse, storageLimitBytes, storageUsedBytes } from '@/lib/blob';

// proxy.ts already blocks signed-out requests, but a matcher typo or a future refactor of the
// proxy shouldn't be enough to expose files, so every handler checks again.
function signedOut(request: NextRequest) {
  return !isSignedIn(request.cookies.get(sessionCookie)?.value);
}

export async function GET(request: NextRequest) {
  if (signedOut(request)) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  const prefix = request.nextUrl.searchParams.get('prefix') ?? '';

  try {
    if (request.nextUrl.searchParams.has('usage')) {
      return NextResponse.json({ usedBytes: await storageUsedBytes(), limitBytes: storageLimitBytes });
    }
    const folders: string[] = [];
    const files: { pathname: string; size: number; uploadedAt: string }[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, mode: 'folded', cursor });
      folders.push(...page.folders);
      files.push(...page.blobs.map((b) => ({ pathname: b.pathname, size: b.size, uploadedAt: b.uploadedAt.toISOString() })));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return NextResponse.json({ folders, files });
  } catch (error) {
    return blobLimitResponse(error);
  }
}

export async function DELETE(request: NextRequest) {
  if (signedOut(request)) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  const { pathname } = (await request.json()) as { pathname?: unknown };
  if (typeof pathname !== 'string' || pathname === '') {
    return NextResponse.json({ error: 'Missing pathname' }, { status: 400 });
  }

  try {
    await del(pathname);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return blobLimitResponse(error);
  }
}
