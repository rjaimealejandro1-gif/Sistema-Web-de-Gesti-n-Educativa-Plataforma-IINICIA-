import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
import {
  listarCursos,
  crearCursoMoodle,
  crearOObtenerUsuarioMoodle,
  loginMoodle,
  obtenerUsuarioPorNombre,
  obtenerCursosDeUsuario,
  matricularUsuarioEnCurso,
  desmatricularUsuarioDeCurso,
  obtenerTareasDeCurso,
  obtenerResumenAcademicoUsuario,
} from "./moodleService.js";
import {
  signJwt,
  requireAuth,
  requireRole,
  securityHeaders,
  createRateLimiter,
  validatePdfBase64,
  generateMoodleSsoUrl,
  generateStrongPassword,
} from "./security.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "data");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const ADMISSIONS_FILE = path.join(DATA_DIR, "admissions.json");

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function readAdmissions() {
  try {
    if (!fs.existsSync(ADMISSIONS_FILE)) return [];
    return JSON.parse(fs.readFileSync(ADMISSIONS_FILE, "utf8"));
  } catch {
    return [];
  }
}

function writeAdmissions(list) {
  fs.writeFileSync(ADMISSIONS_FILE, JSON.stringify(list, null, 2), "utf8");
}

const app = express();

// 1. Cabeceras de seguridad HTTP
app.use(securityHeaders);

// 2. CORS restringido a orígenes explícitos (permite clientes móviles nativos sin Origin)
const allowedOrigins = (
  process.env.ALLOWED_ORIGINS || "http://localhost:3000,http://127.0.0.1:3000"
)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origen no permitido por política CORS: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Límite de payload hasta 8MB para permitir subida de PDFs en Base64 (<= 5MB reales)
app.use(express.json({ limit: "8mb" }));

// 3. Rate Limiting (general y estricto para autenticación)
const generalLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 120,
  message: "Demasiadas peticiones desde tu IP. Intenta nuevamente en un minuto.",
});
const authLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 15,
  message: "Límite de intentos de autenticación alcanzado. Espera 60 segundos.",
});

app.use("/api", generalLimiter);

// Health Check público
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    service: "IINICIA Backend API / BFF (Hardened)",
    security: {
      jwt: true,
      rbac: true,
      rateLimit: true,
      corsRestricted: true,
    },
    moodle_url: process.env.MOODLE_URL || "http://localhost:8080",
    timestamp: new Date().toISOString(),
  });
});

// ============================================================================
// AUTENTICACIÓN Y EMISIÓN DE JWT
// ============================================================================

// Login tradicional (emite JWT firmado; nunca expone el token maestro de Moodle)
app.post("/api/login", authLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || typeof username !== "string" || username.trim().length < 2) {
    return res.status(400).json({ error: "Usuario o correo inválido." });
  }

  try {
    // Verificar si el usuario tiene solicitud de admisión registrada localmente
    const admissions = readAdmissions();
    const cleanInput = username.trim().toLowerCase();
    const matchedApp = admissions.find(
      (a) =>
        a.email.toLowerCase() === cleanInput ||
        a.username.toLowerCase() === cleanInput
    );

    if (matchedApp) {
      const userObj = {
        id: matchedApp.moodle_user_id || matchedApp.id,
        username: matchedApp.username,
        full_name: matchedApp.full_name,
        email: matchedApp.email,
        phone: matchedApp.phone,
        role: matchedApp.status === "aprobado" ? "estudiante" : "aspirante",
        moodle_status: matchedApp.status,
        admission_id: matchedApp.id,
      };
      const jwt = signJwt({
        sub: String(userObj.id),
        username: userObj.username,
        email: userObj.email,
        role: userObj.role,
      });
      return res.json({ success: true, token: jwt, user: userObj });
    }

    const result = await loginMoodle(username, password);
    const jwt = signJwt({
      sub: String(result.user.id),
      username: result.user.username,
      email: result.user.email,
      role: result.user.role,
    });

    res.json({
      success: true,
      token: jwt,
      user: result.user,
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

// Sincronización de identidad tras autenticación exitosa con Supabase (verificación criptográfica en servidor)
app.post("/api/auth/supabase-sync", authLimiter, async (req, res) => {
  const authHeader = req.headers.authorization || "";
  const accessToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : req.body?.access_token;

  if (!accessToken || typeof accessToken !== "string") {
    return res.status(401).json({ error: "Token de acceso de identidad requerido." });
  }

  const supabaseUrl = process.env.SUPABASE_URL || "https://upyuztleczmwnouuloha.supabase.co";
  const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

  let verifiedEmail = "";
  let verifiedName = "";
  let verifiedId = "";
  let verifiedProvider = req.body?.provider || "google";

  try {
    const verifyRes = await fetch(`${supabaseUrl.replace(/\/+$/, "")}/auth/v1/user`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: supabaseKey,
      },
      signal: AbortSignal.timeout(4000),
    });

    if (!verifyRes.ok) {
      return res.status(401).json({ error: "Token de identidad inválido o expirado." });
    }

    const supaUser = await verifyRes.json();
    if (!supaUser || !supaUser.email) {
      return res.status(401).json({ error: "No se pudo verificar el correo de la cuenta." });
    }

    verifiedEmail = String(supaUser.email).trim().toLowerCase();
    verifiedId = String(supaUser.id || "");
    verifiedName =
      supaUser.user_metadata?.full_name ||
      supaUser.user_metadata?.name ||
      req.body?.full_name ||
      verifiedEmail.split("@")[0];
    verifiedProvider = supaUser.app_metadata?.provider || verifiedProvider;
  } catch (err) {
    return res.status(502).json({ error: "No fue posible validar la identidad contra el proveedor." });
  }

  const cleanEmail = verifiedEmail;
  const admissions = readAdmissions();
  const existingApp = admissions.find((a) => a.email.toLowerCase() === cleanEmail);

  let userObj;
  if (existingApp) {
    userObj = {
      id: existingApp.moodle_user_id || existingApp.id,
      username: existingApp.username,
      full_name: existingApp.full_name || verifiedName,
      email: cleanEmail,
      phone: existingApp.phone,
      role: existingApp.status === "aprobado" ? "estudiante" : "aspirante",
      moodle_status: existingApp.status,
      admission_id: existingApp.id,
      provider: verifiedProvider,
    };
  } else {
    const moodleUser = await obtenerUsuarioPorNombre(cleanEmail.split("@")[0]);
    if (moodleUser) {
      userObj = moodleUser;
    } else {
      userObj = {
        id: verifiedId || `supa-${Date.now()}`,
        username: cleanEmail.split("@")[0].replace(/[^a-z0-9._-]/g, ""),
        full_name: verifiedName,
        email: cleanEmail,
        role: "aspirante",
        moodle_status: "sin_documento",
        provider: verifiedProvider,
      };
    }
  }

  const jwt = signJwt({
    sub: String(userObj.id),
    username: userObj.username,
    email: userObj.email,
    role: userObj.role,
  });

  res.json({ success: true, token: jwt, user: userObj, application: existingApp || null });
});

// ============================================================================
// FLUJO DE ADMISIÓN CON PDF + APROBACIÓN DE ADMIN -> ALTA AUTOMÁTICA EN MOODLE
// ============================================================================

// Candidato sube PDF (Promedio de universidad o Credencial) para revisión
app.post("/api/admisiones/solicitudes", authLimiter, async (req, res) => {
  try {
    const {
      full_name,
      email,
      phone,
      password,
      document_type, // 'promedio_universidad' | 'credencial_vigente'
      program_name,
      pdf_base64,
      pdf_filename,
      provider,
    } = req.body || {};

    if (!full_name || !email || !email.includes("@")) {
      return res.status(400).json({ error: "Nombre completo y correo electrónico son obligatorios." });
    }

    const pdfCheck = validatePdfBase64(pdf_base64);
    if (!pdfCheck.valid) {
      return res.status(400).json({ error: pdfCheck.error });
    }

    const cleanEmail = email.trim().toLowerCase();
    const baseUsername = cleanEmail.split("@")[0].replace(/[^a-z0-9._-]/g, "") || `est${Date.now()}`;
    const appId = `adm-${Date.now()}`;
    const safeFileName = `${appId}.pdf`;
    const filePath = path.join(UPLOADS_DIR, safeFileName);

    fs.writeFileSync(filePath, pdfCheck.buffer);

    const admissions = readAdmissions();
    // Reemplazar si ya existía una solicitud previa rechazada/pendiente del mismo correo
    const filtered = admissions.filter((a) => a.email.toLowerCase() !== cleanEmail);

    const newApp = {
      id: appId,
      username: baseUsername,
      full_name: full_name.trim(),
      email: cleanEmail,
      phone: (phone || "").trim(),
      document_type: document_type === "credencial_vigente" ? "credencial_vigente" : "promedio_universidad",
      program_name: program_name || "Pendiente de selección al aprobarse",
      pdf_filename: (pdf_filename || "documento_admision.pdf").replace(/[^a-zA-Z0-9._-\s]/g, ""),
      pdf_stored_file: safeFileName,
      pdf_size_kb: Math.round(pdfCheck.buffer.length / 1024),
      provider: provider || "email_otp",
      status: "pendiente", // 'pendiente' | 'aprobado' | 'rechazado'
      admin_notes: "",
      moodle_user_id: null,
      created_at: new Date().toISOString(),
      reviewed_at: null,
    };

    filtered.unshift(newApp);
    writeAdmissions(filtered);

    const userObj = {
      id: appId,
      username: newApp.username,
      full_name: newApp.full_name,
      email: newApp.email,
      phone: newApp.phone,
      role: "aspirante",
      moodle_status: "pendiente",
      admission_id: appId,
    };

    const jwt = signJwt({
      sub: String(userObj.id),
      username: userObj.username,
      email: userObj.email,
      role: userObj.role,
    });

    const { moodle_password, ...publicApp } = newApp;
    res.status(201).json({
      success: true,
      token: jwt,
      user: userObj,
      application: publicApp,
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Error al registrar solicitud de admisión." });
  }
});

// Aspirante consulta el estado actualizado de su propia solicitud
app.get("/api/admisiones/mi-solicitud", requireAuth, (req, res) => {
  const admissions = readAdmissions();
  const appRecord = admissions.find(
    (a) =>
      a.email.toLowerCase() === (req.user.email || "").toLowerCase() ||
      a.id === req.user.sub
  );

  if (!appRecord) {
    return res.json({ application: null });
  }

  const { moodle_password, ...publicApp } = appRecord;
  let refreshedToken = null;
  let updatedUser = null;

  if (appRecord.status === "aprobado") {
    updatedUser = {
      id: appRecord.moodle_user_id || appRecord.id,
      username: appRecord.username,
      full_name: appRecord.full_name,
      email: appRecord.email,
      phone: appRecord.phone,
      role: "estudiante",
      moodle_status: "aprobado",
      admission_id: appRecord.id,
    };
    refreshedToken = signJwt({
      sub: String(updatedUser.id),
      username: updatedUser.username,
      email: updatedUser.email,
      role: "estudiante",
    });
  }

  res.json({
    application: publicApp,
    upgraded_user: updatedUser,
    token: refreshedToken,
  });
});

// Admin lista todas las solicitudes de admisión (RBAC protegido)
app.get(
  "/api/admisiones/solicitudes",
  requireAuth,
  requireRole("administrador", "coordinador"),
  (req, res) => {
    const admissions = readAdmissions().map(({ moodle_password, ...rest }) => rest);
    res.json(admissions);
  }
);

// Visualizar/Descargar el PDF subido por el candidato (solo Admin/Coordinador o el mismo aspirante)
app.get("/api/admisiones/solicitudes/:id/pdf", requireAuth, (req, res) => {
  const admissions = readAdmissions();
  const record = admissions.find((a) => a.id === req.params.id);
  if (!record) {
    return res.status(404).json({ error: "Solicitud no encontrada." });
  }

  const isStaff = ["administrador", "coordinador"].includes(req.user.role);
  const isOwner = record.email.toLowerCase() === (req.user.email || "").toLowerCase();
  if (!isStaff && !isOwner) {
    return res.status(403).json({ error: "No tienes permiso para ver este documento." });
  }

  const filePath = path.join(UPLOADS_DIR, path.basename(record.pdf_stored_file));
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Archivo PDF no encontrado en almacenamiento." });
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="${record.pdf_filename}"`);
  fs.createReadStream(filePath).pipe(res);
});

// Admin aprueba candidato -> ALTA AUTOMÁTICA EN MOODLE 4.5
app.post(
  "/api/admisiones/solicitudes/:id/aprobar",
  requireAuth,
  requireRole("administrador", "coordinador"),
  async (req, res) => {
    try {
      const admissions = readAdmissions();
      const idx = admissions.findIndex((a) => a.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: "Solicitud no encontrada." });
      }

      const record = admissions[idx];
      const nameParts = record.full_name.trim().split(/\s+/);
      const firstname = nameParts[0] || "Estudiante";
      const lastname = nameParts.slice(1).join(" ") || "IINICIA";

      // Crear usuario automáticamente en Moodle con contraseña criptográfica aleatoria (el ingreso es vía SSO)
      const moodleUser = await crearOObtenerUsuarioMoodle({
        username: record.username,
        password: generateStrongPassword(),
        firstname,
        lastname,
        email: record.email,
      });

      admissions[idx] = {
        ...record,
        status: "aprobado",
        moodle_user_id: moodleUser.id,
        admin_notes: req.body?.notes || "Documentación verificada. Alta automática completada en Moodle 4.5.",
        reviewed_at: new Date().toISOString(),
      };
      writeAdmissions(admissions);

      const { moodle_password, ...publicApp } = admissions[idx];
      res.json({
        success: true,
        message: "Candidato aprobado y dado de alta automáticamente en Moodle 4.5.",
        moodle_user: moodleUser,
        application: publicApp,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Admin rechaza candidato
app.post(
  "/api/admisiones/solicitudes/:id/rechazar",
  requireAuth,
  requireRole("administrador", "coordinador"),
  (req, res) => {
    const admissions = readAdmissions();
    const idx = admissions.findIndex((a) => a.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: "Solicitud no encontrada." });
    }

    admissions[idx] = {
      ...admissions[idx],
      status: "rechazado",
      admin_notes: req.body?.notes || "El documento PDF no cumple con los requisitos institucionales.",
      reviewed_at: new Date().toISOString(),
    };
    writeAdmissions(admissions);

    const { moodle_password, ...publicApp } = admissions[idx];
    res.json({
      success: true,
      message: "Solicitud rechazada.",
      application: publicApp,
    });
  }
);

// ============================================================================
// CURSOS, MATRÍCULA Y RESUMEN ACADÉMICO (SOLO LECTURA DESDE MOODLE)
// ============================================================================

// Catálogo público de cursos
app.get("/api/cursos", async (req, res) => {
  try {
    const cursos = await listarCursos();
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear curso (Protegido: solo Administrador)
app.post(
  "/api/cursos",
  requireAuth,
  requireRole("administrador"),
  async (req, res) => {
    try {
      const nuevoCurso = await crearCursoMoodle(req.body);
      res.json(nuevoCurso);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Crear usuario directo (Protegido: solo Administrador o registro interno controlado)
app.post(
  "/api/usuarios",
  authLimiter,
  requireAuth,
  requireRole("administrador", "coordinador"),
  async (req, res) => {
    try {
      const usuarioMoodle = await crearOObtenerUsuarioMoodle(req.body);
      res.json(usuarioMoodle);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Obtener usuario por username (requiere autenticación)
app.get("/api/usuarios/:username", requireAuth, async (req, res) => {
  try {
    const user = await obtenerUsuarioPorNombre(req.params.username);
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cursos matriculados de un usuario (requiere autenticación)
app.get("/api/usuarios/:userId/cursos", requireAuth, async (req, res) => {
  try {
    const cursos = await obtenerCursosDeUsuario(req.params.userId);
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Matricular usuario en curso (requiere autenticación; impide que aspirantes no aprobados se matriculen)
app.post("/api/matricular", requireAuth, async (req, res) => {
  const { userId, courseId, roleId } = req.body || {};
  if (req.user.role === "aspirante") {
    return res.status(403).json({
      error: "Tu solicitud aún no ha sido aprobada por el administrador. Espera la validación de tu documento PDF.",
    });
  }
  if (!courseId) {
    return res.status(400).json({ error: "El ID del curso es obligatorio." });
  }

  const targetUserId =
    ["administrador", "coordinador"].includes(req.user.role) && userId
      ? userId
      : req.user.sub;

  try {
    await matricularUsuarioEnCurso(targetUserId, courseId, roleId || 5);
    res.json({ success: true, message: "Usuario matriculado con éxito en Moodle" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Desmatricular usuario de curso (requiere autenticación)
app.post("/api/desmatricular", requireAuth, async (req, res) => {
  const { userId, courseId } = req.body || {};
  if (!courseId) {
    return res.status(400).json({ error: "El ID del curso es obligatorio." });
  }
  const targetUserId =
    ["administrador", "coordinador"].includes(req.user.role) && userId
      ? userId
      : req.user.sub;

  try {
    await desmatricularUsuarioDeCurso(targetUserId, courseId);
    res.json({ success: true, message: "Usuario dado de baja del curso en Moodle" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Tareas de un curso (solo lectura)
app.get("/api/cursos/:courseId/tareas", requireAuth, async (req, res) => {
  try {
    const tareas = await obtenerTareasDeCurso(req.params.courseId);
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Resumen académico integral de solo lectura (Calificaciones, Tareas Pendientes y Progreso)
app.get("/api/academico/resumen/:userId", requireAuth, async (req, res) => {
  try {
    const resumen = await obtenerResumenAcademicoUsuario(req.params.userId);
    res.json(resumen);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// URL de auto-login / SSO hacia Moodle con firma criptográfica HMAC y nonce de un solo uso
app.get("/api/moodle/launch-url", requireAuth, (req, res) => {
  const targetPath = req.query.redirect || "/my/";
  const ssoUrl = generateMoodleSsoUrl(req.user, targetPath);
  res.json({
    success: true,
    sso_url: ssoUrl,
    username: req.user.username,
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🏛️  IINICIA - Servidor Backend API (BFF) Blindado`);
  console.log(`🌐  Puerto: http://localhost:${PORT}`);
  console.log(`🎓  Moodle LMS: ${process.env.MOODLE_URL || "http://127.0.0.1:8080"}`);
  console.log(`🔐  Seguridad: JWT HS256 + RBAC + RateLimit + CORS`);
  console.log(`====================================================`);
});
