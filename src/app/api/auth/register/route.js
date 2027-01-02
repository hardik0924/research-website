import { NextResponse } from "next/server"
import { getPrisma } from "@/lib/prisma"

export async function POST(req) {
  try {
    const prisma = await getPrisma()
    if (!prisma) {
      return NextResponse.json({ error: "Database not available" }, { status: 503 })
    }

    const { email, password, name } = await req.json()

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    // Create a default "student" role if it doesn't exist
    let role = await prisma.role.findUnique({ where: { name: "student" } })
    if (!role) {
      role = await prisma.role.create({ data: { name: "student" } })
    }

    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash: password, // TODO: hash with bcrypt in production
        role: { connect: { id: role.id } },
      },
      include: { role: true },
    })

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role.name,
    })
  } catch (error) {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
