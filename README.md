# The Brand Crew

> Páginas web que garpan. Para negocios que laburan.

Sitio oficial de **The Brand Crew**, estudio de diseño y desarrollo web en Mar del Plata, Argentina. Sitio estático en Astro 5, solo en español, con precios publicados y foco en rendimiento, accesibilidad y SEO.

[**Sitio en producción →**](https://thebrandcrew.lat)

---

## Stack

- **Framework:** Astro 5 estático (`output: 'static'`) con adaptador `@astrojs/vercel`
- **Estilos:** CSS vanilla con metodología [Atomic Design](https://atomicdesign.bradfrost.com/) y tokens OKLCH en 3 capas
- **Interactividad:** JavaScript vanilla en `src/scripts/` (FAQ, navegación, scroll, reveal)
- **Tests:** Vitest (lógica) + Playwright (E2E)
- **Deploy:** Vercel (auto-deploy al pushear a `master`)
- **Analítica:** Vercel Analytics + Speed Insights

## Requisitos

- Node 20 o superior (`.nvmrc` fija la versión 22, que coincide con el runtime de Vercel Functions)
- pnpm

## Inicio rápido

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # build de producción
pnpm preview   # previsualizar el build
pnpm check     # tipos y diagnósticos de Astro
```

## Scripts

| Script | Comando | Qué hace |
|---|---|---|
| `pnpm dev` | `astro dev` | Servidor de desarrollo en `http://localhost:4321` |
| `pnpm build` | `astro build` | Genera el sitio estático en `dist/` |
| `pnpm preview` | `astro preview` | Sirve el build localmente |
| `pnpm check` | `astro check` | Chequeo de tipos y diagnósticos |
| `pnpm test` | `playwright test` | Tests E2E headless |
| `pnpm test:headed` | `playwright test --headed` | Tests E2E con navegador visible |
| `pnpm test:unit` | `vitest run` | Tests unitarios |
| `pnpm test:watch` | `vitest` | Tests unitarios en modo watch |

## Estructura del proyecto

```text
src/
├── components/           # Componentes Astro; los *Page.astro componen páginas
├── data/                 # techStack.ts
├── i18n/
│   ├── ui.ts             # Único diccionario en español (dictionaries.es)
│   └── ui.test.ts        # Valida hojas string y allowlist INTENTIONAL_BLANK_KEYS
├── layouts/
│   └── BaseLayout.astro  # SEO, Open Graph, JSON-LD, script de analítica
├── lib/                  # Datos y lógica tipada con tests de Vitest al lado
│   ├── constants.ts      # Dominio, WhatsApp, email, datos legales
│   ├── routing.ts        # Helpers de rutas (siempre ES)
│   ├── casestudies.ts    # Casos de estudio
│   ├── plans.ts          # Tiers de features por plan
│   ├── pricing.ts        # Cálculo del split de pagos
│   ├── team.ts           # Equipo fundador
│   ├── whatsapp.ts       # Link de contacto único
│   ├── calendly.ts       # Firma y mapeo del webhook de Calendly
│   └── odoo.ts           # Cliente JSON-RPC para crear leads en Odoo
├── pages/                # Rutas en español (ver abajo)
├── scripts/              # JS vanilla en IIFE: faq, navigation, reveal, scroll
└── styles/               # CSS Atomic Design (7 archivos)
tests/                    # Specs E2E de Playwright
templates/                # Plantillas de contrato y NDA + datos de ejemplo
scripts/
└── new-contract.mjs      # Generador de contratos sin dependencias (Node 20+)
public/                   # favicon, fuentes, assets, robots.txt, sitemap.xml, llms.txt
brand-guidelines.html     # Guía de marca
```

### Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/pricing` | Precios (proyectos) |
| `/pricing/growth-partner` | Plan mensual Growth Partner |
| `/casos/[slug]` | Ficha de cada caso de estudio |
| `/servicios/diseno-web` | Servicio de diseño web |
| `/diseno-web-mar-del-plata` | Landing local para Mar del Plata |
| `/guias/cuanto-cuesta-una-pagina-web-en-argentina` | Guía de precios (SEO) |
| `/socios` | Kit de socios estratégicos |
| `/privacy`, `/terms` | Legales |
| `/404` | Página no encontrada |
| `/api/calendly-webhook` | Endpoint que valida la firma de Calendly y crea el lead en Odoo |

## i18n

El sitio es **solo en español**: no hay rutas ni diccionario en inglés. `src/i18n/ui.ts` expone `Lang = 'es'`, `defaultLang = 'es'` y un único diccionario `dictionaries.es`; los helpers de `src/lib/routing.ts` devuelven siempre la ruta en español y aceptan `lang` por compatibilidad de las firmas. Las claves vacías intencionales están permitidas explícitamente en `INTENTIONAL_BLANK_KEYS` dentro de `src/i18n/ui.test.ts` (hoy solo `cta.title2`).

## Estilos y tokens

CSS organizado en capas de Atomic Design:

| Capa | Archivos | Contenido |
|---|---|---|
| Átomos | `tokens.css`, `base.css` | Primitivos y tokens semánticos OKLCH, reset, tipografía |
| Moléculas y organismos | `components.css` | Botones, cards, navbar, hero, pricing, FAQ, menú mobile |
| Plantillas y páginas | `responsive.css` | Breakpoints, grillas, contenedores, overrides por página |
| Soporte | `animations.css`, `fonts.css`, `global.css` | Keyframes, fuentes self-hosted, estilos globales |

- Tokens en 3 capas: primitivos OKLCH → tokens semánticos → tokens de componente.
- Tema claro de marca fijo (`color-scheme: only light`).
- Mobile-first, `clamp()` para tipografía y espaciado, `100dvh` con fallback y `env(safe-area-inset-*)`.
- Animaciones con propiedades amigables para el compositor y respeto por `prefers-reduced-motion`.

## Tests

- **Unitarios (Vitest):** lógica pura en `src/lib/*.test.ts` e i18n en `src/i18n/ui.test.ts`.
- **E2E (Playwright):** specs en `tests/` para accesibilidad, casos, FAQ, footer, consentimiento GTM, guía de precios, hero, navegación, orientación, pricing, scroll-to-top, marquee, theme lock y WhatsApp flotante.

```bash
pnpm test:unit
pnpm test
```

## Contratos y NDA

`templates/` contiene plantillas modulares en Markdown y `scripts/new-contract.mjs` las completa con los datos de cada cliente. Los documentos generados van a `business/contratos/` (ignorado por git).

```bash
node scripts/new-contract.mjs --data templates/ejemplo-cliente.json
```

Más detalle en [`templates/README.md`](templates/README.md). Son borradores profesionales, no asesoría legal.

## Despliegue

Cada push a `master` se despliega automáticamente en Vercel. `vercel.json` define redirecciones permanentes, headers de caché, CSP, HSTS y headers de seguridad. `public/` incluye `robots.txt`, `sitemap.xml` y `llms.txt`.

## Documentación para agentes

- [`AGENTS.md`](AGENTS.md) — estándares del proyecto para agentes de código (y reglas que usa GGA).
- `.gga` — configuración de Gentleman Guardian Angel: revisión con OpenCode antes de cada commit.
- `.atl/skill-registry.md` — índice de skills disponibles para el proyecto.

## Licencia

MIT — ver [`LICENSE`](LICENSE).

## Contacto

- Web: [thebrandcrew.lat](https://thebrandcrew.lat)
- Email: [project.thebrandcrew@gmail.com](mailto:project.thebrandcrew@gmail.com)
- WhatsApp: [+54 9 223 668-2452](https://wa.me/5492236682452)
- Dev: [Illya Grytsyk](https://illushkinn.github.io)
