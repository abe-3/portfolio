import { get } from '@vercel/blob';
import { NextResponse, type NextRequest } from 'next/server';
import { isSignedIn, sessionCookie } from '@/lib/auth';
import { blobLimitResponse } from '@/lib/blob';

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  // Checked here as well as in proxy.ts, so a proxy misconfiguration can't leak a download.
  if (!isSignedIn(request.cookies.get(sessionCookie)?.value)) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  }
  const pathname = (await params).path.join('/');

  try {
    const result = await get(pathname, { access: 'private' });
    if (!result || result.statusCode !== 200) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const filename = pathname.split('/').at(-1) ?? pathname;
    return new Response(result.stream, {
      headers: {
        'Content-Type': result.blob.contentType,
        'Content-Length': String(result.blob.size),
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    return blobLimitResponse(error);
  }
}
