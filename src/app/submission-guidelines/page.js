import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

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

export default function SubmissionGuidelinesPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Submission Guidelines</h1>
          <p className="text-neutral-600 text-lg mt-2">
            Submission expectations before you start your manuscript
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto mt-8 p-4 space-y-8">
        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Eligible Article Types</h2>
          <p className="text-neutral-600 mb-4">
            The journal accepts the following types of submissions:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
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
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Formatting</h2>
          <p className="text-neutral-600 mb-4">
            All manuscripts must follow these formatting requirements:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Maximum 10 pages including references</li>
            <li>English language submissions only</li>
            <li>Descriptive title (maximum 20 words)</li>
            <li>Structured abstract (maximum 250 words)</li>
            <li>3–6 keywords</li>
            <li>Clear section headings and consistent citation style</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">File Types and Size</h2>
          <p className="text-neutral-600 mb-4">
            Accepted file types and size limits for submission:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Manuscript
              </h3>
              <ul className="list-disc list-inside text-neutral-600 text-sm space-y-1">
                <li>PDF, DOCX, or LaTeX (.tex)</li>
                <li>Maximum 10 MB</li>
              </ul>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Figures and Tables
              </h3>
              <ul className="list-disc list-inside text-neutral-600 text-sm space-y-1">
                <li>PNG or TIFF for figures</li>
                <li>Maximum 5 MB per file</li>
              </ul>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Supporting Information
              </h3>
              <ul className="list-disc list-inside text-neutral-600 text-sm space-y-1">
                <li>ZIP archive for supplementary files</li>
                <li>Maximum 20 MB</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Authorship</h2>
          <p className="text-neutral-600 mb-4">
            Author information required at submission:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Full names and affiliations for all authors</li>
            <li>Corresponding author designation</li>
            <li>ORCID iDs where available</li>
            <li>Author contribution statements</li>
            <li>Authors listed in the intended publication order</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">References</h2>
          <p className="text-neutral-600 mb-4">
            Reference formatting requirements:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Use a consistent citation style throughout the manuscript</li>
            <li>All cited works must be included in the reference list</li>
            <li>Reference list must match in-text citations</li>
            <li>DOIs should be included where available</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Declarations</h2>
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
          <h2 className="text-2xl font-bold mb-4">Anonymisation Rules</h2>
          <p className="text-neutral-600 mb-4">
            The journal uses a double-blind peer review process. To preserve
            anonymity:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Remove author names and affiliations from the manuscript text</li>
            <li>Remove self-identifying references (e.g., &quot;as we showed previously&quot;)</li>
            <li>Upload author details separately in the submission form</li>
            <li>Ensure figures and files do not contain identifying metadata</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Revision Process</h2>
          <p className="text-neutral-600 mb-4">
            If revisions are requested:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2">
            <li>Upload a revised manuscript through the submission system</li>
            <li>Provide a point-by-point response to reviewer comments</li>
            <li>Highlight changes made in the revised manuscript</li>
            <li>Submit within the stated revision deadline</li>
          </ul>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Important Notes</h2>
          <p className="text-neutral-600 mb-4">
            The journal does not claim indexing, accreditation, DOI
            registration, or affiliations that have not been verified.
          </p>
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
