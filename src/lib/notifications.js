// Notification utility for the research publishing platform
// Sends in-app notifications and (optionally) email notifications.
// Gracefully degrades when the Prisma client / database is unavailable.

let PrismaClient = null
try {
// eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaClient: PC } = require("@prisma/client")
  PrismaClient = PC
} catch {
  // Prisma client not generated (requires PostgreSQL). Fallback below.
}

const globalForPrisma = globalThis

export const prisma =
  globalForPrisma.prisma ||
  (PrismaClient
    ? new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["error"] : [],
      })
    : null)

if (process.env.NODE_ENV !== "development" && prisma) {
  globalForPrisma.prisma = prisma
}

// In-memory fallback store used when the database is unavailable.
const fallbackNotifications = []

// Create an in-app notification for a user.
export async function createNotification({
  userId,
  type,
  title,
  message,
  link,
  metadata,
}) {
  if (prisma) {
    return prisma.notification.create({
      data: {
        userId,
        type,
        title,
        message,
        link,
        metadata: metadata || {},
      },
    })
  }
  const notification = {
    id: `fallback-${Date.now()}`,
    userId,
    type,
    title,
    message,
    read: false,
    link,
    metadata: metadata || {},
    createdAt: new Date(),
    readAt: null,
  }
  fallbackNotifications.push(notification)
  return notification
}

// List notifications for a user, newest first.
export async function listNotifications({ userId, limit = 50 }) {
  if (prisma) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: limit,
    })
  }
  return fallbackNotifications
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit)
}

// Mark a notification as read.
export async function markNotificationRead({ notificationId, userId }) {
  if (prisma) {
    return prisma.notification.update({
      where: { id: notificationId },
      data: { read: true, readAt: new Date() },
    })
  }
  const n = fallbackNotifications.find(
    (x) => x.id === notificationId && x.userId === userId
  )
  if (n) {
    n.read = true
    n.readAt = new Date()
  }
  return n
}

// Get unread notification count for a user.
export async function getUnreadCount({ userId }) {
  if (prisma) {
    return prisma.notification.count({ where: { userId, read: false } })
  }
  return fallbackNotifications.filter(
    (n) => n.userId === userId && !n.read
  ).length
}

// Send an email notification (placeholder — wire to Resend/SMTP in production).
export async function sendEmailNotification({ to, subject, body }) {
  if (!to) {
    return { success: false, error: "Missing recipient" }
  }
  // In production, integrate with Resend / SMTP here.
  // For development, log to console so no real email is sent.
  if (process.env.NODE_ENV === "development") {
    console.log("[dev email] To:", to, "| Subject:", subject, "| Body:", body)
    return { success: true, dev: true }
  }
  return { success: false, error: "Email provider not configured" }
}
