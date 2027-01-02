import { Suspense } from "react"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Search | Research Journal",
  description: "Search published articles by title, author, keyword, or abstract.",
}

// Public archive integration is pending; never present sample papers as published records.
const publishedArticles = []

async function SearchContent({ searchParams }) {
  const params = await searchParams
  const query = typeof params?.q === "string" ? params.q : ""
  const needle = query.toLowerCase().trim()

  const results = needle
    ? publishedArticles.filter(
        (article) =>
          article.title.toLowerCase().includes(needle) ||
          article.authors.some((a) => a.toLowerCase().includes(needle)) ||
          article.abstract.toLowerCase().includes(needle) ||
          article.keywords.some((k) => k.toLowerCase().includes(needle))
      )
    : []

  return (
    <>
      <form action="/search" method="GET" className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="article-search" className="sr-only">
          Search published articles
        </label>
        <input
          id="article-search"
          type="text"
          name="q"
          placeholder="Search articles"
          defaultValue={query}
          className="flex-1 rounded-sm border border-border bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
        />
        <button
          type="submit"
          className="rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
        >
          Search
        </button>
      </form>

      {!needle && (
        <p className="mt-10 border-t border-border pt-6 text-muted-foreground">
          The public archive is not connected yet. Published papers will appear here when the publication workflow is available.
        </p>
      )}

      {needle && results.length === 0 && (
        <p className="mt-10 border-t border-border pt-6 text-muted-foreground">
          The public archive is not connected yet. Search results are unavailable.
        </p>
      )}

      {needle && results.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {results.length} result{results.length !== 1 ? "s" : ""} for{" "}
            &ldquo;{query}&rdquo;
          </h2>
          <ol className="mt-6 border-t border-border">
            {results.map((article) => (
              <li key={article.id} className="border-b border-border py-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold leading-snug text-foreground">
                    {article.title}
                  </h3>
                  <Badge variant="secondary">Published</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {article.authors.join(", ")} ·{" "}
                  <time dateTime={article.publishedAt}>
                    {article.publishedAt}
                  </time>
                </p>
                <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
                  {article.abstract}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Keywords: {article.keywords.join(", ")}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  )
}

function SearchSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-4">
      <div className="h-12 border border-border" />
      <div className="h-24 border border-border" />
    </div>
  )
}

export default function SearchPage({ searchParams }) {
  return (
    <>
      <PageHeader
        title="Search"
        description="Find published articles by title, author, keyword, or abstract."
      />

      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <Suspense fallback={<SearchSkeleton />}>
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  )
}
