import type { Product, Category } from '@/types';

export type SortKey = 'price_asc' | 'price_desc' | 'alpha_asc' | 'alpha_desc' | 'bestsellers';

export type CatalogQuery = {
  category?: Category | 'All';
  minPrice?: number;
  maxPrice?: number;
  bestseller?: boolean;
  search?: string; // name/description
  sort?: SortKey;
};

export function applyCatalogQuery(products: Product[], q: CatalogQuery): Product[] {
  let out = products.slice();

  if (q.category && q.category !== 'All') {
    out = out.filter((p) => p.category === q.category);
  }
  if (typeof q.minPrice === 'number') {
    out = out.filter((p) => p.price >= q.minPrice!);
  }
  if (typeof q.maxPrice === 'number') {
    out = out.filter((p) => p.price <= q.maxPrice!);
  }
  if (q.bestseller != null) {
    out = out.filter((p) => !!p.bestseller === q.bestseller);
  }
  if (q.search && q.search.trim()) {
    const s = q.search.trim().toLowerCase();
    out = out.filter(
      (p) => p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s),
    );
  }

  switch (q.sort) {
    case 'price_asc':
      out.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      out.sort((a, b) => b.price - a.price);
      break;
    case 'alpha_asc':
      out.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'alpha_desc':
      out.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'bestsellers':
      out.sort(
        (a, b) => Number(b.bestseller) - Number(a.bestseller) || a.name.localeCompare(b.name),
      );
      break;
    default:
      break;
  }

  return out;
}

export function toProductMap(products: Product[]): Record<string, Product> {
  return products.reduce<Record<string, Product>>((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {});
}
