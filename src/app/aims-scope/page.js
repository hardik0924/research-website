import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Aims & Scope | Research Journal",
  description: "Subject focus and article types accepted by the research journal.",
}

export default function AimsScopePage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Aims &amp; Scope</h1>
          <p className="text-neutral-600 text-lg mt-2">
            Subject focus and article types accepted for publication
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto mt-8 p-4 space-y-8">
        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Aims</h2>
          <p className="text-neutral-600 mb-4">
            Our journal provides a platform for researchers and scholars to
            publish original, high-quality research. We aim to advance
            knowledge across academic disciplines through rigorous,
            transparent, and ethical peer review.
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Publish original research that advances academic knowledge</li>
            <li>Maintain rigorous double-blind peer review standards</li>
            <li>Ensure transparency in editorial decisions and policies</li>
            <li>Support early-career researchers and established scholars</li>
            <li>Promote open access to published research</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Scope</h2>
          <p className="text-neutral-600 mb-4">
            The journal welcomes submissions from a broad range of academic
            disciplines. We accept the following article types:
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3">
              <Badge variant="default" className="shrink-0">Original Research</Badge>
              <span className="text-neutral-600 text-sm">
                Empirical studies and theoretical contributions
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="default" className="shrink-0">Review Articles</Badge>
              <span className="text-neutral-600 text-sm">
                Comprehensive reviews of existing literature
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="default" className="shrink-0">Case Studies</Badge>
              <span className="text-neutral-600 text-sm">
                In-depth analysis of specific cases or interventions
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="default" className="shrink-0">Short Communications</Badge>
              <span className="text-neutral-600 text-sm">
                Concise reports of significant findings
              </span>
            </div>
          </div>
          <p className="text-neutral-600 text-sm mb-6">
            All submissions must present original work not previously published
            or under consideration elsewhere.
          </p>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Submission Eligibility</h2>
          <p className="text-neutral-600 mb-4">
            The journal is open to researchers, scholars, and students from all
            institutions and countries.
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Original research papers only</li>
            <li>Maximum 10 pages including references</li>
            <li>Double-blind peer review process</li>
            <li>Publication charges apply after acceptance</li>
            <li>English language submissions</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <Link href="/submissions" className="inline-flex items-center justify-center gap-2 rounded bg-primary-600 px-6 py-3 text-sm font-medium text-white hover:bg-primary-700 transition-colors">
              Submit Your Research
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 text-primary-600 hover:underline text-sm font-medium">
              Return to Home
            </Link>
          </div>
        </Card>
      </main>
    </div>
  )
}
