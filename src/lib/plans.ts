/**
 * Tier de desbloqueo por feature de pricing (índice alineado 1:1 con
 * pricing.pricingFeatures en los diccionarios i18n). 1 = Arrancá, 2 = Crecé,
 * 3 = Escalá. Un feature se desbloquea en el plan con ese tier.
 */
export const FEATURE_TIERS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3] as const;
