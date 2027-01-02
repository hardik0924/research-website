// Lazily create one PostgreSQL client per process, including during development.
// No implicit database or fake user is created when configuration is missing.
const globalForPrisma = globalThis
let clientPromise

export async function getPrisma() {
  if (!process.env.DATABASE_URL) return null
  if (globalForPrisma.prisma) return globalForPrisma.prisma
  if (!clientPromise) {
    clientPromise = (async () => {
      try {
        const [{ PrismaClient }, { PrismaPg }] = await Promise.all([
          import("@prisma/client"),
          import("@prisma/adapter-pg"),
        ])
        const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
        const prisma = new PrismaClient({ adapter, log: ["error"] })
        globalForPrisma.prisma = prisma
        return prisma
      } catch {
        return null
      }
    })()
  }
  const client = await clientPromise
  if (!client) clientPromise = undefined
  return client
}
