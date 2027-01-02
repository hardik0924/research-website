import { getToken } from "next-auth/jwt"
import { getPrisma } from "@/lib/prisma"

const roles = new Set(["student", "reviewer", "editor", "admin", "super_admin"])

export function privateJson(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  })
}

export async function getRequestActor(req) {
  const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET
  if (!secret) return { response: privateJson({ error: "Authentication unavailable" }, 503) }

  let token
  try {
    token = await getToken({ req, secret })
  } catch {
    return { response: privateJson({ error: "Sign in required" }, 401) }
  }
  if (token?.authVersion !== 2 || typeof token.userId !== "string" || !token.userId) {
    return { response: privateJson({ error: "Sign in required" }, 401) }
  }

  try {
    const prisma = await getPrisma()
    if (!prisma) return { response: privateJson({ error: "Database unavailable" }, 503) }
    // Query the current role rather than trusting stale permissions from a JWT.
    const user = await prisma.user.findUnique({
      where: { id: token.userId },
      select: { id: true, role: { select: { name: true } } },
    })
    if (!user) return { response: privateJson({ error: "Sign in required" }, 401) }
    if (!roles.has(user.role?.name)) {
      return { response: privateJson({ error: "Access denied" }, 403) }
    }
    return { actor: { id: user.id, role: user.role.name }, prisma }
  } catch {
    return { response: privateJson({ error: "Database unavailable" }, 503) }
  }
}
