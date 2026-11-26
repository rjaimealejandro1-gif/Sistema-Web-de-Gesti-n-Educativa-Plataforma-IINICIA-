# Heurísticas específicas de Simetrik

> **TL;DR:** 12 heurísticas (HSIM-1 a HSIM-12) que complementan a Nielsen, enfocadas en el Op Center: AiChat como Sheet, trazabilidad de auditoría, estados de incidente progresivos, confianza explícita en IA, acciones reversibles, densidad organizada, glosario, microinteracciones, modalidad, feedback inmediato, progresión de información, color semántico.

Heurísticas que evalúan patrones específicos del Op Center moderno (anomalías, agentes IA, datasets) y que **no están cubiertas por Nielsen ni por las leyes UX universales**. Úsalas como complemento, no como reemplazo. Para evaluar una pantalla Simetrik, aplicar primero las 10 de Nielsen, luego las HSIM correspondientes.

> **Contexto:** Se consulta en evaluaciones del Op Center. Para evaluación universal, ver `heuristics.md` (Nielsen) y `ux-laws.md`. Para checklist verificable, ver `evaluation-checklist.md`.

---

## HSIM-1: AiChat como Sheet lateral, nunca flotante

**Principio:** La conversación con agentes IA vive como una hoja deslizable (Sheet) en la UI. Nunca como burbuja flotante en la esquina inferior; nunca auto-abre.

**Por qué importa en Simetrik:** El operador necesita mantener el contexto visual del tablero o incidente mientras consulta hipótesis o análisis del agente. Un chat flotante bloquea la CTA principal, rompe el flujo de decisión y compite por atención visual con la tarea que el usuario está haciendo.

**Implementación correcta:** Sheet lateral (derecha o izquierda), 35-45% de ancho en desktop, con scroll independiente, cerrable con ESC o botón X, accesible desde el SidebarFooter como botón persistente. Abre con click explícito del usuario o por URL param.

**Violación común:** Botón flotante posición fija esquina inferior con icono de chat. Auto-abre en primera interacción. Bloquea CTAs críticas.

**Cómo evaluar:** Abrí la UI con el chat IA visible. ¿Podés interactuar con el CTA principal sin cerrar el chat? Si sí, OK.

---

## HSIM-2: Trazabilidad de auditoría visible

**Principio:** Toda señal, score y decisión es verificable. Los números deben permitir trazar hacia atrás: de dónde sale este z-score, qué baseline se usó, cuántos puntos de datos lo soportan, si el baseline cambió.

**Por qué importa en Simetrik:** Los usuarios son contadores y operadores que necesitan auditoría. Si un incidente se confirmó, el revisor debe poder ver baseline quality, cantidad de data points, confianza, trayectoria. Los reguladores exigen trazabilidad en decisiones financieras.

**Implementación correcta:** Cada tarjeta de señal o incidente muestra al menos: valor del z-score, grado del baseline (HIGH/MEDIUM/LOW/WARMING_UP), número de puntos de datos, nivel de confianza. Hover o expandible revela coverage date, tipo de breach, endpoint origen.

**Violación común:** Score aislado tipo "z: 2.1" sin contexto. Badge "baseline HIGH" sin forma de ver cuántos data points lo soportan. Sin link al KPI origen para verificar.

**Cómo evaluar:** Hacé click en cualquier anomalía. ¿Ves al menos 5 campos relacionados (z-score, baseline grade, data points, confianza, coverage date)? Si falta uno crítico, falla.

---

## HSIM-3: Estados de incidente progresivos y reversibles

**Principio:** Los incidentes avanzan `En observación → Abierto → En investigación → Confirmado → Resuelto`, pero cada transición es reversible. Los downgrades (`Reabrir`, `Desconfirmar`) son CTA secundarias, no escondidas.

**Por qué importa en Simetrik:** El operador entiende "En observación" como vigilancia pasiva (aún no es problema). El diagrama de estado en la UI enseña la semántica. Los downgrades evitan que un usuario quede atrapado en un estado erróneo sin forma clara de salir.

**Implementación correcta:** Chips progresivos con el estado actual destacado y los previos visibles. Botones secundarios como "Reabrir" o "Desconfirmar" disponibles desde un menú de acciones (no escondidos en pantallas distintas).

**Violación común:** Radio buttons sin orden visual que sugieren que todos los estados son equivalentes. "Eliminar" en lugar de "Desconfirmar". Sin posibilidad de deshacer un cambio de estado.

**Cómo evaluar:** En un incidente con estado Confirmado, ¿hay forma de desconfirmar? ¿Existe un timeline visual con las transiciones previas? Si sí, OK.

---

## HSIM-4: Confianza explícita en outputs de IA

**Principio:** Toda sugerencia, hipótesis o recomendación de IA marca explícitamente su confianza: `Indicativo`, `Probable` o `Confirmado`. La IA nunca presenta sin etiqueta. La etiqueta de confianza es visible antes del contenido, no después.

**Por qué importa en Simetrik:** El agente IA genera hipótesis; el humano valida. Un operador podría confundir "el agente sugiere X" con "X ya está confirmado en backend". Los badges visuales de confianza previenen automatización accidental y mantienen la responsabilidad humana.

**Implementación correcta:** Cada bloque de hipótesis o recomendación incluye un badge con el nivel de confianza al inicio. Footnote con timestamp ("generada por IA hace 12 min") y autor del agente.

**Violación común:** Recomendación del agente sin badge de confianza. Texto "el agente sugiere" en plain text fácil de pasar por alto. Sin marca de cuándo se generó.

**Cómo evaluar:** Abrí un incidente con hipótesis IA. ¿Ves un badge de confianza (Indicativo/Probable/Confirmado) antes del contenido? ¿Hay footnote de generación? Si sí, OK.

---

## HSIM-5: Acciones destructivas separadas de las reversibles

**Principio:** Acciones reversibles (`Descartar`, `Posponer`) están separadas visualmente de las irreversibles (`Eliminar`, `Archivar permanentemente`). Las irreversibles requieren confirmación doble + ventana de undo.

**Por qué importa en Simetrik:** "Descartar incidente" no es lo mismo que "Eliminar incidente". El primero lo marca como falso positivo (recuperable, queda en histórico); el segundo borra la auditoría. Los operadores trabajan rápido — las acciones tienen que auto-protegerse.

**Implementación correcta:** Botones destructivos usan el token de color de severidad/destructivo. Diálogo de confirmación con texto explícito de irreversibilidad. Después de la acción, toast con "Deshacer" disponible por ~1 minuto.

**Violación común:** "Descartar" y "Eliminar" con igual peso visual. Sin diálogo de confirmación en acciones irreversibles. Sin undo toast.

**Cómo evaluar:** Buscá un botón "Eliminar". ¿Usa token de color destructivo? ¿Abre diálogo de confirmación? ¿Aparece un undo toast tras confirmar? Si todo sí, OK.

---

## HSIM-6: Densidad organizada, nunca densa

**Principio:** La información se agrupa por Proximidad, Región Común y Similitud. No es un Excel comprimido: es Notion o Linear. Espaciado generoso, secciones plegables, no demasiadas columnas a la vez.

**Por qué importa en Simetrik:** Los paneles de control de anomalías pueden tener 50+ señales. Tablas densas hacen que el operador pierda las señales críticas. Tablas con organización son escaneables en 5 segundos.

**Implementación correcta:** Cards como layout por defecto (no tablas comprimidas). Columnas críticas primero: Estado, KPI, Confianza, Tendencia. Detalles secundarios bajo un expandible. Spacing 16px entre cards, 12px intra-card.

**Violación común:** Tabla de 12 columnas con fuente reducida, sin espaciado, todo visible al mismo nivel, nada destacado.

**Cómo evaluar:** ¿Ves grupos de 3-5 cards con ~5 campos principales cada una? O ¿una tabla comprimida con 10+ columnas? Cards = OK.

---

## HSIM-7: Glosario obligatorio en copy

**Principio:** La terminología de Simetrik aparece siempre en su forma oficial. Nunca "tabla de datos" — siempre **Dataset**. Nunca "alerta" — **Señal de anomalía**. Nunca "métrica" — **KPI**.

**Por qué importa en Simetrik:** Los operadores aprenden la semántica del sistema a través de la UI. La inconsistencia (`Dataset` en un lado, `tabla` en otro) crea confusión sobre qué es qué. El glosario es ley.

**Implementación correcta:** Cada label, placeholder, botón y mensaje de error valida contra el glosario (`ux-writer/references/glosario.md`). Los términos del Op Center se usan tal cual: Dataset, Señal de anomalía, Incidente, KPI, Hallazgo, Hipótesis, Agente IA.

**Violación común:** Label dice "Tabla de datos" en un lado y "Dataset" en otro. Error message dice "Anomalía no encontrada" pero el placeholder dice "Buscar señal". Tooltip dice "métrica" cuando el resto de la UI dice "KPI".

**Cómo evaluar:** Buscá "Dataset" en la UI. ¿Es consistente en labels, botones, mensajes y tooltips? Si ves variantes ("tabla", "recurso", "fuente de datos"), falla.

---

## HSIM-8: Microinteracciones pedagógicas

**Principio:** Las animaciones (durations canon 120ms / 200ms / 320ms ease-out) enseñan cambios de estado. No son decorativas — marcan transiciones críticas: expansión, confirmación, carga.

**Por qué importa en Simetrik:** Un operador ve `Abierto → Confirmado` en 0ms y no sabe si fue rápido o si la UI se congeló. Una microanimación de 120ms enseña: "esto cambió, con intención, hizo caso al click".

**Implementación correcta:** Apertura/cierre de paneles: 120ms ease-out. Confirmación de botón: scale 0.95 → 1.0 en ~80ms. Spinner de anomalía: rotación continua suave. Tooltips: fade-in de 200ms.

**Violación común:** Sin animación (cambio instantáneo que no enseña). Animaciones de 1000ms+ que ralentizan al operador.

**Cómo evaluar:** Click "Confirmar incidente". ¿Ves una transición suave entre 120-320ms? O ¿cambio instantáneo o lento >500ms? Suave en rango = OK.

---

## HSIM-9: Patrones modales claros vs ambiguos

**Principio:** Los diálogos modales son para decisiones críticas (acciones destructivas, confirmaciones bloqueantes). Para filtros, búsqueda, navegación lateral o panel de detalle → Sheets. Nunca mezclar.

**Por qué importa en Simetrik:** Operadores bajo presión pueden confundir un Sheet (lateral, dismissible) con un Modal (bloqueante). La semántica visual distingue: Modal = "debes responder antes de continuar"; Sheet = "podés ignorar y seguir trabajando".

**Implementación correcta:** Acciones destructivas (Eliminar, Resetear baseline) → Modal con fondo oscuro no-dismissible al click fuera. Filtros, búsqueda, opciones, detalle de incidente → Sheet sin fondo bloqueante.

**Violación común:** Filtros abiertos en Modal (innecesariamente bloqueante). Confirmación destructiva en Sheet (fácil de cerrar accidentalmente).

**Cómo evaluar:** ¿Hay un diálogo de confirmación antes de una acción peligrosa? ¿Es Modal con fondo oscuro? Si sí, OK.

---

## HSIM-10: Feedback inmediato en acciones asincrónicas

**Principio:** Cuando el operador confirma un incidente o descarta una señal, la UI no espera al backend. Actualiza optimistamente (estado local) en menos de 50ms; luego sincroniza. Si falla, revierte y avisa.

**Por qué importa en Simetrik:** Los operadores procesan decenas de anomalías por día. Esperar 500ms por confirmación = frustración acumulada × cada acción. Los optimistic updates hacen que la UI se sienta instantánea.

**Implementación correcta:** Click "Confirmar" → la UI muestra el nuevo estado inmediato → request al backend en background → si 200, commit local; si error, revert + toast con el error.

**Violación común:** Click → botón se deshabilita → se espera la respuesta del servidor → recién entonces la UI cambia. Todo síncrono.

**Cómo evaluar:** Click "Confirmar incidente". ¿El estado cambia inmediatamente en la UI o esperás respuesta del servidor? Inmediato = OK.

---

## HSIM-11: Progresión de información, no ocultación

**Principio:** La UI progresa de "¿hay un problema?" a "¿cuál es?" a "¿por qué?". Entrada: lista de señales con lo mínimo. Profundización: click → vista de incidente con contexto. Aún más: análisis profundo con evidencia.

**Por qué importa en Simetrik:** Un operador en una vista de lista no necesita ver "baseline quality CV: 0.057" inline. Eso pertenece al detalle. La progresión educa al usuario en lugar de abrumarlo.

**Implementación correcta:** Nivel 1 (lista): Estado, KPI, score de confianza, tendencia. Nivel 2 (detalle de incidente): + baseline quality, número de data points, trayectoria. Nivel 3 (análisis profundo): + hipótesis del agente, endpoints, timeline histórico.

**Violación común:** Nivel 1 muestra todo: 15 columnas con detalles técnicos, endpoint URLs, baseline detalles. Abruma y empuja al operador a no usar la herramienta.

**Cómo evaluar:** En la lista de anomalías, ¿ves entre 4 y 6 columnas principales? O ¿15+ columnas con todo? Pocas y priorizadas = OK.

---

## HSIM-12: Color con semántica consistente

**Principio:** El color tiene significado. Rojo = peligro / destructivo / crítico. Amarillo = advertencia. Verde = éxito. Azul = informativo / en progreso. Nunca usar color como único indicador.

**Por qué importa en Simetrik:** Un operador podría ser daltónico. Un incidente "Abierto" en rojo sugiere peligro; en gris sugiere histórico inactivo; en amarillo sugiere advertencia. La consistencia entre vistas evita confusión.

**Implementación correcta:** Badges de estado: gris para En observación, amarillo para Abierto, naranja para En investigación, rojo para Confirmado crítico, verde para Resuelto. Siempre acompañado de un ícono y texto. El color nunca es el único portador de información.

**Violación común:** Rojo para "En observación" (estado pasivo). Verde para "Abierto" (incoherente). Solo color sin ícono ni texto.

**Cómo evaluar:** ¿Hay un incidente en estado Abierto? ¿Es amarillo o naranja, con ícono de alerta y texto del estado? Si sí, OK.

---

## Cómo aplicar estas heurísticas

1. **Primero Nielsen** (en `heuristics.md`): es la base universal.
2. **Después leyes UX** (en `ux-laws.md`): Fitts, Hick, Miller, etc.
3. **Después HSIM** (este archivo): el filtro Simetrik específico.
4. **Por último el checklist** (en `evaluation-checklist.md`): items verificables item por item.

Si el output de evaluación no cita ninguna HSIM cuando la pantalla es del Op Center, la evaluación está incompleta. Las HSIM existen porque Nielsen no cubre conversación con agentes, trazabilidad de auditoría fintech ni estados de incidentes — esos son patrones nuestros.
