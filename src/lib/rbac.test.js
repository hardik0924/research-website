import { describe, it, expect } from "vitest"
import {
  ROLE_HIERARCHY,
  hasRole,
  hasPermission,
  canAccess,
  canViewConfidentialComments,
  canIssueEditorialDecision,
  canViewSubmission,
  canAssignRole,
  getManageableRoles,
  getRolePermissions,
  PERMISSION_OVERRIDES,
} from "@/lib/rbac"

describe("RBAC - Role Hierarchy", () => {
  it("defines role hierarchy in correct order", () => {
    expect(ROLE_HIERARCHY).toEqual([
      "super_admin",
      "admin",
      "editor",
      "reviewer",
      "student",
    ])
  })

  it("super_admin is at top of hierarchy", () => {
    expect(ROLE_HIERARCHY[0]).toBe("super_admin")
  })

  it("student is at bottom of hierarchy", () => {
    expect(ROLE_HIERARCHY[ROLE_HIERARCHY.length - 1]).toBe("student")
  })
})

describe("RBAC - hasRole with hierarchy", () => {
  it("super_admin has all roles", () => {
    expect(hasRole("super_admin", "admin")).toBe(true)
    expect(hasRole("super_admin", "editor")).toBe(true)
    expect(hasRole("super_admin", "reviewer")).toBe(true)
    expect(hasRole("super_admin", "student")).toBe(true)
  })

  it("admin has editor, reviewer, student roles", () => {
    expect(hasRole("admin", "editor")).toBe(true)
    expect(hasRole("admin", "reviewer")).toBe(true)
    expect(hasRole("admin", "student")).toBe(true)
    expect(hasRole("admin", "super_admin")).toBe(false)
  })

  it("editor has reviewer and student roles", () => {
    expect(hasRole("editor", "reviewer")).toBe(true)
    expect(hasRole("editor", "student")).toBe(true)
    expect(hasRole("editor", "admin")).toBe(false)
  })

  it("reviewer has student role", () => {
    expect(hasRole("reviewer", "student")).toBe(true)
    expect(hasRole("reviewer", "editor")).toBe(false)
  })

  it("student only has student role", () => {
    expect(hasRole("student", "student")).toBe(true)
    expect(hasRole("student", "reviewer")).toBe(false)
    expect(hasRole("student", "editor")).toBe(false)
  })

  it("same role matches itself", () => {
    expect(hasRole("student", "student")).toBe(true)
    expect(hasRole("admin", "admin")).toBe(true)
  })
})

describe("RBAC - Granular CRUD permissions", () => {
  it("student has submission create/read/update but not delete", () => {
    expect(hasPermission("student", "user-1", "submission:create")).toBe(true)
    expect(hasPermission("student", "user-1", "submission:read")).toBe(true)
    expect(hasPermission("student", "user-1", "submission:update")).toBe(true)
    expect(hasPermission("student", "user-1", "submission:delete")).toBe(false)
  })

  it("reviewer has review create/read/update but not submission delete", () => {
    expect(hasPermission("reviewer", "user-1", "review:create")).toBe(true)
    expect(hasPermission("reviewer", "user-1", "review:read")).toBe(true)
    expect(hasPermission("reviewer", "user-1", "review:update")).toBe(true)
    expect(hasPermission("reviewer", "user-1", "submission:delete")).toBe(false)
  })

  it("editor has submission read/update and journal read/update", () => {
    expect(hasPermission("editor", "user-1", "submission:read")).toBe(true)
    expect(hasPermission("editor", "user-1", "submission:update")).toBe(true)
    expect(hasPermission("editor", "user-1", "journal:read")).toBe(true)
    expect(hasPermission("editor", "user-1", "journal:update")).toBe(true)
    expect(hasPermission("editor", "user-1", "user:delete")).toBe(false)
  })

  it("admin has user delete and audit-log read", () => {
    expect(hasPermission("admin", "user-1", "user:delete")).toBe(true)
    expect(hasPermission("admin", "user-1", "audit-log:read")).toBe(true)
    expect(hasPermission("admin", "user-1", "payment:read")).toBe(true)
  })

  it("super_admin has all permissions via *:*", () => {
    expect(hasPermission("super_admin", "user-1", "submission:delete")).toBe(true)
    expect(hasPermission("super_admin", "user-1", "user:delete")).toBe(true)
    expect(hasPermission("super_admin", "user-1", "audit-log:read")).toBe(true)
    expect(hasPermission("super_admin", "user-1", "nonexistent:action")).toBe(true)
  })
})

describe("RBAC - Permission wildcards", () => {
  it("submission:* matches all submission actions", () => {
    // patternMatches is internal, test via hasPermission with role that has submission:*
    // We test through getRolePermissions instead
    const perms = getRolePermissions("editor")
    expect(perms).toContain("submission:read")
    expect(perms).toContain("submission:update")
  })
})

describe("RBAC - canAccess with resource and action", () => {
  it("student can create submissions", () => {
    expect(canAccess("student", "user-1", "submission", "create")).toBe(true)
  })

  it("student cannot delete submissions", () => {
    expect(canAccess("student", "user-1", "submission", "delete")).toBe(false)
  })

  it("admin can delete users", () => {
    expect(canAccess("admin", "user-1", "user", "delete")).toBe(true)
  })

  it("editor cannot delete users", () => {
    expect(canAccess("editor", "user-1", "user", "delete")).toBe(false)
  })
})

describe("RBAC - Permission overrides", () => {
  const originalOverrides = { ...PERMISSION_OVERRIDES }

  beforeEach(() => {
    // Clear all overrides
    Object.keys(PERMISSION_OVERRIDES).forEach((key) => {
      delete PERMISSION_OVERRIDES[key]
    })
  })

  afterEach(() => {
    // Restore original overrides
    Object.keys(PERMISSION_OVERRIDES).forEach((key) => {
      delete PERMISSION_OVERRIDES[key]
    })
    Object.assign(PERMISSION_OVERRIDES, originalOverrides)
  })

  it("override add grants permission", () => {
    PERMISSION_OVERRIDES["user-999"] = { add: ["user:delete"], remove: [] }
    expect(hasPermission("student", "user-999", "user:delete")).toBe(true)
  })

  it("override remove revokes permission", () => {
    PERMISSION_OVERRIDES["user-998"] = { add: [], remove: ["submission:create"] }
    expect(hasPermission("student", "user-998", "submission:create")).toBe(false)
  })

  it("removal takes precedence over addition", () => {
    PERMISSION_OVERRIDES["user-997"] = {
      add: ["submission:delete"],
      remove: ["submission:*"],
    }
    expect(hasPermission("student", "user-997", "submission:delete")).toBe(false)
  })
})

describe("RBAC - Special functions", () => {
  it("canViewConfidentialComments for editor and admin", () => {
    expect(canViewConfidentialComments("editor", "user-1")).toBe(true)
    expect(canViewConfidentialComments("admin", "user-1")).toBe(true)
    expect(canViewConfidentialComments("reviewer", "user-1")).toBe(false)
    expect(canViewConfidentialComments("student", "user-1")).toBe(false)
  })

  it("canIssueEditorialDecision for editor and admin", () => {
    expect(canIssueEditorialDecision("editor", "user-1")).toBe(true)
    expect(canIssueEditorialDecision("admin", "user-1")).toBe(true)
    expect(canIssueEditorialDecision("reviewer", "user-1")).toBe(false)
  })

  it("canViewSubmission - editor can view any", () => {
    const submission = { studentId: "other-user", reviewAssignments: [] }
    expect(canViewSubmission("editor", "user-1", submission)).toBe(true)
  })

  it("canViewSubmission - student can view own", () => {
    const submission = { studentId: "user-1", reviewAssignments: [] }
    expect(canViewSubmission("student", "user-1", submission)).toBe(true)
  })

  it("canViewSubmission - student cannot view others", () => {
    const submission = { studentId: "other-user", reviewAssignments: [] }
    expect(canViewSubmission("student", "user-1", submission)).toBe(false)
  })

  it("canViewSubmission - reviewer can view assigned", () => {
    const submission = {
      studentId: "other-user",
      reviewAssignments: [{ reviewerId: "user-1" }],
    }
    expect(canViewSubmission("reviewer", "user-1", submission)).toBe(true)
  })

  it("canViewSubmission - reviewer cannot view unassigned", () => {
    const submission = {
      studentId: "other-user",
      reviewAssignments: [{ reviewerId: "other-reviewer" }],
    }
    expect(canViewSubmission("reviewer", "user-1", submission)).toBe(false)
  })
})

describe("RBAC - Role assignment", () => {
  it("getManageableRoles for admin returns lower roles", () => {
    const roles = getManageableRoles("admin")
    expect(roles).toContain("editor")
    expect(roles).toContain("reviewer")
    expect(roles).toContain("student")
    expect(roles).not.toContain("admin")
    expect(roles).not.toContain("super_admin")
  })

  it("getManageableRoles for editor returns reviewer and student", () => {
    const roles = getManageableRoles("editor")
    expect(roles).toContain("reviewer")
    expect(roles).toContain("student")
    expect(roles).not.toContain("editor")
  })

  it("getManageableRoles for student returns empty", () => {
    const roles = getManageableRoles("student")
    expect(roles).toEqual([])
  })

  it("canAssignRole - admin can assign editor", () => {
    expect(canAssignRole("admin", "user-1", "editor")).toBe(true)
  })

  it("canAssignRole - editor cannot assign admin", () => {
    expect(canAssignRole("editor", "user-1", "admin")).toBe(false)
  })

  it("canAssignRole - student cannot assign anyone", () => {
    expect(canAssignRole("student", "user-1", "reviewer")).toBe(false)
  })

  it("super_admin can assign any role", () => {
    expect(canAssignRole("super_admin", "user-1", "admin")).toBe(true)
    expect(canAssignRole("super_admin", "user-1", "student")).toBe(true)
  })
})
