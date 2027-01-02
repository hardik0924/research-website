// @vitest-environment node
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest"
import { hashPassword, normalizeEmail, verifyPassword } from "@/lib/password"
import { authOptions } from "@/auth/options"
import { POST as register } from "@/app/api/auth/register/route"
import { GET as listSubmissions, POST as createSubmission } from "@/app/api/submissions/route"
import * as notificationRoute from "@/app/api/notifications/route"
import { PATCH as markRead } from "@/app/api/notifications/[id]/route"
import { getPrisma } from "@/lib/prisma"
import { getToken } from "next-auth/jwt"

vi.mock("@/lib/prisma", () => ({ getPrisma: vi.fn() }))
vi.mock("next-auth/jwt", () => ({ getToken: vi.fn() }))

const password = "a-strong-example-password"
const request = (body, path = "/api/submissions") => new Request("http://localhost:3000" + path, {
  ...(body === undefined ? {} : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }),
})
let prisma
let actor
let hash

beforeEach(() => {
  vi.resetAllMocks()
  vi.stubEnv("NEXTAUTH_SECRET", "test-secret")
  actor = { id: "owner", role: { name: "student" } }
  prisma = {
    user: { findUnique: vi.fn().mockResolvedValue(actor), create: vi.fn() },
    role: { upsert: vi.fn().mockResolvedValue({ id: "student" }) },
    submission: { findMany: vi.fn().mockResolvedValue([]), create: vi.fn().mockResolvedValue({ id: "draft", status: "DRAFT" }) },
    journal: { findMany: vi.fn().mockResolvedValue([{ id: "configured-collection" }]) },
    category: { findFirst: vi.fn() },
    notification: { findMany: vi.fn().mockResolvedValue([]), count: vi.fn().mockResolvedValue(0), update: vi.fn() },
  }
  getPrisma.mockResolvedValue(prisma)
  getToken.mockResolvedValue({ authVersion: 2, userId: "owner", role: "admin" })
})

afterEach(() => vi.unstubAllEnvs())

describe("Password and authentication security", () => {
  it("normalizes email and rejects malformed addresses", () => {
    expect(normalizeEmail(" Alice@Example.com ")).toBe("alice@example.com")
    expect(normalizeEmail("invalid")).toBeNull()
  })

  it("uses distinct salted hashes and rejects wrong or plaintext credentials", async () => {
    hash = await hashPassword(password)
    expect(await hashPassword(password)).not.toBe(hash)
    expect(hash).not.toContain(password)
    expect(await verifyPassword(password, hash)).toBe(true)
    expect(await verifyPassword("incorrect", hash)).toBe(false)
    expect(await verifyPassword(password, password)).toBe(false)
    expect(await verifyPassword(password, "scrypt-v1$invalid")).toBe(false)
  }, 15000)

  it("registration stores only the hash and assigns the student role", async () => {
    prisma.user.findUnique.mockResolvedValue(null)
    prisma.user.create.mockResolvedValue({ id: "new-id", email: "alice@example.com", name: "Alice", role: { name: "student" } })
    const res = await register(request({ email: " Alice@Example.com ", name: "Alice", password, role: "admin" }))
    expect(res.status).toBe(201)
    const data = prisma.user.create.mock.calls[0][0].data
    expect(data.roleId).toBe("student")
    expect(data.email).toBe("alice@example.com")
    expect(data.passwordHash).not.toBe(password)
    expect(await verifyPassword(password, data.passwordHash)).toBe(true)
    expect(await res.json()).not.toHaveProperty("passwordHash")
  }, 15000)

  it("rejects short passwords without touching the database", async () => {
    const res = await register(request({ email: "alice@example.com", name: "Alice", password: "short" }))
    expect(res.status).toBe(400)
    expect(getPrisma).not.toHaveBeenCalled()
  })

  it("authenticates only a verified password and rejects database outages", async () => {
    const authorize = authOptions.providers[0].options.authorize
    hash = await hashPassword(password)
    prisma.user.findUnique.mockResolvedValue({ ...actor, email: "alice@example.com", passwordHash: hash })
    expect((await authorize({ email: "alice@example.com", password })).id).toBe("owner")
    expect(await authorize({ email: "alice@example.com", password: "wrong" })).toBeNull()
    prisma.user.findUnique.mockResolvedValue({ ...actor, passwordHash: password })
    expect(await authorize({ email: "alice@example.com", password })).toBeNull()
    getPrisma.mockResolvedValue(null)
    expect(await authorize({ email: "alice@example.com", password })).toBeNull()
  }, 15000)

  it("does not expose pre-fix sessions as authenticated", async () => {
    const session = await authOptions.callbacks.session({ session: { user: { email: "test@example.com" } }, token: { userId: "owner" } })
    expect(session.user).toBeUndefined()
  })
})

describe("Private publication APIs", () => {
  it("rejects anonymous and pre-fix JWT requests without accessing the DB", async () => {
    getToken.mockResolvedValue(null)
    expect((await listSubmissions(request())).status).toBe(401)
    expect((await notificationRoute.GET(request())).status).toBe(401)
    getToken.mockResolvedValue({ userId: "owner" })
    expect((await createSubmission(request({ title: "T", abstract: "A" }))).status).toBe(401)
    expect(getPrisma).not.toHaveBeenCalled()
  })

  it("uses the current database role and selects only authorized metadata", async () => {
    const res = await listSubmissions(request())
    expect(res.status).toBe(200)
    expect(res.headers.get("cache-control")).toBe("private, no-store")
    const args = prisma.submission.findMany.mock.calls[0][0]
    expect(args.where).toEqual({ studentId: "owner" })
    expect(args.select).not.toHaveProperty("student")
    expect(args.select).not.toHaveProperty("manuscriptPath")
    expect(args.select).not.toHaveProperty("passwordHash")
  })

  it("only lists reviewer assignments and excludes declined assignments", async () => {
    actor.role.name = "reviewer"
    await listSubmissions(request())
    const where = prisma.submission.findMany.mock.calls[0][0].where
    expect(where.reviewAssignments.some.reviewer.userId).toBe("owner")
    expect(where.reviewAssignments.some.status.in).not.toContain("declined")
  })

  it("ignores client-supplied identity, collection, payment and file path", async () => {
    const res = await createSubmission(request({
      title: "Research title", abstract: "Research abstract", keywords: ["AI", " AI "],
      studentId: "victim", journalId: "other", manuscriptPath: "/secret",
      status: "PUBLISHED", payment: { status: "completed" },
    }))
    expect(res.status).toBe(201)
    expect(prisma.submission.create.mock.calls[0][0].data).toMatchObject({
      studentId: "owner", journalId: "configured-collection", manuscriptPath: "", status: "DRAFT", keywords: ["AI"],
    })
    expect(prisma.submission.create.mock.calls[0][0].data).not.toHaveProperty("payment")
  })

  it("rejects category IDs from other collections", async () => {
    prisma.category.findFirst.mockResolvedValue(null)
    const res = await createSubmission(request({ title: "Title", abstract: "Abstract", categoryId: "other" }))
    expect(res.status).toBe(400)
    expect(prisma.submission.create).not.toHaveBeenCalled()
  })

  it("never creates a draft without a configured collection", async () => {
    prisma.journal.findMany.mockResolvedValue([])
    expect((await createSubmission(request({ title: "Title", abstract: "Abstract" }))).status).toBe(503)
    expect(prisma.submission.create).not.toHaveBeenCalled()
  })

  it("uses session owner rather than query ID for private notifications", async () => {
    const res = await notificationRoute.GET(request(undefined, "/api/notifications?userId=victim&limit=900"))
    expect(res.status).toBe(200)
    expect(prisma.notification.findMany.mock.calls[0][0]).toMatchObject({ where: { userId: "owner" }, take: 100 })
    expect(notificationRoute.POST).toBeUndefined()
  })

  it("cannot mark a different author's notification as read", async () => {
    prisma.notification.update.mockRejectedValue({ code: "P2025" })
    const res = await markRead(request(undefined, "/api/notifications/id?userId=victim"), { params: Promise.resolve({ id: "victim-notification" }) })
    expect(res.status).toBe(404)
    expect(prisma.notification.update.mock.calls[0][0].where).toEqual({ id: "victim-notification", userId: "owner" })
  })

  it("fails closed if database or session secret is missing", async () => {
    getPrisma.mockResolvedValue(null)
    expect((await listSubmissions(request())).status).toBe(503)
    vi.stubEnv("NEXTAUTH_SECRET", "")
    vi.stubEnv("AUTH_SECRET", "")
    expect((await listSubmissions(request())).status).toBe(503)
  })
})
