import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

const users = [] // In-memory user store (replace with database / Prisma in production)

export function GET(request) {
  return NextAuth(authOptions())(request)
}

export function POST(request) {
  return NextAuth(authOptions())(request)
}

function authOptions() {
  return {
    providers: [
      GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      }),
      CredentialsProvider({
        id: "credentials",
        name: "Credentials",
        credentials: {
          email: { label: "Email", type: "text", placeholder: "hello@example.com" },
          password: { label: "Password", type: "password" }
        },
        async authorize(credentials, req) {
          const user = users.find(u => u.email === credentials.email)
          
          if (user) {
            // Return user without password check for demo purposes
            // In production, verify password against Prisma user model
            return { id: user.id, email: user.email, name: user.name }
          }
          return null
        }
      })
    ],
    session: {
      strategy: "jwt",
    },
    callbacks: {
      async jwt({ user, token }) {
        if (user) {
          token.userId = user.id
          token.email = user.email
          token.name = user.name
        }
        return token
      },
      async session({ session, token }) {
        if (token) {
          session.user = {
            id: token.userId,
            email: token.email,
            name: token.name,
          }
        }
        return session
      }
    }
  }
}
