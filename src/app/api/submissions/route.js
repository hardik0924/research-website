import { NextResponse } from "next/server"
import { getPrisma } from "@/lib/prisma"

export async function GET() {
  const prisma = await getPrisma()
  if (!prisma) {
    return NextResponse.json([])
  }
  const submissions = await prisma.submission.findMany({
    include: { student: true, authors: true },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(submissions)
}

export async function POST(req) {
  try {
    const prisma = await getPrisma()
    if (!prisma) {
      return NextResponse.json({ error: "Database not available" }, { status: 503 })
    }

    const { title, abstract, keywords, studentId, journalId, categoryId, manuscriptPath } =
      await req.json()

    if (!title || !studentId || !journalId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const submission = await prisma.submission.create({
      data: {
        title,
        abstract,
        keywords: keywords || [],
        status: "DRAFT",
        manuscriptPath: manuscriptPath || "",
        studentId,
        journalId,
        categoryId: categoryId || null,
      },
    })

    return NextResponse.json(submission, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create submission" }, { status: 500 })
  }
}
