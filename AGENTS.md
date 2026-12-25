# AGENTS.md — The Brand Crew

Sitio estático de Astro 5 para thebrandcrew.lat (diseño y desarrollo web para negocios de Argentina). El sitio es solo en español (`/`); no hay rutas ni diccionario en inglés. Los pushes a `master` se despliegan en Vercel automáticamente.

## Comandos

- Instalar: `pnpm install`
- Servidor de desarrollo: `pnpm dev` (http://localhost:4321)
- Build: `pnpm build`
- Tipos y diagnósticos: `pnpm check`
- Tests unitarios: `pnpm test:unit` (Vitest)
- Tests unitarios en watch: `pnpm test:watch`
- Tests E2E: `pnpm test` (Playwright); `pnpm test:headed` abre el navegador

## Reglas estrictas (RECHAZAR si)

- Se escribe texto visible para el usuario directamente en un componente en lugar de usar el diccionario de `src/i18n/ui.ts` (`dictionaries.es` vía `useTranslations`). El sitio es solo en español: `Lang` solo admite `'es'` y `routing.ts` devuelve siempre rutas ES.
- Se deja una traducción vacía que no está en `INTENTIONAL_BLANK_KEYS` de `src/i18n/ui.test.ts`, o una clave de la allowlist deja de existir o de estar vacía.
- Se usan colores crudos (`#hex`, `rgb()`, `hsl()`) en CSS de componentes en lugar de tokens de `src/styles/tokens.css` (OKLCH, 3 capas: primitivo → semántico → componente). Excepciones admitidas: el verde de marca de WhatsApp en `src/components/WhatsAppFloating.astro` y el `meta theme-color` de `src/layouts/BaseLayout.astro`.
- Se commitean secretos, API keys, tokens, archivos `.env*` o cualquier cosa dentro de `business/`.
- Quedan `console.log`, `debugger` o bloques de código comentado en archivos de producción.
- Se usa `any` de TypeScript, `@ts-ignore` o aserciones no nulas sin un comentario adyacente que lo justifique.
- Una animación nueva ignora `prefers-reduced-motion`.
- Se declaran estilos hover fuera de `@media (hover: hover)`.
- Se agregan handlers inline `on*` en markup `.astro`; el comportamiento de cliente va en `src/scripts/*.js`.
- Se agregan dependencias nuevas sin un pedido explícito (el runtime es intencionalmente liviano: solo `astro` y `@astrojs/vercel`; Playwright, Vitest, TypeScript y `@astrojs/check` son devDependencies).
- Se editan a mano `pnpm-lock.yaml` o salidas generadas (`dist/`, `.astro/`, `playwright-report/`, `test-results/`).

## Estructura

- `src/components/*.astro` — componentes; los `*Page.astro` componen páginas.
- `src/pages/` — rutas en español: `index`, `pricing`, `pricing/growth-partner`, `casos/[slug]`, `guias/...`, `servicios/diseno-web`, `diseno-web-mar-del-plata`, `socios`, legales, `404` y el endpoint `api/calendly-webhook.ts`. Usar los helpers de `src/lib/routing.ts` en lugar de hardcodear rutas.
- `src/i18n/ui.ts` — único diccionario en español; nunca hardcodear copy visible en componentes.
- `src/lib/*.ts` — datos tipados (planes, precios, casos, equipo, WhatsApp, Odoo, routing, constantes) con su test de Vitest al lado.
- `src/lib/constants.ts` — dominio, número de WhatsApp, email de contacto, datos legales y URLs compartidas. No duplicarlos.
- `src/scripts/*.js` — scripts de cliente vanilla en IIFE (`'use strict'`), cada uno verifica que existan los nodos del DOM antes de usarlos.
- `src/layouts/BaseLayout.astro` — SEO, Open Graph, JSON-LD, idioma y scripts de Vercel Analytics/Speed Insights. No duplicar meta tags en las páginas.
- `templates/` + `scripts/new-contract.mjs` — plantillas de contrato/NDA y su generador sin dependencias (ver `templates/README.md`). Los contratos generados van a `business/` y no se versionan.

## CSS (Atomic Design, mobile-first)

- Capas: `tokens.css` + `base.css` (átomos) → `components.css` (moléculas/organismos) → `responsive.css` (plantillas/páginas); `animations.css`, `fonts.css` y `global.css` las acompañan.
- Los componentes consumen tokens semánticos, no primitivos, cuando existe un token semántico.
- Breakpoints mobile-first; `100dvh` con fallback y `env(safe-area-inset-*)` para elementos fijos o flotantes.
- Tipografía y espaciado fluidos con `clamp()`; `text-wrap: pretty` cuando está soportado.
- Animar propiedades amigables para el compositor (`transform`, `opacity`, `clip-path`, `filter`) con transiciones CSS para estados aislados. No hay dependencia de GSAP; no agregarla sin pedido explícito.
- Mantener los outlines de `:focus-visible`; nunca quitar un indicador de foco sin un reemplazo equivalente.
- El tema claro de marca es fijo (`color-scheme: only light`); no introducir tema oscuro sin pedido explícito.

## Accesibilidad y SEO

- Los controles interactivos son `<a>` o `<button>` reales; los íconos llevan `aria-hidden="true"`; las imágenes significativas tienen alt y las decorativas usan `alt=""`.
- Preservar el skip link, el manejo de `prefers-reduced-motion` y el atributo `lang` del `<html>` (vía `localeMap`).
- Las páginas nuevas necesitan title, description y canonical a través de `BaseLayout`; seguir el patrón de una página existente.

## Testing

- El comportamiento visible para el usuario lleva un spec de Playwright en `tests/*.spec.ts`; la lógica pura lleva un test de Vitest en `src/lib/*.test.ts` (o `src/i18n/ui.test.ts`).
- Antes de dar por terminado un cambio: correr `pnpm check`, `pnpm build` y los `pnpm test:unit` / `pnpm test` relevantes.

## Commits y alcance

- Conventional Commits: `type(scope): descripción` (por ejemplo `feat(casos): ...`, `style(cards): ...`). Sin atribución AI ni trailers `Co-Authored-By`.
- Mantener diffs acotados: sin reformateos ni renombres fuera de la tarea.
- No tocar `brand-guidelines.html`, los assets de `public/` ni `README.md` salvo que la tarea lo requiera.
