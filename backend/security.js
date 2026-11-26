import crypto from "crypto";

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === "production"
    ? (() => {
        throw new Error("FATAL: JWT_SECRET debe definirse en variables de entorno en producción.");
      })()
    : "iinicia_jwt_secret_2026_9f8506a818704a4ea95cf684f5d6ac88_prod");

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), "utf8");
  return buf.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function base64UrlDecode(str) {
  let padded = str.replace(/-/g, "+").replace(/_/g, "/");
  while (padded.length % 4) padded += "=";
  return Buffer.from(padded, "base64").toString("utf8");
}

/**
 * Firma un token JWT HS256 sin dependencias externas usando Node crypto nativo
 */
export function signJwt(payload, expiresInSeconds = 8 * 60 * 60) {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const fullPayload = {
    ...payload,
    iat: now,
    exp: now + expiresInSeconds,
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));
  const data = `${encodedHeader}.${encodedPayload}`;

  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(data)
    .digest();

  return `${data}.${base64UrlEncode(signature)}`;
}

/**
 * Verifica firma y expiración de un JWT HS256
 */
export function verifyJwt(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [encodedHeader, encodedPayload, encodedSig] = parts;
  const data = `${encodedHeader}.${encodedPayload}`;

  const expectedSig = base64UrlEncode(
    crypto.createHmac("sha256", JWT_SECRET).update(data).digest()
  );

  // Comparación en tiempo constante para evitar timing attacks
  const sigBuf = Buffer.from(encodedSig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/**
 * Extrae el Bearer token del header Authorization o de la cookie HttpOnly
 */
export function extractToken(req) {
  const authHeader = req.headers.authorization || "";
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }

  const cookieHeader = req.headers.cookie || "";
  const match = cookieHeader.match(/(?:^|;\s*)iinicia_jwt=([^;]+)/);
  if (match) {
    return decodeURIComponent(match[1]);
  }
  return null;
}

/**
 * Middleware: Exige JWT válido
 */
export function requireAuth(req, res, next) {
  const token = extractToken(req);
  const decoded = verifyJwt(token);
  if (!decoded) {
    return res.status(401).json({
      error: "No autorizado. Inicia sesión para obtener un token de acceso válido.",
    });
  }
  req.user = decoded;
  next();
}

/**
 * Middleware: Exige uno de los roles permitidos (RBAC)
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Autenticación requerida." });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Acceso denegado. Se requiere rol: ${allowedRoles.join(" o ")}.`,
      });
    }
    next();
  };
}

/**
 * Middleware: Cabeceras de seguridad HTTP (Helmet-equivalent)
 */
export function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  if (process.env.NODE_ENV === "production") {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  res.removeHeader("X-Powered-By");
  next();
}

/**
 * Middleware: Rate Limiter en memoria por IP (ventana deslizante)
 */
export function createRateLimiter({ windowMs = 60_000, max = 60, message = "Demasiadas peticiones. Intenta en un minuto." } = {}) {
  const hits = new Map();

  // Limpieza periódica para evitar fugas de memoria
  setInterval(() => {
    const now = Date.now();
    for (const [ip, timestamps] of hits.entries()) {
      const valid = timestamps.filter((t) => now - t < windowMs);
      if (valid.length === 0) hits.delete(ip);
      else hits.set(ip, valid);
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const ip =
      req.headers["x-forwarded-for"]?.toString().split(",")[0].trim() ||
      req.socket?.remoteAddress ||
      "unknown";
    const now = Date.now();
    const timestamps = (hits.get(ip) || []).filter((t) => now - t < windowMs);

    if (timestamps.length >= max) {
      res.setHeader("Retry-After", Math.ceil(windowMs / 1000));
      return res.status(429).json({ error: message });
    }

    timestamps.push(now);
    hits.set(ip, timestamps);
    next();
  };
}

/**
 * Validación de archivo PDF codificado en Base64 (verifica cabecera mágica %PDF- y tamaño <= 5MB)
 */
export function validatePdfBase64(base64String) {
  if (!base64String || typeof base64String !== "string") {
    return { valid: false, error: "El documento PDF es obligatorio." };
  }

  const clean = base64String.replace(/^data:application\/pdf;base64,/, "").trim();
  const buffer = Buffer.from(clean, "base64");

  if (buffer.length === 0) {
    return { valid: false, error: "El archivo PDF está vacío." };
  }
  if (buffer.length > 5 * 1024 * 1024) {
    return { valid: false, error: "El PDF excede el tamaño máximo permitido de 5 MB." };
  }

  const header = buffer.subarray(0, 5).toString("ascii");
  if (header !== "%PDF-") {
    return { valid: false, error: "El archivo subido no es un documento PDF válido." };
  }

  return { valid: true, buffer };
}

const SSO_SECRET =
  process.env.MOODLE_SSO_SECRET ||
  (process.env.NODE_ENV === "production"
    ? (() => {
        throw new Error("FATAL: MOODLE_SSO_SECRET debe definirse en producción.");
      })()
    : "iinicia_sso_hmac_2026_7f3a9c1e5b8d42a6f0e1c3b5a7d9e2f4");

const usedSsoNonces = new Map();

/**
 * Genera una contraseña aleatoria criptográficamente fuerte compatible con Moodle
 */
export function generateStrongPassword() {
  const rand = crypto.randomBytes(12).toString("base64url");
  return `Ii!9${rand}aZ#`;
}

/**
 * Genera URL de enlace con firma HMAC-SHA256 y nonce de un solo uso para SSO hacia Moodle
 */
export function generateMoodleSsoUrl(user, targetPath = "/my/") {
  const rawUrl = process.env.MOODLE_URL || "http://127.0.0.1:8080";
  const moodleBase = rawUrl.replace("127.0.0.1", "localhost").replace(/\/+$/, "");
  const username = String(
    user.username ||
      (user.email ? user.email.split("@")[0].toLowerCase().replace(/[^a-z0-9._-]/g, "") : "estudiante")
  ).toLowerCase();
  const email = String(user.email || `${username}@iinicia.org`).toLowerCase();
  const name = String(user.full_name || username);
  const time = Math.floor(Date.now() / 1000);
  const nonce = crypto.randomBytes(16).toString("hex");

  const hmac = crypto.createHmac("sha256", SSO_SECRET);
  hmac.update(`${username}|${email}|${time}|${nonce}`);
  const sig = hmac.digest("hex");

  const query = new URLSearchParams({
    user: username,
    email: email,
    name: name,
    time: String(time),
    nonce: nonce,
    sig: sig,
    redirect: targetPath,
  });

  return `${moodleBase}/sso.php?${query.toString()}`;
}

/**
 * Verifica la firma, ventana estricta (120s) y unicidad del nonce anti-replay
 */
export function verifyMoodleSso(username, email, time, nonce, sig) {
  if ((!username && !email) || !nonce || !sig) return false;
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - Number(time)) > 120) return false;

  // Limpiar nonces expirados
  for (const [k, exp] of usedSsoNonces.entries()) {
    if (exp < now) usedSsoNonces.delete(k);
  }
  if (usedSsoNonces.has(nonce)) return false;

  const hmac = crypto.createHmac("sha256", SSO_SECRET);
  hmac.update(`${username.toLowerCase()}|${email.toLowerCase()}|${time}|${nonce}`);
  const expected = hmac.digest("hex");

  const sigBuf = Buffer.from(sig || "", "hex");
  const expBuf = Buffer.from(expected, "hex");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  usedSsoNonces.set(nonce, now + 180);
  return true;
}
