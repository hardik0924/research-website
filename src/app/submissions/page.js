"use client"

import { useState, useEffect } from "react"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"

const fieldClass =
  "block w-full rounded-sm border border-border bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
const labelClass = "mb-1.5 block text-sm font-medium text-foreground"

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
          studentId: "dev-student",
          journalId: "dev-journal",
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
      }
    } catch {
      // Ignore load errors in dev
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSubmissions()
  }, [])

  return (
    <>
      <PageHeader
        title="Manuscript Submission"
        description="Submit your original research for double-blind peer review. Fields marked with an asterisk are required."
      />

      <main className="mx-auto grid max-w-5xl gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Submit a manuscript
          </h2>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">
            Prepare your paper according to the{" "}
            <a
              href="/author-guidelines"
              className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              author guidelines
            </a>{" "}
            before submitting.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="title" className={labelClass}>
                Title *
              </label>
              <input
                id="title"
                type="text"
                required
                className={fieldClass}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="abstract" className={labelClass}>
                Abstract *
              </label>
              <textarea
                id="abstract"
                rows={6}
                required
                className={fieldClass}
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="keywords" className={labelClass}>
                Keywords
              </label>
              <input
                id="keywords"
                type="text"
                aria-describedby="keywords-hint"
                placeholder="e.g. peer review, open access, methodology"
                className={fieldClass}
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
              <p id="keywords-hint" className="mt-1.5 text-sm text-muted-foreground">
                Separate keywords with commas.
              </p>
            </div>

            {error && (
              <p
                role="alert"
                className="border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                {error}
              </p>
            )}
            {status === "success" && (
              <p
                role="status"
                className="border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
              >
                Submitted successfully.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "submitting" ? "Submitting..." : "Submit manuscript"}
            </button>
          </form>
        </section>

        <aside className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Your submissions
          </h2>
          {submissions.length === 0 ? (
            <p className="mt-3 leading-relaxed text-muted-foreground">
              No submissions yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border border-t border-border">
              {submissions.map((s) => (
                <li key={s.id} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {s.title}
                    </h3>
                    <Badge variant="secondary">{s.status}</Badge>
                  </div>
                  {s.abstract && (
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {s.abstract}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </main>
    </>
  )
}
