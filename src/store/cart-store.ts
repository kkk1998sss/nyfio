import { create } from "zustand";
import type { Product } from "@/types/product";

export interface CartItem {
  productId: string;
  quantity: number;
  product?: Product | null;
  color?: string | null;
  size?: string | null;
}

interface CartState {
  items: CartItem[];
  addItem: (params: {
    productId: string;
    quantity: number;
    product?: Product | null;
    color?: string | null;
    size?: string | null;
  }) => void;
  removeItem: (productId: string, options?: { color?: string | null; size?: string | null }) => void;
  updateQuantity: (productId: string, quantity: number, options?: { color?: string | null; size?: string | null }) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: ({ productId, quantity, product, color, size }) => {
    set((state) => {
      const existing = state.items.find(
        (i) =>
          i.productId === productId &&
          i.color === (color ?? null) &&
          i.size === (size ?? null)
      );
      const newItem = {
        productId,
        quantity,
        product: product ?? null,
        color: color ?? null,
        size: size ?? null,
      };
      const items = existing
        ? state.items.map((i) =>
            i.productId === productId &&
            i.color === (color ?? null) &&
            i.size === (size ?? null)
              ? { ...i, quantity: i.quantity + quantity, product: product ?? i.product }
              : i
          )
        : [...state.items, newItem];
      return { items };
    });
  },

  removeItem: (productId, options) => {
    set((state) => ({
      items: state.items.filter((i) => {
        if (i.productId !== productId) return true;
        if (options == null) return false;
        return i.color !== (options.color ?? null) || i.size !== (options.size ?? null);
      }),
    }));
  },

  updateQuantity: (productId, quantity, options) => {
    if (quantity < 1) {
      get().removeItem(productId, options);
      return;
    }
    set((state) => {
      const match = (i: CartItem) => {
        if (i.productId !== productId) return false;
        if (options == null) return true;
        return i.color === (options.color ?? null) && i.size === (options.size ?? null);
      };
      const idx = state.items.findIndex(match);
      if (idx === -1) return state;
      const next = [...state.items];
      next[idx] = { ...next[idx], quantity };
      return { items: next };
    });
  },

  clearCart: () => set({ items: [] }),
}));

export function useCartItemCount() {
  return useCartStore((s) => s.items.reduce((acc, i) => acc + i.quantity, 0));
}

export function useCartTotal() {
  return useCartStore((s) =>
    s.items.reduce((acc, i) => acc + (i.product?.price ?? 0) * i.quantity, 0)
  );
}
