import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth({
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
  callbacks: {
    authorized: ({ token, req }) => {
      const { pathname } = new URL(req.url)

      // Public routes — always allowed
      if (
        pathname === "/" ||
        pathname.startsWith("/auth") ||
        pathname.startsWith("/api") ||
        pathname.startsWith("/public")
      ) {
        return true
      }

      // Protected routes require a session
      if (!token || token.authVersion !== 2) {
        return false
      }

      // Role-based route restrictions
      const role = token.role as string

      if (pathname.startsWith("/dashboard/student") && role !== "student") {
        return false
      }
      if (pathname.startsWith("/dashboard/reviewer") && role !== "reviewer") {
        return false
      }
      if (pathname.startsWith("/dashboard/editor") && role !== "editor") {
        return false
      }
      if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
        return false
      }

      return true
    },
  },
})

export const config = {
  matcher: ["/dashboard/:path*", "/submissions/:path*", "/admin/:path*", "/notifications/:path*"],
}
