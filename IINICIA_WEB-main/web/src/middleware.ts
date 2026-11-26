import { NextRequest, NextResponse } from 'next/server';

const COOKIE_NAME = 'iinicia_session';
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? ''
    : 'iinicia_next_session_hmac_secret_2026_9f8506a818704a4ea95c');

function base64UrlToUint8Array(base64url: string): Uint8Array {
  const base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Verificación criptográfica HMAC-SHA256 real en Edge Runtime (Web Crypto API)
 */
async function verifyAndParseSession(
  cookieValue: string | undefined
): Promise<{ role: string; exp: number } | null> {
  if (!cookieValue || !SESSION_SECRET) return null;
  try {
    const parts = cookieValue.split('.');
    if (parts.length !== 2) return null;
    const [data, sig] = parts;
    if (!data || !sig) return null;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(SESSION_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const sigBytes = base64UrlToUint8Array(sig);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(data)
    );
    if (!valid) return null;

    const payloadBytes = base64UrlToUint8Array(data);
    const jsonStr = new TextDecoder().decode(payloadBytes);
    const parsed = JSON.parse(jsonStr);

    if (parsed.exp && parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return { role: parsed?.user?.role || '', exp: parsed.exp };
  } catch {
    return null;
  }
}

function getDefaultDashboard(role: string): string {
  switch (role) {
    case 'administrador':
      return '/dashboard/admin';
    case 'coordinador':
      return '/dashboard/coordinador';
    case 'profesor':
      return '/dashboard/profesor';
    case 'estudiante':
      return '/dashboard/estudiante';
    case 'aspirante':
      return '/dashboard/aspirante';
    default:
      return '/auth/login';
  }
}

function applySecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://images.unsplash.com https://*.supabase.co https://lh3.googleusercontent.com",
      "connect-src 'self' http://localhost:3001 http://127.0.0.1:3001 http://localhost:8080 https://*.supabase.co wss://*.supabase.co",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  );
  if (process.env.NODE_ENV === 'production') {
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/dashboard')) {
    const sessionCookie = request.cookies.get(COOKIE_NAME)?.value;
    const session = await verifyAndParseSession(sessionCookie);

    if (!session || !session.role) {
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      const res = NextResponse.redirect(loginUrl);
      if (sessionCookie) res.cookies.delete(COOKIE_NAME);
      return applySecurityHeaders(res);
    }

    // Protección RBAC en servidor con firma verificada
    if (pathname.startsWith('/dashboard/admin') && session.role !== 'administrador') {
      return applySecurityHeaders(
        NextResponse.redirect(new URL(getDefaultDashboard(session.role), request.url))
      );
    }
    if (
      pathname.startsWith('/dashboard/coordinador') &&
      !['administrador', 'coordinador'].includes(session.role)
    ) {
      return applySecurityHeaders(
        NextResponse.redirect(new URL(getDefaultDashboard(session.role), request.url))
      );
    }
    if (
      pathname.startsWith('/dashboard/profesor') &&
      !['administrador', 'profesor'].includes(session.role)
    ) {
      return applySecurityHeaders(
        NextResponse.redirect(new URL(getDefaultDashboard(session.role), request.url))
      );
    }
  }

  return applySecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
