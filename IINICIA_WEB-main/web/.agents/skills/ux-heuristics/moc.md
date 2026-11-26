
# UX Heuristics — Mapa de contenido

Skill guardián de calidad de diseño. Asegura que cada interfaz cumpla estándares profesionales de usabilidad y accesibilidad usando las heurísticas de Nielsen, leyes de psicología UX y frameworks de evaluación.

---

## Skill

- ux-heuristics — Protocolo del agente, routing, severity framework, workflow de diseño

---

## Referencias

| Documento | Propósito | Cuándo consultarlo |
|---|---|---|
| Heurísticas de Nielsen | Las 10 heurísticas de usabilidad con principios, implementación y violaciones | Cuando diseñas pantallas nuevas o evalúas formularios/inputs |
| Leyes de UX | 20 leyes de psicología aplicada al diseño (Fitts, Hick, Miller, etc.) | Cuando diseñas navegación, dashboards o layouts de datos |
| Checklist de evaluación | Checklist rápido organizado por severidad (Crítico/Importante/Mejora) | Cuando haces auditoría final antes de entregar un diseño |

---

## Relaciones entre documentos

```
              ┌──────────────┐
              │   SKILL.md   │
              │  (protocolo) │
              └──────┬───────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
 ┌────────────┐ ┌──────────┐ ┌─────────────┐
 │ heuristics │ │ ux-laws  │ │ evaluation  │
 │ (Nielsen)  │ │ (psico.) │ │  checklist  │
 └─────┬──────┘ └────┬─────┘ └──────┬──────┘
       │              │              │
       └──────┬───────┘              │
              │                      │
              └──────────────────────┘
              evaluation-checklist cruza
              referencias a ambos archivos
```

---

## Relaciones con otros skills

| Skill | Relación | Cuándo integrar |
|---|---|---|
| ux-interaction | Valida interacciones contra heurísticas de usabilidad | Cuando el diseño de interacciones necesita auditoría de accesibilidad o usabilidad |
| simetrik-ux-writer | Revisión combinada: usabilidad + calidad de contenido | Cuando haces auditoría completa de una pantalla (diseño + texto) |

---

## Tags del vault

| Tag | Significado |
|---|---|
| `#heuristica` | Heurísticas de Nielsen |
| `#ux-law` | Leyes de psicología UX |
| `#evaluacion` | Frameworks y checklists de evaluación |
| `#accesibilidad` | Estándares de accesibilidad (WCAG) |

---

## Navegación rápida

- **Necesito diseñar una pantalla nueva** → heuristics + ux-laws
- **Necesito auditar un diseño existente** → evaluation-checklist
- **Necesito validar accesibilidad** → evaluation-checklist sección Crítico
- **Necesito entender un principio de psicología** → ux-laws
