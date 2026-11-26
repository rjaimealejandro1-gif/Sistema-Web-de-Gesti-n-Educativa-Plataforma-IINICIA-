import test from "node:test";
import assert from "node:assert/strict";
import {
  signJwt,
  verifyJwt,
  extractToken,
  requireAuth,
  requireRole,
  securityHeaders,
  createRateLimiter,
  validatePdfBase64,
  generateMoodleSsoUrl,
  verifyMoodleSso,
  generateStrongPassword,
} from "../security.js";

test("JWT HS256: firma y verifica correctamente un token válido", () => {
  const token = signJwt({ sub: "101", username: "carlos.prueba", role: "estudiante" }, 3600);
  assert.equal(typeof token, "string");
  assert.equal(token.split(".").length, 3);

  const decoded = verifyJwt(token);
  assert.ok(decoded);
  assert.equal(decoded.sub, "101");
  assert.equal(decoded.username, "carlos.prueba");
  assert.equal(decoded.role, "estudiante");
});

test("JWT HS256: rechaza tokens alterados o con firma inválida", () => {
  const token = signJwt({ sub: "101", role: "estudiante" }, 3600);
  const [header, , sig] = token.split(".");
  // Intentar escalar privilegios cambiando el payload en base64url
  const forgedPayload = Buffer.from(JSON.stringify({ sub: "101", role: "administrador" })).toString("base64url");
  const forgedToken = `${header}.${forgedPayload}.${sig}`;

  assert.equal(verifyJwt(forgedToken), null);
  assert.equal(verifyJwt("token.invalido"), null);
  assert.equal(verifyJwt(""), null);
});

test("JWT HS256: rechaza tokens expirados", () => {
  const expiredToken = signJwt({ sub: "101", role: "estudiante" }, -10);
  assert.equal(verifyJwt(expiredToken), null);
});

test("extractToken: extrae JWT desde cabecera Authorization Bearer o Cookie HttpOnly", () => {
  const bearerReq = { headers: { authorization: "Bearer abc.def.ghi" } };
  assert.equal(extractToken(bearerReq), "abc.def.ghi");

  const cookieReq = { headers: { cookie: "otra=1; iinicia_jwt=xyz.123.456; theme=dark" } };
  assert.equal(extractToken(cookieReq), "xyz.123.456");

  const emptyReq = { headers: {} };
  assert.equal(extractToken(emptyReq), null);
});

test("requireAuth y requireRole (RBAC): bloquean accesos no autorizados y permiten roles válidos", () => {
  const createMockRes = () => {
    const res = { statusCode: 200, body: null };
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
    res.json = (data) => {
      res.body = data;
      return res;
    };
    return res;
  };

  // 1. Sin token -> 401
  const res401 = createMockRes();
  let nextCalled = false;
  requireAuth({ headers: {} }, res401, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, false);
  assert.equal(res401.statusCode, 401);

  // 2. Estudiante intentando acceder a ruta de administrador -> 403
  const studentToken = signJwt({ sub: "3", role: "estudiante" });
  const reqStudent = { headers: { authorization: `Bearer ${studentToken}` } };
  const res403 = createMockRes();
  requireAuth(reqStudent, res403, () => {});
  assert.equal(reqStudent.user.role, "estudiante");

  let adminNext = false;
  requireRole("administrador")(reqStudent, res403, () => {
    adminNext = true;
  });
  assert.equal(adminNext, false);
  assert.equal(res403.statusCode, 403);

  // 3. Administrador accediendo a ruta de administrador -> 200 / next()
  const adminToken = signJwt({ sub: "2", role: "administrador" });
  const reqAdmin = { headers: { authorization: `Bearer ${adminToken}` } };
  const res200 = createMockRes();
  requireAuth(reqAdmin, res200, () => {});
  let allowed = false;
  requireRole("administrador")(reqAdmin, res200, () => {
    allowed = true;
  });
  assert.equal(allowed, true);
});

test("createRateLimiter: permite peticiones dentro del límite y devuelve 429 al excederlo", () => {
  const limiter = createRateLimiter({ windowMs: 60_000, max: 2, message: "Límite alcanzado" });
  const req = { headers: {}, socket: { remoteAddress: "127.0.0.99" } };

  const runOnce = () => {
    let passed = false;
    let statusCode = 200;
    const headers = {};
    const res = {
      setHeader: (k, v) => (headers[k] = v),
      status: (c) => {
        statusCode = c;
        return res;
      },
      json: () => res,
    };
    limiter(req, res, () => {
      passed = true;
    });
    return { passed, statusCode, headers };
  };

  assert.equal(runOnce().passed, true);
  assert.equal(runOnce().passed, true);
  const third = runOnce();
  assert.equal(third.passed, false);
  assert.equal(third.statusCode, 429);
  assert.ok(third.headers["Retry-After"]);
});

test("validatePdfBase64: acepta PDFs válidos y rechaza archivos falsos o sobredimensionados", () => {
  const validPdf = Buffer.from("%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF").toString("base64");
  const ok = validatePdfBase64(`data:application/pdf;base64,${validPdf}`);
  assert.equal(ok.valid, true);
  assert.ok(Buffer.isBuffer(ok.buffer));

  // Archivo de texto disfrazado de PDF
  const fakePdf = Buffer.from("<html><script>alert(1)</script></html>").toString("base64");
  const bad = validatePdfBase64(fakePdf);
  assert.equal(bad.valid, false);

  // Archivo vacío
  assert.equal(validatePdfBase64("").valid, false);
});

test("securityHeaders: inyecta cabeceras defensivas y elimina X-Powered-By", () => {
  const setMap = {};
  let removed = null;
  const res = {
    setHeader: (k, v) => (setMap[k] = v),
    removeHeader: (k) => (removed = k),
  };
  let nextCalled = false;
  securityHeaders({}, res, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, true);
  assert.equal(setMap["X-Content-Type-Options"], "nosniff");
  assert.equal(setMap["X-Frame-Options"], "DENY");
  assert.ok(setMap["Content-Security-Policy"]);
  assert.equal(removed, "X-Powered-By");
});

test("Moodle SSO: genera URL con firma HMAC + nonce anti-replay y valida un solo uso", () => {
  const user = {
    username: "caleb.jrzr",
    email: "caleb.jrzr@gmail.com",
    full_name: "Caleb Juárez",
  };

  const ssoUrl = generateMoodleSsoUrl(user, "/course/view.php?id=2");
  assert.ok(ssoUrl.includes("/sso.php?"));
  assert.ok(ssoUrl.includes("user=caleb.jrzr"));
  assert.ok(ssoUrl.includes("nonce="));

  const parsed = new URL(ssoUrl);
  const u = parsed.searchParams.get("user");
  const e = parsed.searchParams.get("email");
  const t = parsed.searchParams.get("time");
  const n = parsed.searchParams.get("nonce");
  const sig = parsed.searchParams.get("sig");

  // Primer uso con firma válida debe pasar
  assert.equal(verifyMoodleSso(u, e, t, n, sig), true);

  // Segundo uso del mismo nonce debe ser rechazado (anti-replay)
  assert.equal(verifyMoodleSso(u, e, t, n, sig), false);

  // Firma alterada debe ser rechazada
  assert.equal(verifyMoodleSso(u, e, t, "otro_nonce_valido", "badsignature123"), false);

  // Solicitud expirada (> 120s) debe ser rechazada
  assert.equal(verifyMoodleSso(u, e, String(Number(t) - 300), "nonce_expirado", sig), false);
});

test("generateStrongPassword: crea contraseñas aleatorias complejas sin repetición", () => {
  const p1 = generateStrongPassword();
  const p2 = generateStrongPassword();
  assert.notEqual(p1, p2);
  assert.ok(p1.length >= 16);
  assert.ok(/[A-Z]/.test(p1) && /[a-z]/.test(p1) && /[0-9]/.test(p1) && /[!#]/.test(p1));
});
