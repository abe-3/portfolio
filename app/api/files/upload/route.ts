import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse, type NextRequest } from 'next/server';
import { isSignedIn, sessionCookie } from '@/lib/auth';
import { blobLimitResponse } from '@/lib/blob';

// No onUploadCompleted: that callback would come from Vercel without our cookie, and nothing here
// needs it. So every request to this route is a token request from the signed-in browser.
export async function POST(request: NextRequest) {
  if (!isSignedIn(request.cookies.get(sessionCookie)?.value)) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  }
  const body = (await request.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({ addRandomSuffix: false, allowOverwrite: false }),
    });
    return NextResponse.json(result);
  } catch (error) {
    return blobLimitResponse(error);
  }
}
