import { getRequestActor, privateJson } from "@/lib/request-actor"

export async function GET(req) {
  const { actor, prisma, response } = await getRequestActor(req)
  if (response) return response

  const rawLimit = Number(new URL(req.url).searchParams.get("limit") || 50)
  const limit = Number.isInteger(rawLimit) ? Math.max(1, Math.min(rawLimit, 100)) : 50

  try {
    const [notifications, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where: { userId: actor.id },
        select: { id: true, type: true, title: true, message: true, read: true, link: true, createdAt: true, readAt: true },
        orderBy: { createdAt: "desc" }, take: limit,
      }),
      prisma.notification.count({ where: { userId: actor.id, read: false } }),
    ])
    return privateJson({ notifications, unreadCount })
  } catch {
    return privateJson({ error: "Failed to load notifications" }, 503)
  }
}

// Notification creation is an internal server operation, never a public API.
