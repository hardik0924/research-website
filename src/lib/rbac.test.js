import { describe, it, expect } from "vitest"
import { canAccess, canViewConfidentialComments, USER_ROLES } from "@/lib/rbac"

describe("RBAC - canAccess", () => {
  it("allows students to submit manuscripts", () => {
    expect(canAccess(USER_ROLES.STUDENT, "submit-manuscript")).toBe(true)
  })

  it("denies students from screening submissions", () => {
    expect(canAccess(USER_ROLES.STUDENT, "screen-submissions")).toBe(false)
  })

  it("allows editors to screen submissions", () => {
    expect(canAccess(USER_ROLES.EDITOR, "screen-submissions")).toBe(true)
  })

  it("allows admins to configure fees", () => {
    expect(canAccess(USER_ROLES.ADMIN, "configure-fees")).toBe(true)
  })

  it("denies unknown roles", () => {
    expect(canAccess(null, "submit-manuscript")).toBe(false)
  })
})

describe("RBAC - canViewConfidentialComments", () => {
  it("allows editors to view confidential comments", () => {
    expect(canViewConfidentialComments(USER_ROLES.EDITOR, USER_ROLES.REVIEWER)).toBe(
      true
    )
  })

  it("allows admins to view confidential comments", () => {
    expect(canViewConfidentialComments(USER_ROLES.ADMIN, USER_ROLES.REVIEWER)).toBe(true)
  })

  it("denies reviewers from viewing confidential comments", () => {
    expect(
      canViewConfidentialComments(USER_ROLES.REVIEWER, USER_ROLES.REVIEWER)
    ).toBe(false)
  })

  it("denies students from viewing confidential comments", () => {
    expect(
      canViewConfidentialComments(USER_ROLES.STUDENT, USER_ROLES.REVIEWER)
    ).toBe(false)
  })
})
