import type { Product } from "./product";

export interface CartItem {
  productId: string;
  quantity: number;
  product?: Product | null;
  color?: string | null;
  size?: string | null;
}

export interface Cart {
  id?: string;
  items: CartItem[];
  total?: number;
}
