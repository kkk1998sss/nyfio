// This file is deprecated - use prisma client directly
// Kept for backward compatibility if needed
import { prisma } from "./prisma";

export async function connectDatabase() {
  return prisma;
}

export default prisma;
