"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"

const sections = [
  { key: "home", label: "Home", description: "Landing page and call for papers" },
  { key: "about", label: "About", description: "Journal information and policies" },
  { key: "aims_scope", label: "Aims & Scope", description: "Subject focus and article types" },
  { key: "editorial_board", label: "Editorial Board", description: "Verified board members" },
  { key: "author_guidelines", label: "Author Guidelines", description: "Requirements for authors" },
  { key: "submission_guidelines", label: "Submission Guidelines", description: "Submission expectations" },
  { key: "search", label: "Search", description: "Search published articles" },
  { key: "notifications", label: "Notifications", description: "User notifications" },
  { key: "dashboard", label: "Dashboard", description: "Protected user area" },
  { key: "submissions", label: "Submissions", description: "Manuscript submission form" },
  { key: "auth_signin", label: "Sign In", description: "Account authentication" },
  { key: "auth_register", label: "Register", description: "New account registration" },
]

export default function PublicPages() {
  const [active, setActive] = useState("home")

  return (
    <>
      <PageHeader
        title="Public website information architecture"
        description="Overview of the public sections and user-facing pages in the journal."
      />

      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <p aria-live="polite" className="text-muted-foreground">
          Selected section:{" "}
          <span className="font-serif text-lg font-bold text-foreground">
            {sections.find((s) => s.key === active)?.label}
          </span>
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => {
            const isActive = active === section.key
            return (
              <button
                key={section.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(section.key)}
                className={`rounded-sm border p-4 text-left transition-colors ${
                  isActive
                    ? "border-accent bg-accent-soft"
                    : "border-border hover:bg-muted"
                }`}
              >
                <span className="font-medium text-foreground">
                  {section.label}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {section.description}
                </span>
              </button>
            )
          })}
        </div>
      </main>
    </>
  )
}
