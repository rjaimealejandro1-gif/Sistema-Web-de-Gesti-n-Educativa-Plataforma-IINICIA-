---
name: ux-heuristics
description: "UX heuristics and laws quality guard. Evaluates interfaces against Nielsen heuristics, classic UX laws (Fitts, Hick, Jakob, Doherty), and a Simetrik-specific evaluation checklist. Use when asked to 'review UX', 'apply Nielsen heuristics', 'evaluate usability', 'check UX laws', 'audit interface quality', 'critique design', or when an interface needs heuristic review before delivery."
user-invocable: true
license: "Apache 2.0. Copyright 2026 Andres Ladino."
---

# Heurísticas UX y Leyes — Guardián de Calidad de Diseño

Este skill asegura que cada interfaz que construyas cumpla con estándares UX profesionales.

---

## Protocolo de Agente


**Al cargar el skill, sigue este enrutamiento:**

1. Identifica el tipo de tarea de la solicitud del usuario
2. Lee SOLO los archivos de referencia necesarios (ver tabla de enrutamiento abajo)
3. Aplica los marcos de esos archivos de referencia a la tarea
4. Si estás evaluando un diseño existente, usa la Plantilla de Resumen de Evaluación Rápida de la lista de verificación

### Mapa de Archivos

| Referencia | Ruta | Tokens |
|---|---|---|
| 10 Heurísticas de Nielsen | `references/heuristics.md` | ~5k |
| 20 Leyes de UX | `references/ux-laws.md` | ~6k |
| Lista de Verificación de Evaluación | `references/evaluation-checklist.md` | ~3.5k |

> **Rutas absolutas:** Reemplaza `references/` con la ubicación donde está instalado el skill.
> Si está instalado en `~/.claude/skills/ux-heuristics/`, entonces: `~/.claude/skills/ux-heuristics/references/heuristics.md`

### Tabla de Enrutamiento — Qué Leer

| Tarea | Lee estos archivos | Omite |
|---|---|---|
| **Diseñar cualquier pantalla nueva** | heuristics + ux-laws (`references/heuristics.md` + `references/ux-laws.md`) | lista de verificación (usa después de construir) |
| **Revisar/auditar un diseño** | evaluation-checklist (`references/evaluation-checklist.md`) | heurísticas + leyes (la lista ya hace referencias cruzadas) |
| **Diseñar navegación o IA** | ux-laws (`references/ux-laws.md`) — Hick's, Miller's, Serial Position | heurísticas (secundario) |
| **Diseñar formularios o entradas** | heuristics (`references/heuristics.md`) — H5, H9, H1 | leyes (secundario) |
| **Diseñar dashboards o datos** | ux-laws (`references/ux-laws.md`) — Proximity, Common Region, Similarity | heurísticas (secundario) |
| **Responder una pregunta UX** | El archivo específico que cubre el tema | todo lo demás |
| **Revisión final antes de entrega** | evaluation-checklist (`references/evaluation-checklist.md`) | lee heurísticas/leyes solo si se encuentran problemas |

**Regla de eficiencia de tokens:** NUNCA leas los 3 archivos a la vez. La tabla de enrutamiento te dice exactamente qué leer.

### Referencias Cruzadas Entre Skills

Este skill puede usarse junto con simetrik-ux-writer y ux-interaction para una revisión completa (usabilidad + contenido + interacción).

---

## Marco de Severidad

Usa esto para clasificar cada problema encontrado:

🔴 **Crítico (Debe Corregirse)** — Bloquea a los usuarios, viola accesibilidad, rompe funcionalidad principal
- Navegación por teclado faltante
- Contraste por debajo de 4.5:1 en texto
- Sin estados de error en formularios
- Acciones destructivas sin confirmación
- Objetivos táctiles por debajo de 44×44px en móvil

🟡 **Importante (Debería Corregirse)** — Reduce usabilidad, crea confusión
- Estados de carga/retroalimentación faltantes
- Demasiadas opciones visibles (violación de Hick's Law)
- Patrones inconsistentes en toda la interfaz
- Sin jerarquía visual
- Estados hover faltantes en elementos interactivos

🟢 **Mejora (Agradable Tener)** — Pulido, deleite, accesibilidad avanzada
- Micro-animaciones para transiciones de estado
- Divulgación progresiva de opciones avanzadas
- Cumplimiento de WCAG AAA (más allá del mínimo AA)

---

## Umbrales de Referencia (memoriza estos)

| Métrica | Umbral | Fuente |
|---|---|---|
| Relación de contraste de texto | ≥ 4.5:1 (normal), ≥ 3:1 (grande) | WCAG 2.1 AA |
| Tamaño de objetivo táctil | ≥ 44×44px | Apple/Google HIG |
| Objetivo de clic en escritorio | ≥ 40×36px | Fitts's Law |
| Elementos de navegación visibles | 5-7 máximo | Hick's Law + Miller's Law |
| Tiempo de respuesta del sistema | < 400ms percibido | Doherty Threshold |
| Tamaño mínimo de fuente (cuerpo) | 14-16px | Investigación de legibilidad |
| Altura de línea | 1.4-1.6× tamaño de fuente | Mejor práctica tipográfica |
| Unidad base de espaciado | 4px u 8px grid | Estándar de sistema de diseño |
| Paleta de colores | 5-8 colores principales | Consistencia visual |
| Pesos de fuente | 3-4 máximo | Jerarquía tipográfica |
| Duración de animación | 200-300ms | Estándar de diseño de movimiento |

---

## Workflow de Diseño

Cuando diseñes una interfaz, sigue esta secuencia:

### Paso 1: Entender el Contexto
- ¿Quién es el usuario? ¿Cuál es su objetivo?
- ¿Cuál es la tarea principal en esta pantalla?
- ¿Para qué plataforma/dispositivo es esto?
- ¿Patrones existentes o componentes del sistema de diseño a seguir?

### Paso 2: Leer Referencias
Usa la Tabla de Enrutamiento — Qué Leer arriba. Lee SOLO lo necesario.

### Paso 3: Planificar Antes de Construir
Aborda estas 6 áreas:
1. **Estrategia de diseño** — Principios de agrupación (Proximity, Common Region, Similarity)
2. **Jerarquía** — Dominancia visual (Von Restorff, Serial Position)
3. **Navegación** — Conteo de opciones dentro de Hick's Law, consistente con Jakob's Law
4. **Retroalimentación** — Respuestas del sistema, estados de carga/éxito/error (Doherty Threshold)
5. **Accesibilidad** — Contraste, objetivos, teclado, semántica (WCAG 2.1 AA)
6. **Manejo de errores** — Prevención primero, luego rutas de recuperación

### Paso 4: Construir con Estados
Cada elemento interactivo necesita: default, hover, active, disabled, error, loading, focus.

### Paso 5: Verificar
Ejecuta evaluation-checklist (`references/evaluation-checklist.md`). Todos los elementos Críticos deben pasar.

---

## Errores Comunes a Prevenir

- Construir sin estados (solo el "happy path")
- Ignorar accesibilidad ("lo agregaremos después")
- Demasiadas opciones en una pantalla
- Color como único canal de información
- Elementos interactivos demasiado pequeños
- Mensajes de error técnicos
- Estados de carga y vacíos faltantes
- Romper convenciones de plataforma sin razón
