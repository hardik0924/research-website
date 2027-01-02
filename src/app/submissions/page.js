"use client"

import { useState, useEffect } from "react"
import { PageHeader } from "@/components/page-header"

export default function SubmissionsPage() {
  const [authorName, setAuthorName] = useState("")
  const [institution, setInstitution] = useState("")
  const [department, setDepartment] = useState("")
  const [coauthors, setCoauthors] = useState("")
  const [declaration, setDeclaration] = useState(false)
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
          authorMetadata: { authorName, institution, department, coauthors: coauthors.split("\n").map(v => v.trim()).filter(Boolean), declaration },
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
      setAuthorName("")
      setInstitution("")
      setDepartment("")
      setCoauthors("")
      setDeclaration(false)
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
    <>
      <PageHeader title="Manuscript submission" description="Save your paper details as a draft. File upload and final submission are not available yet." />
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">

      <form onSubmit={handleSubmit} className="max-w-2xl mb-12 space-y-5 border border-border bg-white p-6 sm:p-8">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            required
            className="w-full rounded-sm border border-border bg-white px-3 py-3 text-base"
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
            className="w-full rounded-sm border border-border bg-white px-3 py-3 text-base"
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
            className="w-full rounded-sm border border-border bg-white px-3 py-3 text-base"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
        </div>
        <fieldset className="space-y-4 border-t border-border pt-5">
          <legend className="text-lg font-semibold">Author information</legend>
          {[[ "authorName", "Full name", authorName, setAuthorName, 200 ], ["institution", "University / institution", institution, setInstitution, 250], ["department", "Department", department, setDepartment, 200]].map(([id,label,value,setValue,max]) => (
            <div key={id}><label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label><input id={id} required maxLength={max} value={value} onChange={e => setValue(e.target.value)} className="w-full rounded-sm border border-border px-3 py-3" /></div>
          ))}
          <label htmlFor="coauthors" className="block text-sm font-medium">Co-authors (one name per line, optional)</label>
          <textarea id="coauthors" rows={3} value={coauthors} onChange={e => setCoauthors(e.target.value)} className="w-full rounded-sm border border-border px-3 py-3" />
          <label className="flex gap-3 text-sm"><input type="checkbox" required checked={declaration} onChange={e => setDeclaration(e.target.checked)} />I confirm that the author information is accurate and that all listed authors consent to this draft being recorded. This is not permission to publish.</label>
        </fieldset>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full bg-accent text-white font-medium py-3 rounded-sm hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "Saving…" : "Save draft"}
        </button>
        {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
        {status === "success" && <p role="status" className="text-green-700 text-sm">Draft saved. Manuscript upload is not yet available.</p>}
      </form>

      <h2 className="text-2xl font-bold mb-4">Your Submissions</h2>
      {submissions.length === 0 ? (
        <p className="text-neutral-500">No submissions yet.</p>
      ) : (
        <ul className="space-y-2">
          {submissions.map((s) => (
            <li key={s.id} className="p-5 border border-border bg-white">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-neutral-600">{s.status}</p>
              <p className="break-all text-xs text-neutral-600">Reference: {s.id}</p>
              {s.abstract && <p className="text-sm">{s.abstract}</p>}
            </li>
          ))}
        </ul>
      )}
      </main>
    </>
  )
}
