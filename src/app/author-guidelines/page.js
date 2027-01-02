import Link from "next/link"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Author Guidelines | Research Journal",
  description:
    "Submission requirements, formatting guidelines, and publication policies for authors submitting research papers.",
  alternates: {
    canonical: "https://researchjournal.example/author-guidelines",
  },
  openGraph: {
    title: "Author Guidelines | Research Journal",
    description:
      "Submission requirements, formatting guidelines, and publication policies for authors.",
    type: "website",
    url: "https://researchjournal.example/author-guidelines",
  },
}

const fileFormats = ["PDF", "DOCX", "LaTeX (.tex)", "Figures (PNG, TIFF)"]

export default function AuthorGuidelinesPage() {
  return (
    <>
      <PageHeader
        title="Author Guidelines"
        description="Submission requirements and publication policies for authors."
      />

      <main className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Who can submit
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal welcomes submissions from researchers, scholars, and
            students from all institutions and countries.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            <li>Original research papers only</li>
            <li>Maximum 10 pages including references</li>
            <li>Double-blind peer review process</li>
            <li>English language submissions</li>
            <li>Work not previously published or under consideration elsewhere</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Manuscript requirements
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            All submissions must include the following components:
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <div className="border-t border-border pt-4">
              <h3 className="font-serif text-xl font-bold text-foreground">
                Title and abstract
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-muted-foreground marker:text-muted-foreground">
                <li>Descriptive title (max 20 words)</li>
                <li>Structured abstract (max 250 words)</li>
                <li>3–6 keywords</li>
              </ul>
            </div>
            <div className="border-t border-border pt-4">
              <h3 className="font-serif text-xl font-bold text-foreground">
                Author information
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-muted-foreground marker:text-muted-foreground">
                <li>Full names and affiliations for all authors</li>
                <li>Corresponding author designation</li>
                <li>ORCID iDs where available</li>
                <li>Author contribution statements</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            File formats
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Accepted file types for manuscript submission:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {fileFormats.map((format) => (
              <li
                key={format}
                className="border border-border px-2.5 py-1 text-sm text-foreground"
              >
                {format}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Ethics and declarations
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Authors must declare the following at submission:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            <li>Competing interests for all authors</li>
            <li>Funding sources and grant numbers</li>
            <li>Data availability statement</li>
            <li>Ethics approval for human/animal research</li>
            <li>Authorship contributions</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Publication fees
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Publication charges apply only after acceptance. Payment never
            guarantees acceptance, and editorial decisions remain independent
            of payment.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            <li>No submission fees</li>
            <li>Publication fee payable after acceptance</li>
            <li>Fee waivers available based on need</li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
            <Link
              href="/submissions"
              className="rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
            >
              Submit your manuscript
            </Link>
            <Link
              href="/"
              className="text-base font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Return to home
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
