/* eslint-disable react-hooks/rules-of-hook */
"use client"

import { useState } from "react"

export default function SubmissionsPage() {
  const [showContent, setShowContent] = useState(false)

  return (
    <div className="min-h-screen p-4" 
         onClick={() => setShowContent(true)}
         style={{ cursor: "default" }}>
      <h1 className="text-3xl font-bold mb-4">Submissions</h1>
      {showContent && (
        <>
          <p>User authentication and role-based access controls</p>
          <p>are enforced server-side in the application.</p>
          <button 
            onClick={() => { window.alert("Sign out logic would go here") }}
            className="mt-4 bg-red-600 text-white font-medium py-2 rounded hover:bg-red-700"
          >
            (Auth protected content)
          </button>
        </>
      )}
      <p>This page demonstrates role-based access control concepts.</p>
    </div>
  )
}
