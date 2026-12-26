# The Brand Crew — Marca y tokens de diseño

Única fuente de verdad de identidad visual. Los valores viven en `src/styles/tokens.css`; este archivo los documenta para consumo humano y para apps generativas (LoveArt, Recraft, Higgsfield).

## Paleta marina AB (Mar del Plata)

Tema claro fijo (`color-scheme: only light`). No hay tema oscuro activado por preferencia del sistema.

| Token | Valor OKLCH | Uso |
|---|---|---|
| `--oklch-bg-light` | `oklch(0.965 0.006 210)` | Fondo principal (gris perla, no blanco puro) |
| `--oklch-bg-card` | `oklch(0.94 0.008 210)` | Cards (perla más profunda) |
| `--oklch-charcoal` | `oklch(0.22 0.02 240)` | Tinta abisal: headings, texto principal |
| `--oklch-charcoal-hover` | `oklch(0.16 0.025 240)` | Hover de tinta abisal |
| `--oklch-slate` | `oklch(0.43 0.02 235)` | Slate marino: body text |
| `--oklch-slate-dark` | `oklch(0.33 0.022 240)` | Secundario (11:1) |
| `--oklch-border` | `oklch(0.87 0.02 205)` | Bordes |
| `--oklch-crimson` | `oklch(0.42 0.08 200)` | Verde abisal: estructura, bordes, links, iconos, montos |
| `--oklch-crimson-hover` | `oklch(0.36 0.075 200)` | Hover de verde abisal |
| `--oklch-espuma` | `oklch(0.995 0.004 200)` | Plates de CTA y superficies claras |
| `--terracota` | `oklch(0.48 0.18 28)` | Coral profundo (atardecer): superficias sólidas con texto blanco |
| `--terracota-hover` | `oklch(0.42 0.19 28)` | Hover de terracota |
| `--oklch-lavender` | `oklch(0.68 0.09 285)` | Acento premium suave |
| `--oklch-lavender-hover` | `oklch(0.62 0.11 285)` | Hover de lavanda |

## Tipografía

- `--font-display`: Onest (headings, énfasis)
- `--font-body`: Onest (texto de cuerpo)
- `--font-mono`: JetBrains Mono (código, contadores)

## Espaciado

- `--space-sm`: `0.5rem`
- `--space-md`: `1rem`
- `--space-lg`: `1.5rem`
- `--space-xl`: `2.5rem`

## Bordes y esquinas

- `--radius-sm`: `8px`
- `--radius-md`: `12px`
- `--radius-lg`: `16px`
- `--radius-full`: `100px`
- `--radius-round`: `50%`
- `--corner-shape`: `superellipse(2)` (squircle, progressive enhancement)

## Capas (z-index)

- `--z-banner`: `100` (cookie banner)
- `--z-floating`: `900` (WhatsApp, scroll-to-top)
- `--z-nav`: `1000`
- `--z-menu`: `1001` (menú móvil)
- `--z-skip`: `1200` (skip link)

## Reglas para apps generativas

Cualquier activo generado en LoveArt, Recraft o Higgsfield entra al repo con su token asociado arriba. El único registro de "cómo se ve The Brand Crew" vive en este archivo y en `src/styles/tokens.css`, nunca dentro de una sesión de una app generativa.
