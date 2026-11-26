import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const COOKIE_NAME = 'iinicia_session';
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? ''
    : 'iinicia_next_session_hmac_secret_2026_9f8506a818704a4ea95c');
const SSO_SECRET =
  process.env.MOODLE_SSO_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? ''
    : 'iinicia_sso_hmac_2026_7f3a9c1e5b8d42a6f0e1c3b5a7d9e2f4');
const RAW_MOODLE_URL = process.env.NEXT_PUBLIC_MOODLE_URL || 'http://localhost:8080';

function verifySession(cookieValue: string): any | null {
  if (!SESSION_SECRET) return null;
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
  if (!SSO_SECRET) {
    return NextResponse.json(
      { error: 'Configuración de enlace seguro incompleta en servidor.' },
      { status: 500 }
    );
  }

  const cookie = request.cookies.get(COOKIE_NAME)?.value;
  const session = cookie ? verifySession(cookie) : null;

  // Si no hay sesión válida, enviar al login del portal
  if (!session || !session.user) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', '/api/moodle/launch');
    return NextResponse.redirect(loginUrl);
  }

  const user = session.user;
  const username = String(
    user.username ||
      (user.email ? user.email.split('@')[0].toLowerCase().replace(/[^a-z0-9._-]/g, '') : 'estudiante')
  ).toLowerCase();
  const email = String(user.email || `${username}@iinicia.org`).toLowerCase();
  const name = String(user.full_name || username);
  const time = Math.floor(Date.now() / 1000);
  const nonce = crypto.randomBytes(16).toString('hex');

  // Generar firma criptográfica HMAC-SHA256 con nonce anti-replay
  const hmac = crypto.createHmac('sha256', SSO_SECRET);
  hmac.update(`${username}|${email}|${time}|${nonce}`);
  const sig = hmac.digest('hex');

  const { searchParams } = new URL(request.url);
  const courseId = searchParams.get('courseId');
  const safeCourseId = courseId && /^\d+$/.test(courseId) ? courseId : null;
  const redirect = safeCourseId ? `/course/view.php?id=${safeCourseId}` : '/my/';

  const params = new URLSearchParams({
    user: username,
    email: email,
    name: name,
    time: String(time),
    nonce: nonce,
    sig: sig,
    redirect: redirect,
  });

  const moodleBase = RAW_MOODLE_URL.replace(/\/+$/, '');
  const targetUrl = `${moodleBase}/sso.php?${params.toString()}`;

  const response = NextResponse.redirect(targetUrl);
  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  response.headers.set('Pragma', 'no-cache');
  return response;
}
