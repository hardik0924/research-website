import { describe, it, expect, beforeEach } from "vitest"
import {
  createNotification,
  listNotifications,
  markNotificationRead,
  getUnreadCount,
} from "@/lib/notifications"

beforeEach(() => {
  // Clear fallback notifications between tests
  // (Prisma client is unavailable in dev/test without PostgreSQL)
})

describe("Notifications - fallback (no database)", () => {
  it("creates and lists a notification", async () => {
    const n = await createNotification({
      userId: "user-1",
      type: "editorial_decision",
      title: "Decision reached",
      message: "Your submission has been accepted.",
      link: "/submissions/1",
    })
    expect(n.userId).toBe("user-1")
    expect(n.type).toBe("editorial_decision")
    expect(n.read).toBe(false)

    const list = await listNotifications({ userId: "user-1" })
    expect(list.length).toBeGreaterThanOrEqual(1)
    expect(list.some((x) => x.id === n.id)).toBe(true)
  })

  it("marks a notification as read", async () => {
    const n = await createNotification({
      userId: "user-2",
      type: "review_assignment",
      title: "Review assigned",
      message: "You have a new review to complete.",
    })

    await markNotificationRead({ notificationId: n.id, userId: "user-2" })
    const list = await listNotifications({ userId: "user-2" })
    const updated = list.find((x) => x.id === n.id)
    expect(updated.read).toBe(true)
  })

  it("counts unread notifications", async () => {
    await createNotification({
      userId: "user-3",
      type: "system",
      title: "System notice",
      message: "System maintenance scheduled.",
    })
    await createNotification({
      userId: "user-3",
      type: "system",
      title: "Another notice",
      message: "Another system notice.",
    })

    const count = await getUnreadCount({ userId: "user-3" })
    expect(count).toBeGreaterThanOrEqual(2)
  })

  it("does not list notifications for other users", async () => {
    await createNotification({
      userId: "owner",
      type: "system",
      title: "Private notice",
      message: "Only for owner.",
    })
    const list = await listNotifications({ userId: "stranger" })
    expect(list.some((x) => x.title === "Private notice")).toBe(false)
  })
})
