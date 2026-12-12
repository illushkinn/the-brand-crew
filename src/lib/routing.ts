/**
 * URL routing helpers for The Brand Crew
 * Centralizes language-specific routing logic to avoid duplication
 */

export type Lang = 'es' | 'en';

/**
 * Get the home page link for the given language
 */
export function getHomeLink(lang: Lang): string {
  return lang === 'es' ? '/' : '/en';
}

/**
 * Get the pricing page link for the given language
 */
export function getPricingLink(lang: Lang): string {
  return lang === 'es' ? '/pricing' : '/en/pricing';
}

/**
 * Get the Growth Partner kit page link for the given language
 */
export function getGrowthPartnerLink(lang: Lang): string {
  return lang === 'es' ? '/pricing/growth-partner' : '/en/pricing/growth-partner';
}

/**
 * Get the privacy policy page link for the given language
 */
export function getPrivacyLink(lang: Lang): string {
  return lang === 'es' ? '/privacy' : '/en/privacy';
}

/**
 * Get the terms of service page link for the given language
 */
export function getTermsLink(lang: Lang): string {
  return lang === 'es' ? '/terms' : '/en/terms';
}

/**
 * Get the web design service page link for the given language
 */
export function getWebDesignLink(lang: Lang): string {
  return lang === 'es' ? '/servicios/diseno-web' : '/en/services/web-design';
}

/** Case-study detail page (“ficha”) for a client slug. */
export function getCaseLink(lang: Lang, slug: string): string {
  return lang === 'es' ? `/casos/${slug}` : `/en/work/${slug}`;
}

/** Spanish-only price guide (no English twin yet) */
export const PRICE_GUIDE_PATH = '/guias/cuanto-cuesta-una-pagina-web-en-argentina';

/** Spanish-only local landing (SEO "diseño web mar del plata") */
export const LOCAL_LANDING_PATH = '/diseno-web-mar-del-plata';

/** Pages with no English twin: hreflang only emits ES + x-default. */
const ES_ONLY_PATHS: readonly string[] = [PRICE_GUIDE_PATH, LOCAL_LANDING_PATH];

/**
 * Pages whose ES and EN paths differ. Used for hreflang alternates.
 * Key = ES path, value = EN path.
 */
const translatedPaths: Record<string, string> = {
  '/servicios/diseno-web': '/en/services/web-design',
};

/**
 * ES/EN equivalents for a pathname. `en: null` means the page has no English
 * twin (ES-only content). Shared by hreflang and the language switcher.
 */
export function getAlternatePaths(pathname: string): { es: string; en: string | null } {
  const path = pathname.split('?')[0].replace(/\/+$/, '') || '/';

  // Case sheets: ES /casos/<slug> <-> EN /en/work/<slug>
  const enWork = /^\/en\/work\/([^/]+)$/.exec(path);
  if (enWork) return { es: `/casos/${enWork[1]}`, en: path };
  const esCase = /^\/casos\/([^/]+)$/.exec(path);
  if (esCase) return { es: path, en: `/en/work/${esCase[1]}` };

  const esPath = /^\/en(\/|$)/.test(path)
    ? (Object.entries(translatedPaths).find(([, en]) => en === path)?.[0] ??
      (path.replace(/^\/en/, '') || '/'))
    : path;

  if (ES_ONLY_PATHS.includes(esPath) || esPath.startsWith('/guias')) {
    return { es: esPath, en: null };
  }

  const enPath = translatedPaths[esPath] ?? (esPath === '/' ? '/en' : `/en${esPath}`);
  return { es: esPath, en: enPath };
}

/**
 * Language-switcher hrefs. When the current page has no twin, the missing
 * language falls back to that language's home instead of a 404.
 */
export function getLangSwitchLinks(pathname: string): { es: string; en: string } {
  const { es, en } = getAlternatePaths(pathname);
  return { es, en: en ?? '/en' };
}
