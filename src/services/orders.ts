import { apiClient } from "@/lib/api-client";

export const orderService = {
  async getOrders(userId?: string) {
    const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
    return apiClient.get<unknown[]>(`/api/orders${query}`);
  },

  async getOrderById(orderId: string, userId?: string) {
    const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
    return apiClient.get<unknown>(`/api/orders/${orderId}${query}`);
  },

  async createOrder(data: unknown) {
    return apiClient.post("/api/orders", data);
  },
};
