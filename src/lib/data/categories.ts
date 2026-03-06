import { prisma } from "@/lib/prisma";

export type CategoryRecord = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export const categoriesData = {
  async getAll(): Promise<CategoryRecord[]> {
    const list = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    return list.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description ?? null,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    }));
  },

  async getBySlug(slug: string): Promise<CategoryRecord | null> {
    const c = await prisma.category.findUnique({ where: { slug } });
    if (!c) return null;
    return {
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description ?? null,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    };
  },

  async getById(id: string): Promise<CategoryRecord | null> {
    const c = await prisma.category.findUnique({ where: { id } });
    if (!c) return null;
    return {
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description ?? null,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    };
  },

  async create(data: { name: string; slug: string; description?: string | null }): Promise<CategoryRecord> {
    const c = await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug.toLowerCase().replace(/\s+/g, "-"),
        description: data.description ?? null,
      },
    });
    return {
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description ?? null,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    };
  },

  async update(
    id: string,
    data: { name?: string; slug?: string; description?: string | null }
  ): Promise<CategoryRecord | null> {
    const c = await prisma.category.update({
      where: { id },
      data: {
        ...(data.name != null && { name: data.name }),
        ...(data.slug != null && { slug: data.slug.toLowerCase().replace(/\s+/g, "-") }),
        ...(data.description !== undefined && { description: data.description }),
      },
    });
    return {
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description ?? null,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
    };
  },

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.category.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  },

  async getProductCount(categoryId: string): Promise<number> {
    return prisma.product.count({ where: { categoryId } });
  },
};
