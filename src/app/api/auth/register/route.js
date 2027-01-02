import { getPrisma } from "@/lib/prisma"
import { hashPassword, normalizeEmail, validNewPassword } from "@/lib/password"

export async function POST(req) {
  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: "Invalid registration data" }, { status: 400 })
  }

  const email = normalizeEmail(body?.email)
  const name = typeof body?.name === "string" ? body.name.trim() : ""
  if (!email || !name || name.length > 150 || !validNewPassword(body?.password)) {
    return Response.json({
      error: "Enter a valid email, name (up to 150 characters), and password (at least 12 characters, up to 256 UTF-8 bytes).",
    }, { status: 400 })
  }

  try {
    const prisma = await getPrisma()
    if (!prisma) return Response.json({ error: "Registration temporarily unavailable" }, { status: 503 })

    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } })
    if (existing) return Response.json({ error: "Email already registered" }, { status: 409 })

    const passwordHash = await hashPassword(body.password)
    const role = await prisma.role.upsert({
      where: { name: "student" },
      create: { id: "student", name: "student" },
      update: {},
    })
    const user = await prisma.user.create({
      data: { email, name, passwordHash, roleId: role.id },
      select: { id: true, email: true, name: true, role: { select: { name: true } } },
    })
    return Response.json({ id: user.id, email: user.email, name: user.name, role: user.role.name }, { status: 201 })
  } catch (error) {
    if (error?.code === "P2002") {
      return Response.json({ error: "Email already registered" }, { status: 409 })
    }
    return Response.json({ error: "Registration temporarily unavailable" }, { status: 503 })
  }
}
