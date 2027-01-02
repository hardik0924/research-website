// Authentication and authorization middleware for Next.js
// Uses advanced RBAC from src/lib/rbac with role hierarchy,
// granular CRUD permissions, and super admin support.

import {
  USER_ROLES,
  hasRole,
  hasPermission,
  canAccess,
  getManageableRoles as rbacGetManageableRoles,
  canAssignRole as rbacCanAssignRole,
} from "@/lib/rbac"

// Role constants (re-exported for backward compatibility)
export const ROLES = USER_ROLES

// Authorization checks - role-based (with hierarchy support)
export const withRole = (allowedRoles) => {
  return async (req) => {
    const { data: session } = await import("next-auth").getSession({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    })

    if (!session || !session.user) {
      const url = new URL("/auth/signin", req.url)
      return Response.redirect(url, 302)
    }

    // Check if user's role satisfies any of the allowed roles (with hierarchy)
    const userRole = session.user.role || USER_ROLES.STUDENT
    const hasAnyRole = allowedRoles.some((role) => hasRole(userRole, role))

    if (!hasAnyRole) {
      return new Response("Unauthorized - insufficient permissions", { status: 403 })
    }

    return null // Authorization passed
  }
}

// Permission-based authorization (granular CRUD per resource)
export const withPermission = (resource, action) => {
  return async (req) => {
    const { data: session } = await import("next-auth").getSession({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    })

    if (!session || !session.user) {
      const url = new URL("/auth/signin", req.url)
      return Response.redirect(url, 302)
    }

    const userRole = session.user.role || USER_ROLES.STUDENT
    const userId = session.user.id || "dev-user"
    const permission = `${resource}:${action}`

    if (!hasPermission(userRole, userId, permission)) {
      return new Response("Unauthorized - insufficient permissions", { status: 403 })
    }

    return null // Authorization passed
  }
}

// Specific role guards
export const isStudent = (userRole) => userRole === USER_ROLES.STUDENT
export const isReviewer = (userRole) => userRole === USER_ROLES.REVIEWER
export const isEditor = (userRole) => userRole === USER_ROLES.EDITOR
export const isAdmin = (userRole) => userRole === USER_ROLES.ADMIN
export const isSuperAdmin = (userRole) => userRole === USER_ROLES.SUPER_ADMIN

// Check if user can access a resource with CRUD action
export const withResourceAccess = (resource, action) => {
  return async (req) => {
    const { data: session } = await import("next-auth").getSession({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    })

    if (!session || !session.user) {
      const url = new URL("/auth/signin", req.url)
      return Response.redirect(url, 302)
    }

    const userRole = session.user.role || USER_ROLES.STUDENT
    const userId = session.user.id || "dev-user"

    if (!canAccess(userRole, userId, resource, action)) {
      return new Response("Unauthorized - insufficient permissions", { status: 403 })
    }

    return null // Authorization passed
  }
}

// Get all manageable roles for a given user role (for role assignment UIs)
export function getManageableRoles(userRole) {
  return rbacGetManageableRoles(userRole)
}

// Check if user can assign a target role
export function canAssignRole(userRole, userId, targetRole) {
  return rbacCanAssignRole(userRole, userId, targetRole)
}

export default withRole
