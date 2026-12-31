/* eslint-disable react-hooks/rules-of-hook */
"use client"

import { signIn } from "next-auth/react"
import { useState } from "react"

export default function SignInPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const result = await signIn("credentials", { 
        email, 
        password,
        redirect: false 
      })
      if (result.error) {
        setError(result.error)
      } else {
        window.location.href = "/"
      }
    } catch (error) {
      setError("Authentication error. Please try again.")
    }
  }

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <div className="bg-white rounded-lg p-8 shadow-md max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">Sign In</h2>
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
            className="w-full bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700"
          >
            Sign In
          </button>
          <p className="text-center text-sm mt-4">
            Don't have an account? <a href="/auth/register" className="font underline">Register</a>
          </p>
        </form>
      </div>
    </div>
  )
}
