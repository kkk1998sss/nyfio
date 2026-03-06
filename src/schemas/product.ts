import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().default(""),
  price: z.number().min(0, "Price must be positive"),
  originalPrice: z.number().min(0).optional().nullable(),
  discountPercent: z.number().min(0).max(100).optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  imageUrl2: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  pattern: z.string().optional().nullable(),
  size: z.string().optional().nullable(),
  stockQuantity: z.number().int().min(0).optional(),
  lowStockThreshold: z.number().int().min(0).optional().nullable(),
});

export type ProductInput = z.infer<typeof productSchema>;
