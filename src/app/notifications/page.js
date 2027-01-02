import Link from "next/link"
import { Suspense } from "react"
import { cookies, headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { getRequestActor } from "@/lib/request-actor"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Notifications | Research Journal",
  description: "View and manage your notifications.",
  robots: { index: false, follow: false },
}

const typeLabel = {
  editorial_decision: "Editorial Decision",
  review_assignment: "Review Assignment",
  submission_status: "Submission Status",
  payment: "Payment",
  system: "System",
}

async function getPageActor() {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()])
  return getRequestActor({ cookies: cookieStore, headers: new Headers(headerStore) })
}

async function markReadAction(formData) {
  "use server"
  const { actor, prisma, response } = await getPageActor()
  if (response) return
  const notificationId = formData.get("notificationId")
  if (typeof notificationId !== "string") return
  await prisma.notification.updateMany({
    where: { id: notificationId, userId: actor.id },
    data: { read: true, readAt: new Date() },
  })
  revalidatePath("/notifications")
}

export default function NotificationsPage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-3xl p-6">Loading notifications…</p>}>
      <PrivateNotifications />
    </Suspense>
  )
}

async function PrivateNotifications() {
  const { actor, prisma, response } = await getPageActor()
  if (response) {
    return <p className="mx-auto max-w-3xl p-6">{response.status === 401 ? "Sign in to view your notifications." : "Notifications are temporarily unavailable."}</p>
  }
  let notifications
  try {
    notifications = await prisma.notification.findMany({
      where: { userId: actor.id },
      select: { id: true, type: true, title: true, message: true, read: true, link: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    })
  } catch {
    return <p className="mx-auto max-w-3xl p-6" role="alert">Notifications are temporarily unavailable.</p>
  }
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="bg-background">
      <header className="border-b border-border bg-white px-5 py-12">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl font-bold">Notifications</h1>
            <p className="text-neutral-600 text-lg mt-2">
              Stay updated on editorial decisions, review assignments, and
              submission status changes.
            </p>
          </div>
          {unreadCount > 0 && (
            <Badge variant="error" className="text-sm">
              {unreadCount} unread
            </Badge>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-12 space-y-6">
        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Card className="border-neutral-200 p-8 text-center">
              <p className="text-neutral-500 text-lg">
                No notifications yet.
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Notifications for editorial decisions, review assignments, and
                submission status updates will appear here.
              </p>
            </Card>
          </div>
        )}

        {notifications.length > 0 && (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`border-neutral-200 ${
                  !notification.read ? "bg-accent-soft border-accent/30" : ""
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-2">
                    <Badge
                      variant={notification.read ? "secondary" : "default"}
                      className={`text-xs ${
                        !notification.read ? "bg-accent-soft text-accent" : ""
                      }`}
                    >
                      {typeLabel[notification.type] || notification.type}
                    </Badge>
                    {!notification.read && (
                      <Badge variant="error" className="text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(notification.createdAt).toLocaleString()}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-1">
                  {notification.title}
                </h3>
                <p className="text-neutral-600 text-sm mb-3">
                  {notification.message}
                </p>
                {notification.link && (
                  <p className="text-sm text-neutral-500 truncate max-w-full">
                    <span className="font-medium">Link:</span>{" "}
                    {notification.link}
                  </p>
                )}
                {!notification.read && (
                  <form action={markReadAction} className="mt-3" style={{ display: "inline" }}>
                    <input type="hidden" name="notificationId" value={notification.id} />
                    <button
                      type="submit"
                      className="text-xs text-accent hover:underline font-medium"
                    >
                      Mark as read
                    </button>
                  </form>
                )}
              </Card>
            ))}
          </div>
        )}
      </main>

      <div className="mx-auto max-w-3xl px-5 pb-12 flex justify-end">
        <Link href="/" className="inline-flex items-center gap-2 text-accent hover:underline text-sm font-medium">
          Return to Home
        </Link>
      </div>
    </div>
  )
}
