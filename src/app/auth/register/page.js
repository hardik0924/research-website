"use client"

import Link from "next/link"
import { useState } from "react"

const fieldClass =
  "block w-full rounded-sm border border-border bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
const labelClass = "mb-1.5 block text-sm font-medium text-foreground"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || "Registration failed")
        return
      }
      window.location.href = "/auth/signin"
    } catch {
      setError("Registration error. Please try again.")
    }
  }

  return (
    <main className="mx-auto max-w-md px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Create an account
      </h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Register to submit manuscripts and follow their progress.
      </p>

      {error && (
        <p
          role="alert"
          className="mt-6 border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            required
            className={fieldClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            aria-describedby="password-help"
            required
            className={fieldClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p id="password-help" className="mt-2 text-sm text-muted-foreground">Use at least 12 characters.</p>
        </div>
        <button
          type="submit"
          className="w-full rounded-sm bg-accent px-6 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
        >
          Register
        </button>
      </form>

      <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/auth/signin"
          className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
        >
          Sign in
        </Link>
      </p>
    </main>
  )
}
