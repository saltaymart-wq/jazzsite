import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'super_secret_admin_key_for_hmac_256');

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Basic Security: Block suspicious User-Agents on API routes
  if (pathname.startsWith('/api/')) {
    const userAgent = request.headers.get('user-agent') || '';
    const isSuspicious = !userAgent || userAgent.includes('curl') || userAgent.includes('Wget');
    
    if (isSuspicious) {
      return NextResponse.json({ error: 'Direct API access forbidden.' }, { status: 403 });
    }
  }

  // 2. Protect Admin APIs 
  const isAdminAction = pathname.startsWith('/api/admin/') && !pathname.endsWith('/login');

  if (isAdminAction) {
    // 3. Verify JWT (HMAC-256)
    const token = request.cookies.get('admin_session')?.value;
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized: No Token' }, { status: 401 });
    }

    try {
      await jwtVerify(token, JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      return NextResponse.json({ error: 'Unauthorized: Invalid Token' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/:path*',
  ],
};
