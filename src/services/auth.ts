import { apiClient } from "@/lib/api-client";
import type { LoginInput, RegisterInput } from "@/schemas/auth";

export const authService = {
  async login(data: LoginInput) {
    return apiClient.post<{ user: unknown; token?: string }>("/api/auth/login", data);
  },

  async register(data: RegisterInput) {
    return apiClient.post<{ user: unknown }>("/api/auth/register", data);
  },
};
