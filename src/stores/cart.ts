import { create } from 'zustand';

type CartState = {
  items: string[]; // array of productIds; single-quantity per product
  add: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  add: (productId) =>
    set((s) => (s.items.includes(productId) ? s : { items: [...s.items, productId] })),
  remove: (productId) => set((s) => ({ items: s.items.filter((id) => id !== productId) })),
  clear: () => set({ items: [] }),
}));

// Helper (pure) to compute totals externally, given a price map
export const computeCartTotal = (productPrices: Record<string, number>, ids: string[]) =>
  Number(ids.reduce((sum, id) => sum + (productPrices[id] ?? 0), 0).toFixed(2));
