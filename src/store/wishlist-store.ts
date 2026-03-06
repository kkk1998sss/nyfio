import { create } from "zustand";
import type { Product } from "@/types/product";

interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleItem: (product: Product) => void;
  clearWishlist: () => void;
}

// Load from localStorage on init
function loadWishlist(): Product[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem("nyfio-wishlist");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Save to localStorage
function saveWishlist(items: Product[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("nyfio-wishlist", JSON.stringify(items));
  } catch {
    // ignore
  }
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: loadWishlist(),

  addItem: (product) => {
    set((state) => {
      if (state.items.some((p) => p.id === product.id)) return state;
      const items = [...state.items, product];
      saveWishlist(items);
      return { items };
    });
  },

  removeItem: (productId) => {
    set((state) => {
      const items = state.items.filter((p) => p.id !== productId);
      saveWishlist(items);
      return { items };
    });
  },

  isInWishlist: (productId) => {
    return get().items.some((p) => p.id === productId);
  },

  toggleItem: (product) => {
    const isIn = get().isInWishlist(product.id);
    if (isIn) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },

  clearWishlist: () => {
    set({ items: [] });
    saveWishlist([]);
  },
}));
