/**
 * URL routing helpers for The Brand Crew
 * El sitio es solo en español: cada helper devuelve la ruta ES.
 * El parámetro `lang` se conserva por compatibilidad de las firmas.
 */

export type Lang = 'es';

/**
 * Get the home page link
 */
export function getHomeLink(_lang: Lang = 'es'): string {
  return '/';
}

/**
 * Get the pricing page link
 */
export function getPricingLink(_lang: Lang = 'es'): string {
  return '/pricing';
}

/**
 * Get the Growth Partner kit page link
 */
export function getGrowthPartnerLink(_lang: Lang = 'es'): string {
  return '/pricing/growth-partner';
}

/**
 * Get the privacy policy page link
 */
export function getPrivacyLink(_lang: Lang = 'es'): string {
  return '/privacy';
}

/**
 * Get the terms of service page link
 */
export function getTermsLink(_lang: Lang = 'es'): string {
  return '/terms';
}

/**
 * Get the web design service page link
 */
export function getWebDesignLink(_lang: Lang = 'es'): string {
  return '/servicios/diseno-web';
}

/** Case-study detail page (“ficha”) for a client slug. */
export function getCaseLink(_lang: Lang, slug: string): string {
  return `/casos/${slug}`;
}

/** Guía de precios (página propia, SEO) */
export const PRICE_GUIDE_PATH = '/guias/cuanto-cuesta-una-pagina-web-en-argentina';

/** Landing local (SEO "diseño web mar del plata") */
export const LOCAL_LANDING_PATH = '/diseno-web-mar-del-plata';
