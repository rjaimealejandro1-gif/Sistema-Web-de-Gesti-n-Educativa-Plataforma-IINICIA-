import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { MOODLE_CONFIG, callMoodleApi } from '@/lib/moodle';

const COOKIE_NAME = 'iinicia_session';
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? ''
    : 'iinicia_next_session_hmac_secret_2026_9f8506a818704a4ea95c');

// Lista blanca estricta de funciones permitidas para el endpoint interno
const ALLOWED_WS_FUNCTIONS = new Set([
  'core_webservice_get_site_info',
  'core_course_get_courses',
  'core_course_get_contents',
]);

function verifySession(cookieValue: string | undefined): any | null {
  if (!cookieValue || !SESSION_SECRET) return null;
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

function safePublicConfig() {
  return {
    baseUrl: MOODLE_CONFIG.baseUrl,
    serviceShortname: MOODLE_CONFIG.serviceShortname,
    tokenConfigured: !!MOODLE_CONFIG.token,
  };
}

export async function GET(request: NextRequest) {
  const session = verifySession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session || !session.user) {
    return NextResponse.json({ error: 'Autenticación requerida' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action') || 'site_info';
  const courseId = Number(searchParams.get('courseId') || MOODLE_CONFIG.testCourseId);

  if (action === 'site_info') {
    const siteInfo = await callMoodleApi('core_webservice_get_site_info');
    return NextResponse.json({
      config: safePublicConfig(),
      siteInfo,
    });
  }

  if (action === 'course') {
    if (!Number.isInteger(courseId) || courseId <= 0) {
      return NextResponse.json({ error: 'courseId inválido' }, { status: 400 });
    }
    const courseInfo = await callMoodleApi('core_course_get_courses', {
      'options[ids][0]': courseId,
    });
    return NextResponse.json({
      config: safePublicConfig(),
      courseInfo,
    });
  }

  if (action === 'contents') {
    if (!Number.isInteger(courseId) || courseId <= 0) {
      return NextResponse.json({ error: 'courseId inválido' }, { status: 400 });
    }
    const contents = await callMoodleApi('core_course_get_contents', {
      courseid: courseId,
    });
    return NextResponse.json({
      config: safePublicConfig(),
      contents,
    });
  }

  return NextResponse.json({
    status: 'online',
    config: safePublicConfig(),
  });
}

export async function POST(request: NextRequest) {
  try {
    // 1. Exigir autenticación y rol de administrador
    const session = verifySession(request.cookies.get(COOKIE_NAME)?.value);
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Autenticación requerida' }, { status: 401 });
    }
    if (session.user.role !== 'administrador') {
      return NextResponse.json(
        { error: 'Acceso denegado: requiere privilegios de administrador' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { wsfunction, params } = body;

    if (!wsfunction || typeof wsfunction !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Parámetro wsfunction requerido' },
        { status: 400 }
      );
    }

    // 2. Validar contra lista blanca estricta (evita proxy abierto a funciones administrativas)
    if (!ALLOWED_WS_FUNCTIONS.has(wsfunction)) {
      return NextResponse.json(
        { success: false, error: 'Función no permitida por la política de seguridad' },
        { status: 403 }
      );
    }

    const result = await callMoodleApi(wsfunction, params || {});
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Error de procesamiento en API Route' },
      { status: 500 }
    );
  }
}
