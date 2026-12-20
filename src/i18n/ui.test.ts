import { describe, expect, it } from 'vitest';
import { defaultLang, dictionaries, getTranslation, useTranslations } from './ui';

/** Blanks that are deliberate, not missing translations:
 * - cta.title2: the final CTA renders it only when non-empty. */
const INTENTIONAL_BLANK_KEYS = ['cta.title2'] as const;

/**
 * Flattens a dictionary into `a.b.c` paths. Arrays are walked by index.
 */
function flatten(value: unknown, prefix = '', out = new Map<string, unknown>()): Map<string, unknown> {
  if (Array.isArray(value)) {
    value.forEach((item, index) => flatten(item, `${prefix}.${index}`, out));
    return out;
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
    return out;
  }

  out.set(prefix, value);
  return out;
}

const flat = flatten(dictionaries.es);

describe('i18n dictionary', () => {
  it('defaults to Spanish', () => {
    expect(defaultLang).toBe('es');
  });

  it('only contains string leaves', () => {
    for (const [key, value] of flat) {
      expect(typeof value, `es.${key} should be a string`).toBe('string');
    }
  });

  it('has no empty translations outside the documented allowlist', () => {
    const allowed = new Set<string>(INTENTIONAL_BLANK_KEYS);
    const blanks = [...flat]
      .filter(([, value]) => typeof value === 'string' && value.trim() === '')
      .map(([key]) => key);

    expect(blanks.filter((key) => !allowed.has(key))).toEqual([]);
  });

  it('keeps the intentional-blank allowlist in sync', () => {
    for (const key of INTENTIONAL_BLANK_KEYS) {
      expect(flat.has(key), `${key} should still exist`).toBe(true);
      expect(flat.get(key), `${key} should still be blank`).toBe('');
    }
  });
});

describe('getTranslation', () => {
  it('reads the same value the dictionary holds', () => {
    expect(getTranslation('es', 'nav.pricing')).toBe(dictionaries.es.nav.pricing);
    expect(getTranslation('es', 'scrollToTop.label')).toBe(dictionaries.es.scrollToTop.label);
  });

  it('falls back to the requested key when it does not exist', () => {
    expect(getTranslation('es', 'does.not.exist')).toBe('does.not.exist');
  });

  it('returns a bound translator', () => {
    const t = useTranslations('es');

    expect(t('scrollToTop.label')).toBe(dictionaries.es.scrollToTop.label);
    expect(t('missing.key')).toBe('missing.key');
  });
});
