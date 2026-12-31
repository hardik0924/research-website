// Authentication and authorization middleware for Next.js

import { withAuth } from "next-auth/middleware"

// Role definitions based on the platform requirements
export const ROLES = {
  STUDENT: "student",
  REVIEWER: "reviewer", 
  EDITOR: "editor",
  ADMIN: "admin"
}

// Authorization checks
export const withRole = (allowedRoles) => {
  return async (req) => {
    const { data: session } = await import("next-auth").getSession({
      req,
      secret: process.env.NEXTAUTH_SECRET
    })

    if (!session || !session.user) {
      const url = new URL("/auth/signin", req.url)
      return Response.redirect(url, 302)
    }

    // Check if user's role is in the allowed list
    const userRole = session.user.role
    if (!allowedRoles.includes(userRole)) {
      return new Response("Unauthorized - insufficient permissions", { status: 403 })
    }

    return null // Authorization passed
  }
}

// Specific role guards
export const isStudent = (userRole) => userRole === ROLES.STUDENT
export const isReviewer = (userRole) => userRole === ROLES.REVIEWER
export const isEditor = (userRole) => userRole === ROLES.EDITOR
export const isAdmin = (userRole) => userRole === ROLES.ADMIN

// Permission matrix for the research platform
export const PERMISSIONS = {
  // Students can
  [ROLES.STUDENT]: [
    "submit-manuscript",
    "view-own-submissions",
    "edit-own-profile",
    "withdraw-own-submission"
  ],
  
  // Reviewers can
  [ROLES.REVIEWER]: [
    "view-assigned-manuscripts",
    "submit-review",
    "declare-conflict-of-interest"
  ],
  
  // Editors can
  [ROLES.EDITOR]: [
    "screen-submissions",
    "assign-reviewers",
    "issue-edicial-decisions",
    "manage-reviewers",
    "view-confidential-reviewer-comments"
  ],
  
  // Administrators can
  [ROLES.ADMIN]: [
    "manage-users",
    "manage-journals",
    "configure-fees",
    "view-all-submissions",
    "manage-publications",
    "view-audit-logs"
  ]
}

// Cross-role restrictions (these are enforced server-side)
export const RESTRICTIONS = {
  // Reviewers cannot access unassigned manuscripts
  [ROLES.REVIEWER]: {
    cannotAccess: ["unassigned-manuscripts"],
    restrictionMessage: "You can only access manuscripts assigned to you."
  },
  
  // Students cannot access other students' private submissions
  [ROLES.STUDENT]: {
    cannotAccess: ["other-students-submissions"],
    restrictionMessage: "You can only view your own submissions."
  },
  
  // Reviewer confidential comments restriction
  [ROLES.REVIEWER]: {
    confidentialCommentsVisibleTo: [ROLES.EDITOR, ROLES.ADMIN]
  }
}

export default withRole
