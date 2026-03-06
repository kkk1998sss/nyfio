import { apiClient } from "@/lib/api-client";
import type { Cart } from "@/types/cart";

export const cartService = {
  async getCart(sessionId: string): Promise<Cart> {
    return apiClient.get<Cart>(`/api/cart?sessionId=${encodeURIComponent(sessionId)}`);
  },

  async addItem(params: { sessionId: string; productId: string; quantity: number }) {
    return apiClient.post<Cart>("/api/cart", params);
  },
};
