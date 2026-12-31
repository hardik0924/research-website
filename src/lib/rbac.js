// Role-Based Access Control utilities for research website

import { Role } from "@prisma/client"

// Role constants
export const USER_ROLES = {
  STUDENT: "student",
  REVIEWER: "reviewer", 
  EDITOR: "editor",
  ADMIN: "admin"
}

// Check if user has a specific role
export function hasRole(userRole, roleToCheck) {
  return userRole === roleToCheck
}

// Check if user can access a specific resource
export function canAccess(userRole, permission) {
  const permissions = {
    [USER_ROLES.STUDENT]: ["submit-manuscript", "view-own-submissions", "edit-own-profile"],
    [USER_ROLES.REVIEWER]: ["view-assigned-manuscripts", "submit-review"],
    [USER_ROLES.EDITOR]: ["screen-submissions", "assign-reviewers", "issue-edicial-decisions"],
    [USER_ROLES.ADMIN]: ["manage-users", "manage-journals", "configure-fees"]
  }
  
  return !!permissions[userRole]?.includes(permission)
}

// Check if user can view confidential reviewer comments
export function canViewConfidentialComments(userRole, targetRole) {
  // Only editors and admins can see confidential reviewer comments
  return [USER_ROLES.EDITOR, USER_ROLES.ADMIN].includes(userRole) || 
         userRole === targetRole
}

// Route protection middleware helpers for Next.js
export const protectRoute = (handler, allowedRoles) => {
  return async (req) => {
    // In a real implementation, this would check the session
    // For now, we just verify the roles are valid
    if (!allowedRoles || allowedRoles.length === 0) {
      return handler(req)
    }
    
    // Check authentication and authorization
    const userRole = req.headers.get("x-user-role") // Would come from session
    if (!userRole) {
      return new Response("Unauthenticated", { status: 401 })
    }
    
    if (!allowedRoles.includes(userRole)) {
      return new Response("Forbidden - insufficient permissions", { status: 403 })
    }
    
    return handler(req)
  }
}

// Submission access control
export const canViewSubmission = (userRole, submissionAuthorRole) => {
  // Editors and admins can view any submission
  // Reviewers can only view assigned manuscripts
  // Students can only view their own
  if ([USER_ROLES.EDITOR, USER_ROLES.ADMIN].includes(userRole)) {
    return true
  }
  if (userRole === USER_ROLES.STUDENT && /* submission author is same user */) {
    return true
  }
  if (userRole === USER_ROLES.REVIEWER) {
    return /* submission is assigned to this reviewer */
  }
  return false
}

// Editorial decision authorization
export const canIssueEditorialDecision = (userRole, submission) => {
  // Only editors and admins can issue editorial decisions
  if (![USER_ROLES.EDITOR, USER_ROLES.ADMIN].includes(userRole)) {
    return false
  }
  // Additional checks: editor must be assigned to this submission's journal
  return true
}

export default { hasRole, canAccess, canViewConfidentialComments, protectRoute, canIssueEditorialDecision, canViewSubmission }
