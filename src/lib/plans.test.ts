import { describe, expect, it } from 'vitest';
import { dictionaries } from '../i18n/ui';
import { FEATURE_TIERS } from './plans';

describe('FEATURE_TIERS', () => {
  it('has exactly 13 entries', () => {
    expect(FEATURE_TIERS).toHaveLength(13);
  });

  it('only contains tiers 1, 2 and 3', () => {
    for (const tier of FEATURE_TIERS) {
      expect([1, 2, 3]).toContain(tier);
    }
  });

  it('aligns 1:1 with the pricing features in both dictionaries', () => {
    expect(FEATURE_TIERS).toHaveLength(dictionaries.es.pricing.pricingFeatures.length);
    expect(FEATURE_TIERS).toHaveLength(dictionaries.en.pricing.pricingFeatures.length);
  });
});
