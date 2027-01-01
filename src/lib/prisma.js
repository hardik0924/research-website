let PrismaClient = null

try {
  const { PrismaClient: PC } = require("@prisma/client")
  PrismaClient = PC
} catch {
  // Prisma client not generated yet (requires PostgreSQL). Will be available after `prisma generate`.
}

const globalForPrisma = globalThis

export const prisma =
  globalForPrisma.prisma ||
  (PrismaClient
    ? new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["query", "error"] : ["error"],
      })
    : null)

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma
}
