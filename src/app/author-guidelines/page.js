import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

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

export default function AuthorGuidelinesPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Author Guidelines</h1>
          <p className="text-neutral-600 text-lg mt-2">
            Submission requirements and publication policies for authors
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto mt-8 p-4 space-y-8">
        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Who Can Submit</h2>
          <p className="text-neutral-600 mb-4">
            The journal welcomes submissions from researchers, scholars, and
            students from all institutions and countries.
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Original research papers only</li>
            <li>Maximum 10 pages including references</li>
            <li>Double-blind peer review process</li>
            <li>English language submissions</li>
            <li>Work not previously published or under consideration elsewhere</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Manuscript Requirements</h2>
          <p className="text-neutral-600 mb-4">
            All submissions must include the following components:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900">Title and Abstract</h3>
              <ul className="list-disc list-inside text-neutral-600 space-y-2">
                <li>Descriptive title (max 20 words)</li>
                <li>Structured abstract (max 250 words)</li>
                <li>3–6 keywords</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900">Author Information</h3>
              <ul className="list-disc list-inside text-neutral-600 space-y-2">
                <li>Full names and affiliations for all authors</li>
                <li>Corresponding author designation</li>
                <li>ORCID iDs where available</li>
                <li>Author contribution statements</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">File Formats</h2>
          <p className="text-neutral-600 mb-4">
            Accepted file types for manuscript submission:
          </p>
          <div className="flex gap-4">
            <Badge variant="default">PDF</Badge>
            <Badge variant="default">DOCX</Badge>
            <Badge variant="default">LaTeX (.tex)</Badge>
            <Badge variant="default">Figures (PNG, TIFF)</Badge>
          </div>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Ethics and Declarations</h2>
          <p className="text-neutral-600 mb-4">
            Authors must declare the following at submission:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Competing interests for all authors</li>
            <li>Funding sources and grant numbers</li>
            <li>Data availability statement</li>
            <li>Ethics approval for human/animal research</li>
            <li>Authorship contributions</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Publication Fees</h2>
          <p className="text-neutral-600 mb-4">
            Publication charges apply only after acceptance. Payment never
            guarantees acceptance, and editorial decisions remain independent
            of payment.
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2 mb-6">
            <li>No submission fees</li>
            <li>Publication fee payable after acceptance</li>
            <li>Fee waivers available based on need</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <Link href="/submissions" className="inline-flex items-center justify-center gap-2 rounded bg-primary-600 px-6 py-3 text-sm font-medium text-white hover:bg-primary-700 transition-colors">
              Submit Your Manuscript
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
