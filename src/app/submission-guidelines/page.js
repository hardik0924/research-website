import Link from "next/link"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Submission Guidelines | Research Journal",
  description:
    "Submission expectations, formatting, file types, authorship, references, and revision process for authors.",
  alternates: {
    canonical: "https://researchjournal.example/submission-guidelines",
  },
  openGraph: {
    title: "Submission Guidelines | Research Journal",
    description:
      "Submission expectations, formatting, file types, authorship, references, and revision process.",
    type: "website",
    url: "https://researchjournal.example/submission-guidelines",
  },
}

const articleTypes = [
  { name: "Original Research", description: "Empirical studies and theoretical contributions" },
  { name: "Review Articles", description: "Comprehensive reviews of existing literature" },
  { name: "Case Studies", description: "In-depth analysis of specific cases or interventions" },
  { name: "Short Communications", description: "Concise reports of significant findings" },
]

const fileTypes = [
  { title: "Manuscript", items: ["PDF, DOCX, or LaTeX (.tex)", "Maximum 10 MB"] },
  { title: "Figures and tables", items: ["PNG or TIFF for figures", "Maximum 5 MB per file"] },
  { title: "Supporting information", items: ["ZIP archive for supplementary files", "Maximum 20 MB"] },
]

function BulletList({ items }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function SubmissionGuidelinesPage() {
  return (
    <>
      <PageHeader
        title="Submission Guidelines"
        description="Submission expectations before you start your manuscript."
      />

      <main className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Eligible article types
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal accepts the following types of submissions:
          </p>
          <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {articleTypes.map((type) => (
              <div key={type.name} className="border-t border-border pt-3">
                <dt className="font-serif text-lg font-bold text-foreground">
                  {type.name}
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-muted-foreground">
                  {type.description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Formatting
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            All manuscripts must follow these formatting requirements:
          </p>
          <BulletList
            items={[
              "Maximum 10 pages including references",
              "English language submissions only",
              "Descriptive title (maximum 20 words)",
              "Structured abstract (maximum 250 words)",
              "3–6 keywords",
              "Clear section headings and consistent citation style",
            ]}
          />
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            File types and size
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Accepted file types and size limits for submission:
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {fileTypes.map((group) => (
              <div key={group.title} className="border-t border-border pt-4">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  {group.title}
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-relaxed text-muted-foreground marker:text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Authorship
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Author information required at submission:
          </p>
          <BulletList
            items={[
              "Full names and affiliations for all authors",
              "Corresponding author designation",
              "ORCID iDs where available",
              "Author contribution statements",
              "Authors listed in the intended publication order",
            ]}
          />
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            References
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Reference formatting requirements:
          </p>
          <BulletList
            items={[
              "Use a consistent citation style throughout the manuscript",
              "All cited works must be included in the reference list",
              "Reference list must match in-text citations",
              "DOIs should be included where available",
            ]}
          />
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Declarations
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Authors must declare the following at submission:
          </p>
          <BulletList
            items={[
              "Competing interests for all authors",
              "Funding sources and grant numbers",
              "Data availability statement",
              "Ethics approval for human/animal research",
              "Authorship contributions",
            ]}
          />
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Anonymisation rules
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal uses a double-blind peer review process. To preserve
            anonymity:
          </p>
          <BulletList
            items={[
              "Remove author names and affiliations from the manuscript text",
              "Remove self-identifying references (e.g., “as we showed previously”)",
              "Upload author details separately in the submission form",
              "Ensure figures and files do not contain identifying metadata",
            ]}
          />
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Revision process
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If revisions are requested:
          </p>
          <BulletList
            items={[
              "Upload a revised manuscript through the submission system",
              "Provide a point-by-point response to reviewer comments",
              "Highlight changes made in the revised manuscript",
              "Submit within the stated revision deadline",
            ]}
          />
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Important notes
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal does not claim indexing, accreditation, DOI
            registration, or affiliations that have not been verified.
          </p>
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
