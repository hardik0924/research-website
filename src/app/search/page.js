"use client"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export const metadata = {
  title: "Search | Research Journal",
  description: "Search published articles by title, author, keyword, or abstract.",
  alternates: {
    canonical: "https://researchjournal.example/search",
  },
  openGraph: {
    title: "Search | Research Journal",
    description: "Search published articles by title, author, keyword, or abstract.",
    type: "website",
    url: "https://researchjournal.example/search",
  },
}

const publishedArticles = [
  {
    id: "1",
    title: "A visual attraction to Nature's fractals early in life",
    authors: ["McAdams et al."],
    abstract:
      "Infants and adults look longer at statistical fractal patterns the higher the fractal complexity.",
    keywords: ["fractals", "visual perception", "infants"],
    status: "PUBLISHED",
    publishedAt: "2026-12-11",
  },
  {
    id: "2",
    title: "Social and economic impact of atopic dermatitis in Argentina",
    authors: ["Espinola et al."],
    abstract:
      "A mixed-methods study to estimate the socioeconomic burden of atopic dermatitis in Argentina.",
    keywords: ["atopic dermatitis", "socioeconomic", "Argentina"],
    status: "PUBLISHED",
    publishedAt: "2026-11-30",
  },
  {
    id: "3",
    title: "Vanilla propagation and endophytic bacteria",
    authors: ["Gómez Ortiz et al."],
    abstract:
      "Plant growth-promoting endophytic bacteria in vanilla tissues and in-vitro propagation methods.",
    keywords: ["vanilla", "endophytic bacteria", "propagation"],
    status: "PUBLISHED",
    publishedAt: "2026-12-03",
  },
]

export default function SearchPage() {
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    if (!query.trim()) {
      return []
    }
    const q = query.toLowerCase().trim()
    return publishedArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(q) ||
        article.authors.some((a) => a.toLowerCase().includes(q)) ||
        article.abstract.toLowerCase().includes(q) ||
        article.keywords.some((k) => k.toLowerCase().includes(q))
    )
  }, [query])

  const handleSearch = (e) => {
    e.preventDefault()
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Search</h1>
          <p className="text-neutral-600 text-lg mt-2">
            Find published articles by title, author, keyword, or abstract
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto mt-8 p-4 space-y-8">
        <Card className="border-neutral-200">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border rounded-lg p-3 text-neutral-900 focus:ring-2 focus:ring-primary-500"
              aria-label="Search articles"
            />
            <button
              type="submit"
              className="px-4 py-3 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors"
            >
              Search
            </button>
          </form>
        </Card>

        {!query.trim() && (
          <div className="text-center py-12">
            <p className="text-neutral-500">Enter a search term to find articles.</p>
          </div>
        )}

        {query.trim() && results.length === 0 && (
          <div className="text-center py-12">
            <p className="text-neutral-500">
              No articles found matching &quot;{query}&quot;.
            </p>
          </div>
        )}

        {query.trim() && results.length > 0 && (
          <>
            <h2 className="text-xl font-semibold text-neutral-900 mb-4">
              {results.length} result{results.length !== 1 ? "s" : ""} for{" "}
              &quot;{query}&quot;
            </h2>
            <div className="space-y-4">
              {results.map((article) => (
                <Card key={article.id} className="border-neutral-200">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-neutral-900">
                      {article.title}
                    </h3>
                    <Badge variant="success">Published</Badge>
                  </div>
                  <p className="text-neutral-600 text-sm mb-3">
                    {article.authors.join(", ")}
                  </p>
                  <p className="text-neutral-600 text-sm mb-3">
                    {article.abstract}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {article.keywords.map((k) => (
                      <Badge key={k} variant="secondary" className="text-xs">
                        {k}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href={`/article/${article.id}`}
                    className="inline-flex items-center gap-2 text-primary-600 hover:underline text-sm font-medium"
                  >
                    Read article <span aria-hidden="true">→</span>
                  </Link>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
