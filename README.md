# IINICIA – Plataforma Digital Universitaria (Web + Moodle + Mobile Wrapper)

> **Documentación Técnica y Guía de Despliegue v1.0 (Noviembre 2026)**  
> Plataforma LMS institucional desarrollada en **React / Next.js 14**, con **Backend en Node.js (Express)** conectada directamente al núcleo académico de **Moodle 4.5 (Docker)** e integración móvil en **Android (Kotlin)**.

---

## 📑 Tabla de Contenidos

1. [Resumen de Arquitectura y Componentes](#1-resumen-de-arquitectura-y-componentes)
2. [Credenciales y Datos del Entorno Local](#2-credenciales-y-datos-del-entorno-local)
3. [🐳 ¿Cómo Levantar Moodle con Docker?](#3-cómo-levantar-moodle-con-docker)
4. [Paso a Paso para Ejecutar el Proyecto Completo](#4-paso-a-paso-para-ejecutar-el-proyecto-completo)
5. [Funcionamiento Técnico del Sistema](#5-funcionamiento-técnico-del-sistema)
6. [Flujos de Usuario y Roles (RBAC)](#6-flujos-de-usuario-y-roles-rbac)
7. [Seguridad y Protección de Sesión](#7-seguridad-y-protección-de-sesión)
8. [Estructura del Repositorio](#8-estructura-del-repositorio)

---

## 1. Resumen de Arquitectura y Componentes

El ecosistema digital de IINICIA está dividido en 4 módulos interconectados:

```text
                                [ Navegador Web / Cliente ]
                                            │
                                            ▼
                    ┌──────────────────────────────────────────────┐
                    │ Portal Web Principal (Next.js 14 App Router) │
                    │ Ubicación: /Front_curso/web (Puerto 3000)   │
                    └──────────────────────┬───────────────────────┘
                                           │ API REST (JSON)
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │  Backend Intermediario (Node.js + Express)   │
                    │  Ubicación: /backend       (Puerto 3001)     │
                    └──────────────────────┬───────────────────────┘
                                           │ Moodle WebServices REST API
                                           ▼
                    ┌──────────────────────────────────────────────┐
                    │     Servidor Moodle 4.5 LMS (Docker)        │
                    │  URL: http://localhost:8080                  │
                    └──────────────────────┬───────────────────────┘
                                           │ Container Link
                    ┌──────────────────────┴───────────────────────┐
                    │    Base de Datos PostgreSQL (Docker)         │
                    │  Puerto: 5432 | DB: moodle                   │
                    └──────────────────────────────────────────────┘
```

* **Frontend Web (`/Front_curso/web`)**: Portal institucional y campus digital desarrollado con Next.js 14, React, TypeScript y Tailwind CSS en colores blancos corporativos.
* **Backend Intermediario (`/backend`)**: API REST desarrollada en Node.js (Express) que orquesta las llamadas seguras a los servicios web de Moodle sin exponer tokens administrativos en el navegador.
* **Núcleo Académico Moodle 4.5 (`Docker`)**: Contenedor en `http://localhost:8080` que administra cursos, matriculaciones, tareas, evaluaciones y usuarios.
* **Aplicación Móvil Android (`/app`)**: Contenedor nativo en Kotlin con WebView optimizado.

---

## 2. Credenciales y Datos del Entorno Local

Para el desarrollo y pruebas locales, el sistema cuenta con los siguientes datos ya configurados:

### 🎓 Servidor Moodle 4.5 (Docker):
* **URL Moodle Web:** `http://localhost:8080`
* **Usuario Administrador:** `admin`
* **Contraseña Administrador:** `AdminPassword123!`
* **Token REST de Servicios Web:** `4c110be754c5f1f35dec49af89c363eb`

### 📚 Curso de Prueba de Moodle (Fuente Única de Verdad):
* **ID de Moodle:** `2`
* **Nombre Completo:** `Desarrollo Web Full Stack`
* **Shortname / Código:** `WEB-101`

### 👤 Alumno de Prueba de Moodle:
* **Usuario / Matrícula:** `carlos.prueba` *(o correo `carlos@test.com`)*
* **Contraseña:** `Alumno123!`
* **ID de Usuario en Moodle:** `3`

### 🗄️ Base de Datos PostgreSQL (Contenedor Docker):
* **Host / Puerto:** `localhost:5432`
* **Base de datos:** `moodle`
* **Usuario DB:** `moodleuser`
* **Contraseña DB:** `moodlepassword123`

---

## 3. 🐳 ¿Cómo Levantar Moodle con Docker?

En el repositorio se incluye el archivo de orquestación `docker-compose.yml` preconfigurado en la raíz del proyecto para que cualquier desarrollador de tu equipo pueda levantar Moodle y PostgreSQL con un solo comando.

### Instrucciones para levantar los contenedores:

1. **Abre Docker Desktop** en tu computadora y asegúrate de que el motor de Docker esté activo.
2. Abre una consola de comandos o PowerShell en la raíz del proyecto.
3. Ejecuta el comando de Docker Compose:
   ```powershell
   docker compose up -d
   ```
   *(Si usas una versión anterior de Docker, puedes usar `docker-compose up -d`)*

### ¿Qué hace automáticamente Docker al ejecutar este comando?
- Descarga e inicializa el contenedor de la **Base de Datos PostgreSQL 15** en el puerto `5432`.
- Construye la imagen de **Moodle 4.5 LTS con PHP 8.2** e instala las extensiones requeridas (`gd`, `zip`, `intl`, `pgsql`, `sodium`, `opcache`).
- Asigna los volúmenes persistentes (`moodle_data`, `moodle_html`, `postgres_data`) para que los usuarios y cursos creados no se borren.
- Mapea el servidor de Moodle en el puerto `8080` de tu equipo (`http://localhost:8080`).

### Comandos útiles de Docker para tu equipo:
* **Ver estado de los contenedores:**
  ```powershell
  docker compose ps
  ```
* **Ver logs de ejecución de Moodle:**
  ```powershell
  docker compose logs -f moodle
  ```
* **Detener los contenedores:**
  ```powershell
  docker compose down
  ```

---

## 4. Paso a Paso para Ejecutar el Proyecto Completo

Una vez que Docker está activo (`http://localhost:8080`), sigue estos pasos para levantar el backend y la web:

### PASO 1: Iniciar el Backend Intermediario en Node.js (Puerto 3001)

Abre una terminal en la raíz del proyecto y ejecuta:
```powershell
# 1. Navegar a la carpeta del backend
cd backend

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Arrancar el servidor backend
npm start
```
Debe mostrar en la consola:
```text
🚀 Backend intermediario Moodle en http://localhost:3001
```

---

### PASO 2: Iniciar el Portal Web Next.js (Puerto 3000)

Abre una **segunda terminal** (sin cerrar la terminal del backend) y ejecuta:
```powershell
# 1. Navegar a la carpeta de la aplicación web
cd web

# 2. Arrancar el portal web en modo desarrollo
npm.cmd run dev
```
Accede en tu navegador a: **[http://localhost:3000](http://localhost:3000)**

---

### PASO 3: (Opcional) Ejecutar la Aplicación Móvil Android

1. Abre Android Studio.
2. Abre la carpeta del proyecto `Front_curso`.
3. Selecciona la configuración de ejecución `app` y ejecuta en un Emulador de Android.
   *(La app móvil está preconfigurada para cargar `http://10.0.2.2:3000`, que apunta automáticamente al portal web de tu computadora).*

---

## 5. Funcionamiento Técnico del Sistema

### 📌 A. Moodle como Fuente Única de Verdad (Single Source of Truth)
* Todos los cursos visibles en la web (`/`, `/cursos`, `/moodle`, `/dashboard/estudiante`, `/dashboard/admin`) son consultados dinámicamente desde Moodle vía `http://localhost:3001/api/cursos` (`core_course_get_courses`).
* **No existen cursos duros o simulados sobrantes**: Si en Moodle existe únicamente el curso ID 2 (*Desarrollo Web Full Stack*), la web mostrará exclusivamente ese curso. Al crear nuevos cursos en Moodle, estos aparecerán de inmediato en la web.

### 📌 B. Registro de Usuarios e Idempotencia
* Al registrarse un usuario en la página web (`/auth/register`), el frontend invoca `POST /api/usuarios`.
* El backend ejecuta `crearOObtenerUsuarioMoodle(...)` que consulta `core_user_get_users` en Moodle. Si el usuario ya existe (por username o email), lo vincula sin crear registros duplicados.

### 📌 C. Aprobación y Detección Dinámica de Rol
1. Al registrarse un usuario nuevo, inicia en la web con el estatus **"Esperando Aprobación de Admisión"** (`role: 'aspirante'`).
2. Cuando el Administrador en Moodle le asigna el rol de Estudiante o lo matricula en un curso (ej. curso ID 2), Moodle registra la inscripción (`core_enrol_get_users_courses`).
3. Al iniciar sesión o recargar la página, la función `obtenerUsuarioPorNombre` del backend detecta automáticamente la matriculación en Moodle y actualiza el rol a **`estudiante`**, redirigiéndolo a su panel académico con sus materias habilitadas.

### 📌 D. Single Sign-On (SSO) al Aula Virtual
* Al presionar **Entrar a Clase / Aula Virtual**, el sistema realiza la transferencia segura de sesión abriendo la URL del curso en Moodle (`http://localhost:8080/course/view.php?id=2`).

### 📌 E. Ocultamiento Transparente de Datos Técnicos
* Todos los detalles de infraestructura (direcciones IP, puertos, tokens, endpoints REST) están ocultos para los alumnos.
* Las herramientas de diagnóstico y botones de creación de cursos se muestran **únicamente** cuando el usuario autenticado tiene el rol de **`administrador`**.

---

## 6. Flujos de Usuario y Roles (RBAC)

| Rol | Flujo y Capacidades en la Web |
|---|---|
| **Aspirante** | Se registra en la web y ve su estatus de *"Esperando Aprobación de Admisión"*. En espera de asignación de rol en Moodle. |
| **Estudiante** | Accede con su usuario (ej: `carlos.prueba` / `Alumno123!`), ve sus materias inscritas en Moodle y entra al aula virtual mediante SSO. |
| **Profesor** | Consulta los grupos y actividades asignadas en Moodle. |
| **Coordinador** | Aprueba dictámenes de ingreso y matricula a los alumnos en los cursos de Moodle. |
| **Administrador** | Accede con `admin` / `AdminPassword123!`. Ve diagnósticos de conexión, logs del backend y formulario para crear nuevos cursos en Moodle. |

---

## 7. Seguridad y Protección de Sesión

* **Cierre de Sesión Limpio (`Logout`)**: Al pulsar *Cerrar Sesión*, la aplicación elimina el estado en React, borra completamente las claves en `localStorage` y `sessionStorage` y ejecuta un redireccionamiento forzado a `/auth/login`.
* **Protección del Botón "Atrás" (Regresar)**: Se implementaron escuchadores del evento de navegador `pageshow` y guardianes de ruta. Si un usuario que ya cerró sesión intenta presionar el botón *Atrás* en su navegador para reingresar a un panel `/dashboard`, la web intercepta la navegación y lo expulsa inmediatamente de vuelta a la pantalla de login.

---

## 8. Estructura del Repositorio Limpia y Modular

```text
Front_curso/
├── web/                      --> Portal Web Principal (Next.js 14 + Tailwind CSS + TypeScript)
│   ├── src/
│   │   ├── app/              --> Rutas (Inicio, Universidad, Cursos, Admisiones, Noticias, Dashboards)
│   │   ├── components/       --> Navbar institucional, Footer, Video del Logo, MoodleLauncherModal
│   │   ├── lib/              --> api.ts, auth-context.tsx, moodle.ts
│   │   └── types/            --> Interfaces TypeScript
│   ├── public/               --> Video oficial del logo, logos e iconografía institucional
│   ├── package.json          --> Dependencias Next.js
│   └── .env.local            --> Variables de entorno (API puerto 3001, Moodle puerto 8080)
│
├── backend/                  --> API Intermediaria en Node.js (Express)
│   ├── server.js             --> Servidor Express en puerto 3001
│   ├── moodleService.js      --> Cliente REST de servicios web Moodle
│   ├── package.json          --> Dependencias (express, cors, dotenv)
│   └── .env                  --> Token Moodle (4c110be754c5f1f35dec49af89c363eb)
│
├── android/                  --> Aplicación Móvil Android (Kotlin / Jetpack Compose)
│   ├── app/                  --> Módulo móvil (MainActivity.kt, recursos y layouts)
│   ├── build.gradle.kts      --> Configuración de compilación móvil
│   └── settings.gradle.kts   --> Estructura del proyecto Android
│
├── infra/                    --> Configuración Docker (PostgreSQL 15 + Moodle 4.5)
└── README.md                 --> Documentación técnica y guía de ejecución
```

---

¡El proyecto está listo para ser compartido y ejecutado por todo el equipo de desarrollo! 🚀
