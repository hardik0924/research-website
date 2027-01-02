import { getRequestActor, privateJson } from "@/lib/request-actor"

export async function PATCH(req, { params }) {
  const { actor, prisma, response } = await getRequestActor(req)
  if (response) return response

  try {
    const { id } = await params
    const notification = await prisma.notification.update({
      where: { id, userId: actor.id },
      data: { read: true, readAt: new Date() },
      select: { id: true, type: true, title: true, message: true, read: true, link: true, createdAt: true, readAt: true },
    })
    return privateJson(notification)
  } catch (error) {
    if (error?.code === "P2025") return privateJson({ error: "Notification not found" }, 404)
    return privateJson({ error: "Failed to mark notification as read" }, 503)
  }
}
