import { NextResponse } from "next/server"
import { createNotification, listNotifications, getUnreadCount } from "@/lib/notifications"

// GET /api/notifications — list notifications for the current user
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get("userId")
    const limit = Number(searchParams.get("limit")) || 50

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const notifications = await listNotifications({ userId, limit })
    const unreadCount = await getUnreadCount({ userId })

    return NextResponse.json({ notifications, unreadCount })
  } catch {
    return NextResponse.json(
      { error: "Failed to load notifications" },
      { status: 500 }
    )
  }
}

// POST /api/notifications — create a notification
export async function POST(req) {
  try {
    const body = await req.json()
    const { userId, type, title, message, link, metadata } = body

    if (!userId || !type || !title || !message) {
      return NextResponse.json(
        { error: "userId, type, title, and message are required" },
        { status: 400 }
      )
    }

    const notification = await createNotification({
      userId,
      type,
      title,
      message,
      link,
      metadata,
    })

    return NextResponse.json(notification, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Failed to create notification" },
      { status: 500 }
    )
  }
}
