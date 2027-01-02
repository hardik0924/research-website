"use client"

import { useState, useEffect } from "react"

export default function SubmissionsPage() {
  const [title, setTitle] = useState("")
  const [abstract, setAbstract] = useState("")
  const [keywords, setKeywords] = useState("")
  const [status, setStatus] = useState("idle")
  const [error, setError] = useState("")
  const [submissions, setSubmissions] = useState([])

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus("submitting")
    setError("")
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          abstract,
          keywords: keywords.split(",").map((k) => k.trim()).filter(Boolean),
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Failed to submit")
        setStatus("idle")
        return
      }
      const data = await res.json()
      setSubmissions((prev) => [data, ...prev])
      setTitle("")
      setAbstract("")
      setKeywords("")
      setStatus("success")
    } catch {
      setError("Submission error. Please try again.")
      setStatus("idle")
    }
  }

  async function loadSubmissions() {
    try {
      const res = await fetch("/api/submissions")
      if (res.ok) {
        const data = await res.json()
        setSubmissions(data)
      } else {
        const data = await res.json()
        setError(data.error || "Unable to load your drafts")
      }
    } catch {
      setError("Unable to load your drafts. Please try again.")
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSubmissions()
  }, [])

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Manuscript Submission</h1>
      <p className="mb-6 text-neutral-600">Save your paper details as a draft. File upload and final submission are not available yet.</p>

      <form onSubmit={handleSubmit} className="max-w-2xl mb-8 space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            required
            className="w-full border rounded p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="abstract" className="block text-sm font-medium mb-1">
            Abstract
          </label>
          <textarea
            id="abstract"
            rows={4}
            required
            className="w-full border rounded p-2"
            value={abstract}
            onChange={(e) => setAbstract(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="keywords" className="block text-sm font-medium mb-1">
            Keywords (comma-separated)
          </label>
          <input
            id="keywords"
            type="text"
            className="w-full border rounded p-2"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full bg-primary-600 text-white font-medium py-2 rounded hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "Submitting..." : "Save draft"}
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {status === "success" && <p className="text-green-600 text-sm">Draft saved. Manuscript upload is not yet available.</p>}
      </form>

      <h2 className="text-2xl font-bold mb-4">Your Submissions</h2>
      {submissions.length === 0 ? (
        <p className="text-neutral-500">No submissions yet.</p>
      ) : (
        <ul className="space-y-2">
          {submissions.map((s) => (
            <li key={s.id} className="p-4 border rounded">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-neutral-600">{s.status}</p>
              {s.abstract && <p className="text-sm">{s.abstract}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
