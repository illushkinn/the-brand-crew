import { describe, expect, it } from 'vitest';
import {
  LOCAL_LANDING_PATH,
  PRICE_GUIDE_PATH,
  getCaseLink,
  getGrowthPartnerLink,
  getHomeLink,
  getPricingLink,
  getPrivacyLink,
  getTermsLink,
  getWebDesignLink,
} from './routing';

describe('rutas del sitio (solo ES)', () => {
  it('devuelve las rutas principales', () => {
    expect(getHomeLink()).toBe('/');
    expect(getPricingLink()).toBe('/pricing');
    expect(getGrowthPartnerLink()).toBe('/pricing/growth-partner');
    expect(getPrivacyLink()).toBe('/privacy');
    expect(getTermsLink()).toBe('/terms');
    expect(getWebDesignLink()).toBe('/servicios/diseno-web');
  });

  it('arma la ficha de caso por slug', () => {
    expect(getCaseLink('es', 'hoco')).toBe('/casos/hoco');
  });

  it('exporta las rutas de la guía de precios y la landing local', () => {
    expect(PRICE_GUIDE_PATH).toBe('/guias/cuanto-cuesta-una-pagina-web-en-argentina');
    expect(LOCAL_LANDING_PATH).toBe('/diseno-web-mar-del-plata');
  });
});
