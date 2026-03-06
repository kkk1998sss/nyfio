import { PrismaClient } from "@prisma/client";
import { withAccelerate } from "@prisma/extension-accelerate";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create base Prisma Client
// In production with Accelerate, use PRISMA_DATABASE_URL
// For migrations and direct access, use DATABASE_URL
const prismaClientBase = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

// Extend with Accelerate if PRISMA_DATABASE_URL is available
// This enables connection pooling and caching for serverless
const prismaWithAccelerate = process.env.PRISMA_DATABASE_URL
  ? prismaClientBase.$extends(withAccelerate())
  : prismaClientBase;

export const prisma =
  globalForPrisma.prisma ?? (prismaWithAccelerate as PrismaClient);

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
