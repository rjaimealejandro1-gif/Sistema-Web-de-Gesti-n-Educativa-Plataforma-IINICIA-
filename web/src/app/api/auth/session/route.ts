import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const COOKIE_NAME = 'iinicia_session';
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? ''
    : 'iinicia_next_session_hmac_secret_2026_9f8506a818704a4ea95c');

function signSession(payload: object): string {
  const data = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(data)
    .digest('base64url');
  return `${data}.${sig}`;
}

function verifySession(cookieValue: string): any | null {
  try {
    const [data, sig] = cookieValue.split('.');
    if (!data || !sig) return null;

    const expected = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(data)
      .digest('base64url');

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    const decoded = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const cookie = request.cookies.get(COOKIE_NAME)?.value;
  if (!cookie) {
    return NextResponse.json({ authenticated: false, user: null, token: null }, { status: 200 });
  }

  const session = verifySession(cookie);
  if (!session) {
    const res = NextResponse.json({ authenticated: false, user: null, token: null }, { status: 200 });
    res.cookies.delete(COOKIE_NAME);
    return res;
  }

  return NextResponse.json({
    authenticated: true,
    user: session.user,
    token: session.token || null,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user, token } = body;

    if (!user || !user.id || !user.role) {
      return NextResponse.json({ error: 'Datos de sesión inválidos' }, { status: 400 });
    }

    const payload = {
      user,
      token: token || null,
      exp: Math.floor(Date.now() / 1000) + 8 * 60 * 60, // 8 horas
    };

    const signedValue = signSession(payload);
    const response = NextResponse.json({ success: true, user });

    response.cookies.set(COOKIE_NAME, signedValue, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 8 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Error al establecer sesión segura' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(COOKIE_NAME);
  return response;
}
