import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import { getPrisma } from "@/lib/prisma"

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }
        const prisma = await getPrisma()
        if (!prisma) {
          // Prisma client not generated (requires PostgreSQL). Fallback for dev.
          return {
            id: "dev-user",
            email: credentials.email,
            name: credentials.email,
            role: "student",
          }
        }
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          include: { role: true },
        })
        if (!user) {
          return null
        }
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role?.name || "student",
        }
      },
    }),
  ],
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
    error: "/auth/error",
    newUser: "/auth/register",
  },
  callbacks: {
    async jwt({ user, token }) {
      if (user) {
        token.userId = user.id
        token.email = user.email
        token.name = user.name
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.userId,
          email: token.email,
          name: token.name,
          role: token.role,
        }
      }
      return session
    },
  },
}

export default NextAuth(authOptions)
