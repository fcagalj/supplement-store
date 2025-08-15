import { create } from 'zustand';
import type { Product } from '@/types';
import { products as seeded } from '@/data/products';
import { toProductMap } from '@/lib/filters';

type CatalogState = {
  products: Product[];
  byId: Record<string, Product>;
  setProducts: (next: Product[]) => void;
};

export const useCatalogStore = create<CatalogState>((set) => ({
  products: seeded,
  byId: toProductMap(seeded),
  setProducts: (next) => set({ products: next, byId: toProductMap(next) }),
}));
