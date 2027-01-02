"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Notifications | Research Journal",
  description: "View and manage your notifications.",
  alternates: {
    canonical: "https://researchjournal.example/notifications",
  },
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // In a real app, userId comes from the session. For now, use a dev placeholder.
  const USER_ID = "dev-user"

  async function loadNotifications() {
    try {
      setLoading(true)
      setError("")
      const res = await fetch(
        `/api/notifications?userId=${USER_ID}&limit=50`
      )
      if (!res.ok) {
        throw new Error("Failed to load notifications")
      }
      const data = await res.json()
      setNotifications(data.notifications || [])
      setUnreadCount(data.unreadCount || 0)
    } catch {
      setError("Unable to load notifications. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  async function markRead(notificationId) {
    try {
      await fetch(
        `/api/notifications/${notificationId}?userId=${USER_ID}`,
        { method: "PATCH" }
      )
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId ? { ...n, read: true, readAt: new Date() } : n
        )
      )
      setUnreadCount((prev) => Math.max(0, prev - 1))
    } catch {
      // Ignore mark-read errors in dev
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadNotifications()
  }, [])

  const typeLabel = {
    editorial_decision: "Editorial Decision",
    review_assignment: "Review Assignment",
    submission_status: "Submission Status",
    payment: "Payment",
    system: "System",
  }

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
        {error && (
          <div className="rounded-md bg-red-50 border border-red-200 p-4 text-red-900 text-sm">
            {error}
          </div>
        )}

        {loading && (
          <div className="flex justify-center py-12">
            <p className="text-neutral-500">Loading notifications…</p>
          </div>
        )}

        {!loading && notifications.length === 0 && !error && (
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

        {!loading && notifications.length > 0 && (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`border-neutral-200 ${
                  !notification.read ? "bg-primary-50 border-primary-100" : ""
                }`}
                onClick={() => {
                  if (!notification.read) markRead(notification.id)
                  if (notification.link) {
                    window.location.href = notification.link
                  }
                }}
                style={{ cursor: "pointer" }}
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
