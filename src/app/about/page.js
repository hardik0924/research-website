import Link from "next/link"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Journal Information | Research Journal",
  description: "About the research journal, ISSN, publisher, and editorial policies.",
}

const journalFacts = [
  { label: "ISSN", value: "Pending assignment" },
  { label: "Publisher", value: "Research Journal Press" },
  { label: "Frequency", value: "Quarterly" },
  { label: "Language", value: "English" },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Journal Information"
        description="A peer-reviewed, open-access journal publishing original research across academic disciplines."
      />

      <main className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Journal overview
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Our journal is dedicated to publishing high-quality, peer-reviewed
            research across a wide range of academic disciplines. We are
            committed to maintaining the highest standards of academic rigor
            and transparency throughout the editorial process.
          </p>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {journalFacts.map((fact) => (
              <div key={fact.label} className="border-t border-border pt-3">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-0.5 text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Editorial policies
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The journal follows COPE-aligned publication ethics and maintains
            transparency in all editorial decisions. It is peer-reviewed, open
            access, and independent in its editorial process.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            <li>Peer review never guarantees acceptance</li>
            <li>Payment never influences editorial decisions</li>
            <li>Confidential reviewer comments are restricted to editors</li>
            <li>Rejected papers do not enter the publication workflow</li>
            <li>Accepted papers require editorial approval before publication</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Contact
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Have questions about the journal or submission process? Reach out
            to our editorial office.
          </p>
          <dl className="mt-5 space-y-3">
            <div className="grid gap-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm font-medium text-foreground">Email</dt>
              <dd>
                <a
                  href="mailto:editor@researchjournal.example"
                  className="text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  editor@researchjournal.example
                </a>
              </dd>
            </div>
            <div className="grid gap-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm font-medium text-foreground">Address</dt>
              <dd className="text-muted-foreground">
                Research Journal Press, 123 Academic Lane, Scholar City
              </dd>
            </div>
          </dl>
          <p className="mt-8 border-t border-border pt-5">
            <Link
              href="/"
              className="text-base font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Return to home
            </Link>
          </p>
        </section>
      </main>
    </>
  )
}
