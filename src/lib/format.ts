export function formatCurrency(value: number, currency: string = 'USD', locale = 'en-US') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

let __id = 0;
export const uid = (prefix = 'id') => `${prefix}_${++__id}`;
