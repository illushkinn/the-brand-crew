import { describe, expect, it } from 'vitest';
import { formatPrice, parsePrice } from './pricing';

describe('parsePrice', () => {
  it('ignores currency noise', () => {
    expect(parsePrice('USD 1.500')).toBe(1500);
  });

  it('rejects empty or zero values', () => {
    expect(() => parsePrice('')).toThrow(/Invalid price/);
    expect(() => parsePrice('0')).toThrow(/Invalid price/);
  });
});

describe('formatPrice', () => {
  it('groups thousands with dots and leaves short values alone', () => {
    expect(formatPrice(150)).toBe('150');
    expect(formatPrice(750)).toBe('750');
    expect(formatPrice(1500)).toBe('1.500');
  });
});
