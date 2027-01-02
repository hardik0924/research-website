import Link from "next/link"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Aims & Scope | Research Journal",
  description: "Subject focus and article types accepted by the research journal.",
}

const articleTypes = [
  {
    name: "Original Research",
    description: "Empirical studies and theoretical contributions",
  },
  {
    name: "Review Articles",
    description: "Comprehensive reviews of existing literature",
  },
  {
    name: "Case Studies",
    description: "In-depth analysis of specific cases or interventions",
  },
  {
    name: "Short Communications",
    description: "Concise reports of significant findings",
  },
]

export default function AimsScopePage() {
  return (
    <>
      <PageHeader
        title="Aims & Scope"
        description="Subject focus and article types accepted for publication."
      />

      <main className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">Aims</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Our journal provides a platform for researchers and scholars to
            publish original, high-quality research. We aim to advance
            knowledge across academic disciplines through rigorous,
            transparent, and ethical peer review.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            <li>Publish original research that advances academic knowledge</li>
            <li>Maintain rigorous double-blind peer review standards</li>
            <li>Ensure transparency in editorial decisions and policies</li>
            <li>Support early-career researchers and established scholars</li>
            <li>Promote open access to published research</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">Scope</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal welcomes submissions from a broad range of academic
            disciplines. We accept the following article types:
          </p>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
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
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            All submissions must present original work not previously published
            or under consideration elsewhere.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Submission eligibility
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal is open to researchers, scholars, and students from all
            institutions and countries.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            <li>Original research papers only</li>
            <li>Maximum 10 pages including references</li>
            <li>Double-blind peer review process</li>
            <li>Publication charges apply after acceptance</li>
            <li>English language submissions</li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
            <Link
              href="/submissions"
              className="rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
            >
              Submit your research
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
