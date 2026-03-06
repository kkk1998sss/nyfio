import { apiClient } from "@/lib/api-client";
import type { Product } from "@/types/product";
import type { ProductInput } from "@/schemas/product";

const API_PRODUCTS = "/api/products";

export const productService = {
  async getProducts(): Promise<Product[]> {
    return apiClient.get<Product[]>(API_PRODUCTS);
  },

  async getProductById(id: string): Promise<Product | null> {
    try {
      return await apiClient.get<Product>(`${API_PRODUCTS}/${id}`);
    } catch {
      return null;
    }
  },

  async createProduct(data: ProductInput): Promise<Product> {
    return apiClient.post<Product>(API_PRODUCTS, data);
  },

  async updateProduct(id: string, data: Partial<ProductInput>): Promise<Product> {
    return apiClient.put<Product>(`${API_PRODUCTS}/${id}`, data);
  },

  async deleteProduct(id: string): Promise<void> {
    return apiClient.delete(`${API_PRODUCTS}/${id}`);
  },
};
