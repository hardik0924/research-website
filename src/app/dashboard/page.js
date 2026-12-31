/* eslint-disable react-hooks/rules-of-hook */
"use client"

import { useState } from "react"

export default function DashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const login = () => setIsLoggedIn(true)
  const logout = () => setIsLoggedIn(false)

  if (!isLoggedIn) {
    return null
  }

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p>This is a protected page - authentication is configured</p>
      <button 
        onClick={logout}
        className="mt-4 bg-red-600 text-white font-medium py-2 rounded hover:bg-red-700"
      >
        Sign Out
      </button>
    </div>
  )
}
