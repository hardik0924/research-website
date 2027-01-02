import { getRequestActor, privateJson } from "@/lib/request-actor"

import { validateAuthorMetadata } from "@/lib/author-metadata"

const submissionSelect = {
  id: true, title: true, abstract: true, keywords: true,
  status: true, createdAt: true, updatedAt: true, categoryId: true,
}

export async function GET(req) {
  const { actor, prisma, response } = await getRequestActor(req)
  if (response) return response

  const where = actor.role === "student"
    ? { studentId: actor.id }
    : actor.role === "reviewer"
      ? { reviewAssignments: { some: {
        reviewer: { userId: actor.id },
        status: { in: ["pending", "accepted", "completed"] },
      } } }
      : {}

  try {
    const submissions = await prisma.submission.findMany({
      where, select: submissionSelect, orderBy: { createdAt: "desc" }, take: 100,
    })
    return privateJson(submissions)
  } catch {
    return privateJson({ error: "Failed to load submissions" }, 503)
  }
}

export async function POST(req) {
  const { actor, prisma, response } = await getRequestActor(req)
  if (response) return response
  if (actor.role !== "student") return privateJson({ error: "Only authors can create drafts" }, 403)

  let body
  try {
    body = await req.json()
  } catch {
    return privateJson({ error: "Invalid submission data" }, 400)
  }
  const title = typeof body?.title === "string" ? body.title.trim() : ""
  const abstract = typeof body?.abstract === "string" ? body.abstract.trim() : ""
  const rawKeywords = body?.keywords ?? []
  if (!title || title.length > 300 || !abstract || abstract.length > 12000 ||
      !Array.isArray(rawKeywords) || rawKeywords.length > 20 ||
      rawKeywords.some((word) => typeof word !== "string" || word.length > 100)) {
    return privateJson({ error: "Provide a valid title, abstract and up to 20 keywords" }, 400)
  }
  const keywords = [...new Set(rawKeywords.map((word) => word.trim()).filter(Boolean))]

  const metadata = body.authorMetadata === undefined ? null : validateAuthorMetadata(body.authorMetadata)
  if (body.authorMetadata !== undefined && !metadata) return privateJson({ error: "Provide valid author details and confirm the declaration" }, 400)

  try {
    // The existing Journal model is an internal collection during the transition
    // to standalone publishing. Never accept a collection or author ID from a browser.
    const configuredId = process.env.PUBLICATION_COLLECTION_ID
    const collections = configuredId
      ? await prisma.journal.findMany({ where: { id: configuredId }, select: { id: true }, take: 1 })
      : await prisma.journal.findMany({ select: { id: true }, take: 2 })
    if (collections.length !== 1) {
      return privateJson({ error: "Publication collection is not configured" }, 503)
    }

    const categoryId = body?.categoryId ?? null
    if (categoryId !== null) {
      if (typeof categoryId !== "string" || categoryId.length > 100 ||
          !(await prisma.category.findFirst({
            where: { id: categoryId, journalId: collections[0].id }, select: { id: true },
          }))) {
        return privateJson({ error: "Invalid research category" }, 400)
      }
    }

    const submission = await prisma.submission.create({
      data: {
        title, abstract, keywords, status: "DRAFT", manuscriptPath: "",
        studentId: actor.id, journalId: collections[0].id, categoryId,
        ...(metadata ? { authorMetadata: metadata } : {}),
      },
      select: submissionSelect,
    })
    return privateJson(submission, 201)
  } catch {
    return privateJson({ error: "Failed to create draft" }, 503)
  }
}
