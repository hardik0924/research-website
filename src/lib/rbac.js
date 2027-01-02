// Advanced Role-Based Access Control utilities for research website
// Extends basic RBAC with role hierarchy, granular CRUD permissions,
// permission overrides, and super admin role.

// Role hierarchy: higher roles inherit all permissions from lower roles
// Order matters: index 0 = highest privilege
export const ROLE_HIERARCHY = [
  "super_admin",
  "admin",
  "editor",
  "reviewer",
  "student",
]

export const USER_ROLES = {
  SUPER_ADMIN: "super_admin",
  STUDENT: "student",
  REVIEWER: "reviewer",
  EDITOR: "editor",
  ADMIN: "admin",
}

// Granular permission flags per role (CRUD per resource)
// Format: "resource:action"
// Resources: submission, user, journal, review, payment, publication, audit-log
// Actions: create, read, update, delete
export const ROLE_PERMISSIONS = {
  [USER_ROLES.STUDENT]: [
    "submission:create",
    "submission:read",
    "submission:update",
    "user:read",
    "user:update",
  ],
  [USER_ROLES.REVIEWER]: [
    "submission:read",
    "review:create",
    "review:read",
    "review:update",
  ],
  [USER_ROLES.EDITOR]: [
    "submission:read",
    "submission:update",
    "review:read",
    "user:read",
    "journal:read",
    "journal:update",
    "publication:read",
    "publication:update",
  ],
  [USER_ROLES.ADMIN]: [
    "user:read",
    "user:update",
    "user:delete",
    "journal:read",
    "journal:update",
    "submission:read",
    "submission:update",
    "payment:read",
    "publication:read",
    "publication:update",
    "audit-log:read",
  ],
  [USER_ROLES.SUPER_ADMIN]: ["*:*"], // All permissions
}

// Permission overrides per user (for individual exceptions)
// Format: { userId: { add: ["permission"], remove: ["permission"] } }
// This is typically stored in the database, but kept here for reference.
// Example: overrides = { "user-123": { add: ["user:delete"], remove: ["submission:delete"] } }
export const PERMISSION_OVERRIDES = {}

// Get all permissions for a role, including inherited permissions from lower roles
export function getRolePermissions(role) {
  const roleIndex = ROLE_HIERARCHY.indexOf(role)
  if (roleIndex === -1) {
    return []
  }

  // Collect permissions from this role and all lower roles in hierarchy
  const permissions = new Set()
  for (let i = roleIndex; i < ROLE_HIERARCHY.length; i++) {
    const rolePerms = ROLE_PERMISSIONS[ROLE_HIERARCHY[i]] || []
    for (const perm of rolePerms) {
      permissions.add(perm)
    }
  }

  return Array.from(permissions)
}

// Check if a permission matches a granular permission string
// Supports wildcards: "submission:*" matches "submission:create", "submission:read", etc.
// "*:*" matches everything
function permissionMatches(pattern, permission) {
  if (pattern === "*:*") return true

  const [patternResource, patternAction] = pattern.split(":")
  const [permResource, permAction] = permission.split(":")

  const resourceMatch = patternResource === "*" || patternResource === permResource
  const actionMatch = patternAction === "*" || patternAction === permAction

  return resourceMatch && actionMatch
}

// Check if user has a specific permission, considering role hierarchy and overrides
export function hasPermission(userRole, userId, permission) {
  // Super admin has all permissions
  if (userRole === USER_ROLES.SUPER_ADMIN) {
    return true
  }

  // Get role-based permissions (including inherited from lower roles)
  const rolePermissions = getRolePermissions(userRole)

  // Check if any role permission matches the requested permission
  const hasRolePermission = rolePermissions.some((p) => permissionMatches(p, permission))

  // Check for permission overrides (removals take precedence over additions)
  const override = PERMISSION_OVERRIDES[userId]
  if (override) {
    // Check removals first - removals always deny
    const removals = override.remove || []
    const isRemoved = removals.some((p) => permissionMatches(p, permission))
    if (isRemoved) {
      return false
    }

    // Check additions - additions can grant permission even if role doesn't have it
    const additions = override.add || []
    const isAdded = additions.some((p) => permissionMatches(p, permission))
    if (isAdded) {
      return true
    }
  }

  // If no override adds it, fall back to role-based permission
  return hasRolePermission
}

// Check if user has a specific role (considering hierarchy)
export function hasRole(userRole, roleToCheck) {
  if (userRole === USER_ROLES.SUPER_ADMIN) {
    return true
  }
  if (userRole === roleToCheck) {
    return true
  }

  // Check if userRole is higher in hierarchy than roleToCheck
  const userIndex = ROLE_HIERARCHY.indexOf(userRole)
  const targetIndex = ROLE_HIERARCHY.indexOf(roleToCheck)

  if (userIndex === -1 || targetIndex === -1) {
    return false
  }

  // Lower index = higher privilege
  return userIndex <= targetIndex
}

// Check if user can access a specific resource with CRUD action
export function canAccess(userRole, userId, resource, action) {
  const permission = `${resource}:${action}`
  return hasPermission(userRole, userId, permission)
}

// Check if user can view confidential reviewer comments
export function canViewConfidentialComments(userRole) {
  // Only editors, admins, and super admins can see confidential reviewer comments
  return [
    USER_ROLES.EDITOR,
    USER_ROLES.ADMIN,
    USER_ROLES.SUPER_ADMIN,
  ].includes(userRole)
}

// Check if user can issue editorial decisions
export function canIssueEditorialDecision(userRole) {
  // Only editors, admins, and super admins can issue editorial decisions
  return [
    USER_ROLES.EDITOR,
    USER_ROLES.ADMIN,
    USER_ROLES.SUPER_ADMIN,
  ].includes(userRole)
}

// Check if user can view a submission
export function canViewSubmission(userRole, userId, submission) {
  // Super admin, admins, and editors can view any submission
  if (
    [USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.EDITOR].includes(
      userRole
    )
  ) {
    return true
  }

  // Students can view their own submissions
  if (userRole === USER_ROLES.STUDENT && submission.studentId === userId) {
    return true
  }

  // Reviewers can view assigned submissions
  if (userRole === USER_ROLES.REVIEWER) {
    return submission.reviewAssignments?.some(
      (a) => a.reviewerId === userId || a.reviewer?.userId === userId
    )
  }

  return false
}

// Route protection middleware with granular permission checking
export const protectRoute = (handler, allowedRolesOrPermission) => {
  return async (req) => {
    // Determine if we're checking roles or a specific permission
    const isPermissionCheck =
      allowedRolesOrPermission &&
      typeof allowedRolesOrPermission === "string" &&
      allowedRolesOrPermission.includes(":")

    if (isPermissionCheck) {
      // Permission-based check
      const userId = req.headers.get("x-user-id") || "dev-user"
      const userRole = req.headers.get("x-user-role") || USER_ROLES.STUDENT

      if (!hasPermission(userRole, userId, allowedRolesOrPermission)) {
        return new Response("Forbidden - insufficient permissions", { status: 403 })
      }
    } else {
      // Role-based check (backward compatible)
      const allowedRoles = Array.isArray(allowedRolesOrPermission)
        ? allowedRolesOrPermission
        : [allowedRolesOrPermission]

      if (!allowedRoles || allowedRoles.length === 0) {
        return handler(req)
      }

      const userRole = req.headers.get("x-user-role") || USER_ROLES.STUDENT
      if (!userRole) {
        return new Response("Unauthenticated", { status: 401 })
      }

      const hasAnyRole = allowedRoles.some((role) => hasRole(userRole, role))
      if (!hasAnyRole) {
        return new Response("Forbidden - insufficient permissions", { status: 403 })
      }
    }

    return handler(req)
  }
}

// Get all roles that a user's role can manage (lower in hierarchy)
export function getManageableRoles(userRole) {
  const userIndex = ROLE_HIERARCHY.indexOf(userRole)
  if (userIndex === -1) {
    return []
  }

  // Can manage roles below in hierarchy
  return ROLE_HIERARCHY.slice(userIndex + 1)
}

// Check if user can assign a target role
export function canAssignRole(userRole, userId, targetRole) {
  // Only roles at or above admin can assign roles
  if (!hasPermission(userRole, userId, "user:update")) {
    return false
  }

  const manageableRoles = getManageableRoles(userRole)
  return manageableRoles.includes(targetRole)
}

// Get role description
export function getRoleDescription(role) {
  const descriptions = {
    [USER_ROLES.SUPER_ADMIN]: "Super Administrator - full system access with all permissions",
    [USER_ROLES.ADMIN]: "Administrator - manage users, journals, and system configuration",
    [USER_ROLES.EDITOR]: "Editor - screen submissions, assign reviewers, issue decisions",
    [USER_ROLES.REVIEWER]: "Reviewer - review assigned manuscripts and submit reports",
    [USER_ROLES.STUDENT]: "Student/Author - submit and manage own manuscripts",
  }
  return descriptions[role] || role
}

export default {
  USER_ROLES,
  ROLE_HIERARCHY,
  ROLE_PERMISSIONS,
  PERMISSION_OVERRIDES,
  getRolePermissions,
  permissionMatches,
  hasPermission,
  hasRole,
  canAccess,
  canViewConfidentialComments,
  canIssueEditorialDecision,
  canViewSubmission,
  protectRoute,
  getManageableRoles,
  canAssignRole,
  getRoleDescription,
}
