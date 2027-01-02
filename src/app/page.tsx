import Link from "next/link"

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

const features = [
  {
    title: "Rigorous peer review",
    description:
      "Every manuscript undergoes double-blind review by qualified researchers, with editorial decisions grounded in scholarly merit.",
  },
  {
    title: "Transparent editorial policy",
    description:
      "Clear, COPE-aligned publication ethics ensure that editorial decisions stay independent of payment and commercial interests.",
  },
  {
    title: "Accessible to all authors",
    description:
      "No submission fees, fee waivers based on need, and a review process open to researchers and scholars from every institution.",
  },
]

const steps = [
  {
    title: "Submit your manuscript",
    description:
      "Prepare your paper according to the author guidelines and submit it with a structured abstract and keywords.",
  },
  {
    title: "Double-blind peer review",
    description:
      "Reviewers evaluate the work without knowing the authors' identities, and authors remain anonymous to reviewers.",
  },
  {
    title: "Editorial decision",
    description:
      "Editors consider the reviews and issue a decision: accept, request revision, or decline with constructive feedback.",
  },
  {
    title: "Publication",
    description:
      "Accepted manuscripts move to production and are published open access after editorial approval and fees are settled.",
  },
]

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)]">
          <div>
            <h1 className="max-w-[16ch] font-serif text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Call for Papers
            </h1>
            <p className="mt-6 max-w-[58ch] text-xl leading-relaxed text-muted-foreground">
              We invite researchers and scholars to submit their work for
              review. The journal covers a wide range of academic disciplines
              and is committed to maintaining the highest standards of academic
              rigor.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/submissions"
                className="rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
              >
                Submit your manuscript
              </Link>
              <Link
                href="/author-guidelines"
                className="text-base font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                Read the author guidelines
              </Link>
            </div>
          </div>

          <dl className="space-y-4 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-sm text-muted-foreground">Peer review</dt>
              <dd className="text-foreground">Double-blind</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Article limit</dt>
              <dd className="text-foreground">10 pages including references</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Access</dt>
              <dd className="text-foreground">Open access</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Frequency</dt>
              <dd className="text-foreground">Quarterly</dd>
            </div>
          </dl>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <section className="border-b border-border py-14 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)]">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground">
              Accepted article types
            </h2>
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {articleTypes.map((type) => (
                <li key={type.name}>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {type.name}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    {type.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border py-14 sm:py-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground">
            Why publish with us
          </h2>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
            From submission to publication, every stage is designed to be fair,
            transparent, and respectful of authors&rsquo; work.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="border-t border-border pt-5"
              >
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-border py-14 sm:py-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground">
            From submission to publication
          </h2>
          <ol className="mt-8 divide-y divide-border border-t border-border">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-1 py-6 sm:grid-cols-[2.5rem_minmax(0,1fr)]"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-xl font-bold text-muted-foreground"
                >
                  {index + 1}.
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[62ch] text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-14 sm:py-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground">
            Ready to submit?
          </h2>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">
            Review the submission guidelines and prepare your manuscript
            according to the journal&rsquo;s requirements.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/submission-guidelines"
              className="rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
            >
              Submission guidelines
            </Link>
            <Link
              href="/submissions"
              className="text-base font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Start a submission
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
