import test from "node:test";
import assert from "node:assert/strict";
import {
  listarCursos,
  loginMoodle,
  obtenerResumenAcademicoUsuario,
} from "../moodleService.js";

test("listarCursos: retorna catálogo estructurado con id, shortname y fullname", async () => {
  const cursos = await listarCursos();
  assert.ok(Array.isArray(cursos));
  assert.ok(cursos.length >= 1);
  for (const c of cursos) {
    assert.ok(c.id !== undefined);
    assert.equal(typeof c.shortname, "string");
    assert.equal(typeof c.fullname, "string");
  }
});

test("loginMoodle: asigna roles correctos con contraseña válida y rechaza contraseñas incorrectas", async () => {
  const adminRes = await loginMoodle("admin", "AdminPassword123!");
  assert.equal(adminRes.success, true);
  assert.equal(adminRes.user.role, "administrador");

  const studentRes = await loginMoodle("carlos.prueba", "Alumno123!");
  assert.equal(studentRes.success, true);
  assert.equal(studentRes.user.role, "estudiante");

  const teacherRes = await loginMoodle("profesor", "Docente123!");
  assert.equal(teacherRes.success, true);
  assert.equal(teacherRes.user.role, "profesor");

  // Contraseña incorrecta debe ser rechazada (sin bypass)
  await assert.rejects(() => loginMoodle("admin", "ClaveIncorrecta"), /Credenciales incorrectas/);
  await assert.rejects(() => loginMoodle("usuario.desconocido", "123456"), /Credenciales incorrectas/);
  await assert.rejects(() => loginMoodle("admin", ""), /obligatorios/);
});

test("obtenerResumenAcademicoUsuario: retorna promedio, calificaciones y tareas en modo solo lectura", async () => {
  const resumen = await obtenerResumenAcademicoUsuario(3);
  assert.equal(typeof resumen.promedio_general, "number");
  assert.ok(resumen.promedio_general >= 0 && resumen.promedio_general <= 100);
  assert.ok(Array.isArray(resumen.calificaciones));
  assert.ok(Array.isArray(resumen.tareas));
  assert.ok(resumen.readonly_notice.includes("Moodle"));
});
