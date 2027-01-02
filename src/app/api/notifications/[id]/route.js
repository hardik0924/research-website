import { NextResponse } from "next/server"
import { markNotificationRead } from "@/lib/notifications"

// PATCH /api/notifications/[id] — mark a notification as read
export async function PATCH(req, { params }) {
  try {
    const { id } = await params
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const notification = await markNotificationRead({
      notificationId: id,
      userId,
    })

    if (!notification) {
      return NextResponse.json(
        { error: "Notification not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(notification)
  } catch {
    return NextResponse.json(
      { error: "Failed to mark notification as read" },
      { status: 500 }
    )
  }
}
