/**
 * Tier de desbloqueo por feature de pricing (índice alineado 1:1 con
 * pricing.pricingFeatures en los diccionarios i18n). 1 = Kit 01, 2 = Kit 02.
 * Un feature se desbloquea en el plan con ese tier.
 * Ficha de Google, Branding completo, Brand Book y Soporte 12 meses van
 * incluidos en ambos.
 */
export const FEATURE_TIERS = [1, 1, 1, 1, 1, 1, 1, 2, 2, 2] as const;
