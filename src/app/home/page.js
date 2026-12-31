/* eslint-disable react-hooks/rules-of-hook */
"use client"

import { useState } from "react"

export default function HomePage() {
  const [showArticles, setShowArticles] = useState(false)

  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <h1 className="text-3xl font-bold">Journal Name</h1>
        <p className="text-neutral-600 text-lg">A peer-reviewed journal for research publication</p>
      </header>

      <main className="max-w-2xl mx-auto mt-8 p-6 bg-card rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Call for Papers</h2>
        <p className="text-neutral-600 mb-6">
          We invite researchers and scholars to submit their work for review. Our journal covers a wide range of academic disciplines and is committed to maintaining the highest standards of academic rigor.
        </p>

        <div className="mt-8">
          <button
            onClick={() => setShowArticles(true)}
            className="bg-primary-600 text-white px-6 py-3 rounded hover:bg-primary-700 transition-colors"
          >
            Submit Your Research
          </button>
        </div>
      </main>

      {showArticles && (
        <section className="mt-8 pt-8 border-t">
          <h3 className="text-xl font-medium mb-4">Submission Guidelines</h3>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Original research papers only</li>
            <li>Maximum 10 pages including references</li>
            <li>Double-blind peer review process</li>
            <li>Publication charges apply after acceptance</li>
          </ul>
        </section>
      )}
    </div>
  )
}
