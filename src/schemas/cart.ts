import { z } from "zod";

export const addToCartSchema = z.object({
  sessionId: z.string().optional(),
  productId: z.string().min(1, "Product is required"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
