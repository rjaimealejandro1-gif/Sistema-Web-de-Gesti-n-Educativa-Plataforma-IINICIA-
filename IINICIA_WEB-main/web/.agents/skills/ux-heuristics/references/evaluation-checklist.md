# UX Evaluation Checklist — Quick Reference

> **TL;DR:** Checklist de evaluación UX: Critical (bloquea usuarios/viola estándares), Important (degrada experiencia), Enhancement (mejora sin bloquear). Usar post-build.

Use this checklist after building any interface. Go through each section systematically. Every Critical item must pass before delivery.

---

## CRITICAL — Must Pass (Blocks Users or Violates Standards)

### Accessibility

- [ ] **Text contrast** — All text meets 4.5:1 contrast ratio (3:1 for large text ≥18px bold or ≥24px regular)
- [ ] **Interactive element contrast** — UI components and graphical objects meet 3:1 contrast against adjacent colors
- [ ] **Color independence** — Information is never conveyed by color alone (always paired with icon, text, pattern, or shape)
- [ ] **Touch targets** — All interactive elements are at least 44×44px on mobile, 40×36px on desktop
- [ ] **Target spacing** — At least 8px spacing between adjacent touch/click targets
- [ ] **Keyboard accessible** — All interactive elements can be reached and operated via keyboard (Tab, Enter, Space, Arrow keys, Escape)
- [ ] **Focus indicators** — Visible focus state on every interactive element (minimum 2px outline with sufficient contrast)
- [ ] **No keyboard traps** — Users can Tab into and out of every component without getting stuck
- [ ] **Semantic structure** — Proper heading hierarchy (H1 → H2 → H3, no skipped levels), form labels associated with inputs

### Core Functionality

- [ ] **Primary task clear** — A new user can identify the screen's main purpose within 5 seconds
- [ ] **Primary action visible** — The main action button/CTA is visually dominant and immediately findable
- [ ] **All states designed** — Interactive elements have: default, hover, active/pressed, disabled, focus, error, and loading states
- [ ] **Error states exist** — Every form has inline error messages, every data-loading screen has an error state
- [ ] **Empty states exist** — Lists, tables, and content areas have designed empty states with guidance
- [ ] **Loading states exist** — Any operation > 300ms has a visible loading indicator (skeleton, spinner, or progress bar)
- [ ] **Destructive action protection** — Delete, send, publish, and other irreversible actions require confirmation

---

## IMPORTANT — Should Pass (Reduces Usability or Creates Confusion)

### Visual Hierarchy & Layout

- [ ] **Clear hierarchy** — Primary, secondary, and tertiary content have distinct visual weight (size, color, weight)
- [ ] **Intentional spacing** — Spacing follows a consistent grid (4px or 8px base) throughout the design
- [ ] **Proximity grouping** — Related items are closer together; unrelated items have more space between them
- [ ] **Within-group vs between-group spacing** — Space within groups is visibly less than space between groups
- [ ] **Common region grouping** — Related content shares visual containers (cards, sections, backgrounds)
- [ ] **Visual consistency** — Same element types look the same everywhere (buttons, links, cards, inputs)

### Navigation & Information Architecture

- [ ] **Navigation item count** — No more than 7 primary navigation items visible at once (Hick's Law + Miller's Law)
- [ ] **Current location indicated** — Active navigation item is visually distinct (active state)
- [ ] **Breadcrumbs** — Present in interfaces deeper than 2 levels
- [ ] **Back/escape path** — User can always navigate back or exit current flow
- [ ] **Convention adherence** — Layout follows platform conventions: logo top-left, nav at top/left, user menu top-right (Jakob's Law)

### Feedback & Communication

- [ ] **Action feedback** — Every user action produces immediate visual feedback (Visibility of System Status)
- [ ] **Response time** — Interactive responses feel instantaneous (< 400ms perceived, Doherty Threshold)
- [ ] **Error messages human** — Error text is plain language, specific, non-blaming, and suggests a fix
- [ ] **Success confirmation** — Completed actions show clear success feedback
- [ ] **Progress indication** — Multi-step flows show current step and total steps (Goal-Gradient + Zeigarnik)

### Forms & Input

- [ ] **Required fields marked** — Required fields are clearly indicated
- [ ] **Input types correct** — Email fields use email type, phone fields use tel type, dates use date pickers
- [ ] **Inline validation** — Real-time feedback as user fills fields (not only on submit)
- [ ] **Helper text** — Complex inputs have description text explaining what's expected
- [ ] **Flexible input** — Accept multiple input formats where reasonable (Postel's Law)
- [ ] **Smart defaults** — Pre-filled with sensible defaults where possible

### Typography & Readability

- [ ] **Body text size** — Minimum 14px (ideally 16px) for body text
- [ ] **Line height** — 1.4x to 1.6x font size for body text
- [ ] **Line length** — 45-75 characters per line for optimal readability
- [ ] **Font scale** — Limited to 3-5 distinct font sizes from a consistent scale
- [ ] **Font weights** — Maximum 3-4 font weights used (e.g., Regular, Medium, Semibold, Bold)
- [ ] **Text alignment** — Left-aligned for body text (not justified, not centered for long text)

### Consistency

- [ ] **Terminology consistent** — Same concept uses same word everywhere (don't mix "Delete" and "Remove" for same action)
- [ ] **Visual patterns consistent** — Same component type styled identically across screens
- [ ] **Behavior consistent** — Similar interactions work the same way everywhere
- [ ] **Color semantics** — Colors have consistent meaning (red = error/danger, green = success, yellow/orange = warning, blue = info/primary)

---

## ENHANCEMENT — Nice to Have (Polish, Delight, Advanced)

### Interaction Quality

- [ ] **Micro-animations** — State transitions use subtle animations (200-300ms duration)
- [ ] **Progressive disclosure** — Advanced options hidden behind expandable sections
- [ ] **Keyboard shortcuts** — Common actions accessible via keyboard shortcuts (with visible hints)
- [ ] **Batch operations** — Multi-item actions available where applicable
- [ ] **Positive endings** — Flows end with celebration or constructive next steps (Peak-End Rule)

### Advanced Accessibility

- [ ] **ARIA labels** — Custom interactive elements have proper ARIA attributes
- [ ] **Skip navigation** — "Skip to main content" link available for keyboard users
- [ ] **Reduced motion** — Animations respect prefers-reduced-motion preference
- [ ] **High contrast mode** — Interface remains functional in high contrast mode
- [ ] **Screen reader friendly** — Verified with screen reader (meaningful announcements, no redundancy)

### Content & Copy

- [ ] **Microcopy quality** — Button labels describe their action ("Save changes" not "Submit")
- [ ] **Positive framing** — Messages framed positively ("3 items remaining" not "7 items incomplete")
- [ ] **Scannability** — Content can be quickly scanned (clear headings, short paragraphs, bullet points)
- [ ] **Empty state guidance** — Empty states include a call to action and brief explanation

### Visual Polish

- [ ] **Icon consistency** — All icons use same style, weight, and size grid
- [ ] **Whitespace balance** — Generous, intentional whitespace that improves scannability
- [ ] **Color palette limited** — 5-8 core colors (plus tints/shades), no arbitrary colors
- [ ] **Visual rhythm** — Consistent spacing creates a visual rhythm across the page
- [ ] **Alignment precision** — All elements align to the grid with no off-by-pixel issues

### Responsive Design

- [ ] **Mobile layout** — Content reflows correctly at < 768px
- [ ] **Tablet layout** — Appropriate adaptation at 768px-1024px
- [ ] **Desktop layout** — Optimized use of space at > 1024px
- [ ] **Touch vs pointer** — Touch-specific affordances on mobile (larger targets, swipe actions)
- [ ] **Image scaling** — Images resize/crop appropriately across breakpoints

---

## Quick Evaluation Summary Template

After running through the checklist, summarize findings:

```
SCREEN: [Name]
DATE: [Date]

CRITICAL ISSUES: [count]
- [Issue 1]: [Brief description] → [Fix]
- [Issue 2]: [Brief description] → [Fix]

IMPORTANT ISSUES: [count]
- [Issue 1]: [Brief description] → [Fix]

ENHANCEMENTS: [count]
- [Enhancement 1]: [Brief description]

VERDICT: [Ready to ship / Needs critical fixes / Needs improvement]
TOP PRIORITY: [The single most important thing to fix]
```

---

---

## Simetrik Op Center — Items específicos

Estos items se evalúan en interfaces del Operation Center (anomalías, datasets, agentes IA). Complementan el checklist universal de arriba. Para evaluar Conciliación clásica, omitir esta sección.

### Incidentes y señales

- [ ] Estados de incidente visibles desde la lista (En observación, Abierto, En investigación, Confirmado, Resuelto)
- [ ] Cada incidente lleva badge de confianza (Indicativo, Probable, Confirmado) con color e ícono, no solo color
- [ ] AiChat se presenta como Sheet lateral, no como botón flotante en esquina inferior
- [ ] Baseline quality grade visible en la tarjeta de señal o incidente
- [ ] Z-score acompañado de su sigma threshold (ej. "2.1σ supera el umbral de 2.0σ")
- [ ] Cada señal de anomalía muestra la fecha de cobertura del dato evaluado
- [ ] La acción "Confirmar incidente" es CTA primaria con confirmación explícita
- [ ] Las acciones reversibles (Descartar, Posponer) están separadas visualmente de las irreversibles (Eliminar)
- [ ] Toast de undo aparece después de cualquier acción destructiva, disponible ~1 minuto
- [ ] Timeline de transiciones del incidente visible (cronología de cambios de estado)

### Hipótesis IA y recomendaciones

- [ ] Cada hipótesis del agente IA lleva badge `Indicativo`, `Probable` o `Confirmado` al inicio del bloque
- [ ] La hipótesis incluye timestamp y autor del agente ("generada por IA hace X minutos")
- [ ] Las recomendaciones IA nunca son CTA primaria — máximo secundaria
- [ ] El análisis de blast radius o impacto lateral está explícito ("afecta a N KPIs relacionados")

### Trazabilidad y auditoría

- [ ] La tarjeta de señal muestra al menos: z-score, baseline grade, número de data points, confianza
- [ ] El baseline grade es expandible para ver cuántos data points lo soportan
- [ ] El endpoint o KPI origen es navegable desde la UI ("Ver datos fuente")
- [ ] El historial de cambios es visible (quién confirmó, cuándo, con qué nota)

### Densidad y escaneo

- [ ] La lista de anomalías muestra máximo 6 columnas visibles por defecto (Estado, KPI, Confianza, Tendencia, Hace cuánto, Acciones)
- [ ] Cards como layout por defecto (no tablas comprimidas con 12+ columnas)
- [ ] Spacing 16px entre cards, 12px intra-card
- [ ] Detalles técnicos bajo expandible, no inline

### Copy y glosario

- [ ] Término **Dataset** consistente en labels, botones y mensajes (nunca "tabla de datos", "recurso", "fuente")
- [ ] Término **Señal de anomalía** (nunca "alerta", "evento", "warning")
- [ ] Término **KPI** consistente en títulos, filtros y selects
- [ ] Error messages en lenguaje natural, no técnico

### Interacción y feedback

- [ ] Confirmar incidente: actualización optimista (<50ms visual), sincronización en background
- [ ] Posponer una anomalía no la elimina, la oculta con opción "Ver pospuestas"
- [ ] Cada acción que tarda más de 300ms muestra skeleton o spinner (no UI congelada)
- [ ] Botones toggle cambian estado con micro-animación de 120ms

---

## Heuristic-Law Cross Reference

When you find a violation, this table helps you understand which principles are involved:

| Violation Found | Related Heuristic | Related UX Law |
|---|---|---|
| No loading state | H1: System Status | Doherty Threshold |
| Technical error message | H2: Real World Match, H9: Error Recovery | — |
| Can't undo action | H3: User Control | — |
| Inconsistent button styles | H4: Consistency | Jakob's Law, Similarity |
| No input validation | H5: Error Prevention | Postel's Law |
| Must remember info from previous screen | H6: Recognition vs Recall | Miller's Law |
| No keyboard shortcuts | H7: Flexibility | — |
| Screen is overcrowded | H8: Minimalist Design | Hick's Law, Occam's Razor |
| Vague error message | H9: Error Recovery | — |
| No help or tooltips | H10: Help & Documentation | — |
| Tiny buttons hard to click | — | Fitts's Law |
| Too many nav items | H8: Minimalist Design | Hick's Law, Miller's Law |
| Important CTA doesn't stand out | H8: Minimalist Design | Von Restorff Effect |
| No progress indicator | H1: System Status | Zeigarnik, Goal-Gradient |
| Unconventional layout | H4: Consistency | Jakob's Law |
| Related items spread apart | — | Proximity, Common Region |
| Items look same but function differently | H4: Consistency | Similarity |
| Bad ending to a flow | — | Peak-End Rule |
