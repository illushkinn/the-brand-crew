/**
 * Plan prices live in the i18n dictionaries as display strings ("300", "1.500").
 * Pure helpers to format and parse prices in the ES thousands style.
 */

/** "1.500" | "1,500" -> 1500 */
export function parsePrice(value: string): number {
  const digits = value.replace(/[^\d]/g, '');
  const total = Number.parseInt(digits, 10);

  if (!Number.isFinite(total) || total <= 0) {
    throw new Error(`Invalid price: ${value}`);
  }

  return total;
}

/** 1500 -> "1.500" (dot thousands, matching the ES copy) */
export function formatPrice(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
