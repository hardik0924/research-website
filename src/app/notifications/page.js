import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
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
    <>
      <PageHeader
        title="Notifications"
        description="Updates on editorial decisions, review assignments, and submission status changes."
      />

      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        {unreadCount > 0 && (
          <p className="mb-6 flex items-center gap-3 text-sm text-muted-foreground">
            <Badge variant="error">{unreadCount} unread</Badge>
          </p>
        )}

        {notifications.length === 0 && (
          <div className="border-y border-border py-12">
            <p className="font-serif text-xl font-bold text-foreground">
              No notifications yet
            </p>
            <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
              Notifications for editorial decisions, review assignments, and
              submission status updates will appear here.
            </p>
          </div>
        )}

        {notifications.length > 0 && (
          <ul className="divide-y divide-border border-y border-border">
            {notifications.map((notification) => (
              <li
                key={notification.id}
                className={
                  notification.read ? "py-6" : "-mx-4 bg-accent-soft px-4 py-6"
                }
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={notification.read ? "secondary" : "default"}>
                      {typeLabel[notification.type] || notification.type}
                    </Badge>
                    {!notification.read && <Badge variant="error">New</Badge>}
                  </div>
                  <time
                    dateTime={new Date(notification.createdAt).toISOString()}
                    className="text-sm text-muted-foreground"
                  >
                    {new Date(notification.createdAt).toLocaleString()}
                  </time>
                </div>
                <h2 className="mt-3 font-serif text-xl font-bold text-foreground">
                  {notification.title}
                </h2>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {notification.message}
                </p>
                {notification.link && (
                  <p className="mt-3 max-w-full truncate text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Link:</span>{" "}
                    {notification.link}
                  </p>
                )}
                {!notification.read && (
                  <form action={markReadAction} className="mt-4">
                    <input
                      type="hidden"
                      name="notificationId"
                      value={notification.id}
                    />
                    <button
                      type="submit"
                      className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                    >
                      Mark as read
                    </button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-10 border-t border-border pt-6">
          <Link
            href="/"
            className="text-base font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            Return to home
          </Link>
        </p>
      </main>
    </>
  )
}
