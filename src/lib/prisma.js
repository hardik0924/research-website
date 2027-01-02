// Prisma client singleton with graceful fallback when database is unavailable.
// Uses dynamic import to avoid build-time failures without PostgreSQL.

let PrismaClient = null
let prismaClientPromise = null

async function loadPrismaClient() {
  if (PrismaClient) return PrismaClient
  if (!prismaClientPromise) {
    prismaClientPromise = (async () => {
      try {
        const mod = await import("@prisma/client")
        PrismaClient = mod.PrismaClient
        return PrismaClient
      } catch {
        return null
      }
    })()
  }
  return prismaClientPromise
}

const globalForPrisma = globalThis

export async function getPrisma() {
  const PC = await loadPrismaClient()
  if (!PC) return null

  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma
  }

  try {
    const instance = new PC({
      log: process.env.NODE_ENV === "development" ? ["query", "error"] : ["error"],
    })

    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = instance
    }

    return instance
  } catch {
    return null
  }
}
