# ux-heuristics

> UX heuristics and laws quality guard. Evaluates interfaces against Nielsen heuristics, classic UX laws, and a Simetrik-specific evaluation checklist.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Claude Code Skill](https://img.shields.io/badge/Claude%20Code-Skill-orange)](https://claude.ai/code)

## What it does

`ux-heuristics` is a quality guard that evaluates any interface against:

- **Nielsen's 10 heuristics**
- **Classic UX laws**: Fitts, Hick, Jakob, Doherty, Miller, von Restorff, etc.
- **A Simetrik-specific evaluation checklist** that combines heuristics, laws, and product-specific principles

Use it before delivering an interface to validate UX quality.

## Installation

```bash
npx skills add andresladino-design/ux-heuristics
```

See [INSTALL.md](INSTALL.md) for other methods.

## Usage

The skill activates when you ask Claude Code to:

- "Revisa la UX de esta pantalla"
- "Aplica heurísticas de Nielsen"
- "Evalúa la usabilidad de este flujo"
- "Audita la calidad UX antes de entregar"
- "Crítica este diseño con leyes UX"

## Architecture

```
ux-heuristics/
├── SKILL.md
├── moc.md
└── references/
    ├── heuristics.md             # Nielsen heuristics in depth
    ├── ux-laws.md                # UX laws catalog
    └── evaluation-checklist.md   # Simetrik-specific quality checklist
```

## Companion skills

- [`simetrik-ui`](https://github.com/andresladino-design/simetrik-ui) — its `critique` subcommand delegates here for deep heuristic review

## Author

Andres Ladino — UX Designer at Simetrik.

## License

Apache 2.0. See [LICENSE](LICENSE).
