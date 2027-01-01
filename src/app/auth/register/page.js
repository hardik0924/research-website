/* eslint-disable react-hooks/rules-of-hook */
"use client"

import { useState } from "react"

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
    <div className="min-h-screen p-4 flex items-center justify-center">
      <div className="bg-white rounded-lg p-8 shadow-md max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        {error && <p className="text-red-600 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
            <input 
              id="email" 
              type="email" 
              email 
              required
              className="w-full border rounded p-2"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
            <input 
              id="name" 
              type="text" 
              required
              className="w-full border rounded p-2"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
            <input 
              id="password" 
              type="password" 
              required
              className="w-full border rounded p-2"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-green-600 text-white font-medium py-2 rounded hover:bg-green-700"
          >
            Register
          </button>
          <p className="text-center text-sm mt-4">
            Already have an account? <a href="/auth/signin" className="font underline">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  )
}
