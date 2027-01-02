import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { listNotifications, markNotificationRead } from "@/lib/notifications"

export const metadata = {
  title: "Notifications | Research Journal",
  description: "View and manage your notifications.",
  alternates: {
    canonical: "https://researchjournal.example/notifications",
  },
}

const USER_ID = "dev-user"

const typeLabel = {
  editorial_decision: "Editorial Decision",
  review_assignment: "Review Assignment",
  submission_status: "Submission Status",
  payment: "Payment",
  system: "System",
}

async function markReadAction(formData) {
  "use server"
  const notificationId = formData.get("notificationId")
  await markNotificationRead({ notificationId, userId: USER_ID })
}

export default async function NotificationsPage() {
  const notifications = await listNotifications({ userId: USER_ID, limit: 50 })
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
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

      <main className="max-w-3xl mx-auto mt-8 p-4 space-y-6">
        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Card className="border-neutral-200 p-8 text-center">
              <p className="text-neutral-500 text-lg">
                No notifications yet.
              </p>
              <p className="text-neutral-400 text-sm mt-2">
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
                  !notification.read ? "bg-primary-50 border-primary-100" : ""
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-2">
                    <Badge
                      variant={notification.read ? "secondary" : "default"}
                      className={`text-xs ${
                        !notification.read ? "bg-primary-100 text-primary-900" : ""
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
                  <span className="text-xs text-neutral-400">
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
                      className="text-xs text-primary-600 hover:underline font-medium"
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

      <div className="mt-8 flex justify-end">
        <Link href="/" className="inline-flex items-center gap-2 text-primary-600 hover:underline text-sm font-medium">
          Return to Home
        </Link>
      </div>
    </div>
  )
}
