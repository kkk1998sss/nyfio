import { prisma } from "@/lib/prisma";
import type { Product } from "@/types/product";

export type ProductFilters = {
  category?: string[];
  color?: string[];
  pattern?: string[];
  size?: string[];
  minPrice?: number;
  maxPrice?: number;
};

type DbProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  discountPercent?: number | null;
  imageUrl: string | null;
  imageUrl2?: string | null;
  category: string | null;
  categoryId?: string | null;
  color: string | null;
  pattern: string | null;
  size: string | null;
  stockQuantity?: number;
  lowStockThreshold?: number | null;
  createdAt: Date;
  updatedAt: Date;
};

function mapProduct(p: DbProduct): Product {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: p.price,
    originalPrice: p.originalPrice ?? null,
    discountPercent: p.discountPercent ?? null,
    imageUrl: p.imageUrl,
    imageUrl2: p.imageUrl2 ?? null,
    category: p.category,
    categoryId: p.categoryId ?? null,
    color: p.color,
    pattern: p.pattern,
    size: p.size,
    stockQuantity: p.stockQuantity ?? 0,
    lowStockThreshold: p.lowStockThreshold ?? null,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export const productsData = {
  async getAll(): Promise<Product[]> {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return products.map(mapProduct);
  },

  async getFiltered(filters: ProductFilters): Promise<Product[]> {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    const mapped = products.map((p) => mapProduct(p as DbProduct));
    return mapped.filter((p) => {
      if (filters.category?.length && filters.category.length > 0) {
        const cat = (p.category ?? "").toLowerCase();
        if (!filters.category.some((c) => c.toLowerCase() === cat)) return false;
      }
      if (filters.color?.length && filters.color.length > 0) {
        const col = (p.color ?? "").toLowerCase();
        if (!filters.color.some((c) => c.toLowerCase() === col)) return false;
      }
      if (filters.pattern?.length && filters.pattern.length > 0) {
        const pat = (p.pattern ?? "").toLowerCase();
        if (!filters.pattern.some((x) => x.toLowerCase() === pat)) return false;
      }
      if (filters.size?.length && filters.size.length > 0) {
        const sz = (p.size ?? "").toLowerCase();
        if (!filters.size.some((s) => s.toLowerCase() === sz)) return false;
      }
      if (filters.minPrice != null && p.price < filters.minPrice) return false;
      if (filters.maxPrice != null && p.price > filters.maxPrice) return false;
      return true;
    });
  },

  async getFilterOptions(): Promise<{
    categories: string[];
    colors: string[];
    patterns: string[];
    sizes: string[];
    priceRange: { min: number; max: number };
  }> {
    const products = await prisma.product.findMany();
    const categories = [...new Set(products.map((p) => p.category).filter(Boolean))] as string[];
    const colors = [...new Set(products.map((p) => p.color).filter(Boolean))] as string[];
    const patterns = [...new Set(products.map((p) => p.pattern).filter(Boolean))] as string[];
    const sizes = [...new Set(products.map((p) => p.size).filter(Boolean))] as string[];
    const prices = products.map((p) => p.price);
    const priceRange = {
      min: prices.length ? Math.min(...prices) : 0,
      max: prices.length ? Math.max(...prices) : 1000,
    };
    return {
      categories: categories.sort(),
      colors: colors.sort(),
      patterns: patterns.sort(),
      sizes: sizes.sort(),
      priceRange,
    };
  },

  async getById(id: string): Promise<Product | null> {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return null;
    return mapProduct(product as DbProduct);
  },

  async create(data: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> {
    const payload = {
      name: data.name,
      description: data.description ?? "",
      price: data.price,
      originalPrice: data.originalPrice ?? null,
      discountPercent: data.discountPercent ?? null,
      imageUrl: data.imageUrl ?? null,
      imageUrl2: data.imageUrl2 ?? null,
      category: data.category ?? null,
      categoryId: data.categoryId ?? null,
      color: data.color ?? null,
      pattern: data.pattern ?? null,
      size: data.size ?? null,
      stockQuantity: data.stockQuantity ?? 0,
      lowStockThreshold: data.lowStockThreshold ?? null,
    };
    const product = await prisma.product.create({ data: payload as Parameters<typeof prisma.product.create>[0]["data"] });
    return mapProduct(product as DbProduct);
  },

  async update(id: string, data: Partial<Omit<Product, "id" | "createdAt" | "updatedAt">>): Promise<Product | null> {
    const payload: Record<string, unknown> = {};
    if (data.name !== undefined) payload.name = data.name;
    if (data.description !== undefined) payload.description = data.description;
    if (data.price !== undefined) payload.price = data.price;
    if (data.originalPrice !== undefined) payload.originalPrice = data.originalPrice;
    if (data.discountPercent !== undefined) payload.discountPercent = data.discountPercent;
    if (data.imageUrl !== undefined) payload.imageUrl = data.imageUrl;
    if (data.imageUrl2 !== undefined) payload.imageUrl2 = data.imageUrl2;
    if (data.category !== undefined) payload.category = data.category;
    if (data.categoryId !== undefined) payload.categoryId = data.categoryId;
    if (data.color !== undefined) payload.color = data.color;
    if (data.pattern !== undefined) payload.pattern = data.pattern;
    if (data.size !== undefined) payload.size = data.size;
    if (data.stockQuantity !== undefined) payload.stockQuantity = data.stockQuantity;
    if (data.lowStockThreshold !== undefined) payload.lowStockThreshold = data.lowStockThreshold;
    const product = await prisma.product.update({ where: { id }, data: payload as Parameters<typeof prisma.product.update>[0]["data"] });
    return mapProduct(product as DbProduct);
  },

  async getLowStockCount(): Promise<number> {
    const products = await prisma.product.findMany();
    const defaultThreshold = 5;
    return (products as DbProduct[]).filter((p) => {
      const stock = p.stockQuantity ?? 0;
      const threshold = p.lowStockThreshold ?? defaultThreshold;
      return stock <= threshold;
    }).length;
  },

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.product.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  },
};
