import CredentialsProvider from "next-auth/providers/credentials"
import { getPrisma } from "@/lib/prisma"
import { normalizeEmail, verifyPassword } from "@/lib/password"

export const authOptions = {
  // Google OAuth is intentionally deferred until account linking and identity
  // verification are implemented. A provider ID is not a database user ID.
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = normalizeEmail(credentials?.email)
        const password = credentials?.password
        if (!email || typeof password !== "string" || !password || Buffer.byteLength(password) > 256) {
          return null
        }
        try {
          const prisma = await getPrisma()
          if (!prisma) return null
          const user = await prisma.user.findUnique({
            where: { email },
            select: { id: true, email: true, name: true, passwordHash: true, role: { select: { name: true } } },
          })
          if (!(await verifyPassword(password, user?.passwordHash)) || !user?.role) return null
          return { id: user.id, email: user.email, name: user.name, role: user.role.name }
        } catch {
          // Database or hashing failures must never produce an authenticated session.
          return null
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: {
    signIn: "/auth/signin",
    newUser: "/auth/register",
  },
  callbacks: {
    async jwt({ user, token }) {
      if (user) {
        token.userId = user.id
        token.email = user.email
        token.name = user.name
        token.role = user.role
        token.authVersion = 2
      }
      return token
    },
    async session({ session, token }) {
      // Sessions issued by the previous password-bypass implementation are invalid.
      if (token.authVersion !== 2 || typeof token.userId !== "string") {
        return { ...session, user: undefined }
      }
      session.user = { id: token.userId, email: token.email, name: token.name, role: token.role }
      return session
    },
  },
}
