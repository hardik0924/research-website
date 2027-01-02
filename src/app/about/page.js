import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Journal Information | Research Journal",
  description: "About the research journal, ISSN, publisher, and editorial policies.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Journal Information</h1>
          <p className="text-neutral-600 text-lg mt-2">
            A peer-reviewed journal for research publication
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto mt-8 p-4 space-y-8">
        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Journal Overview</h2>
          <p className="text-neutral-600 mb-4">
            Our journal is dedicated to publishing high-quality, peer-reviewed
            research across a wide range of academic disciplines. We are
            committed to maintaining the highest standards of academic rigor
            and transparency throughout the editorial process.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                ISSN
              </h3>
              <p className="text-neutral-600 text-sm">Pending assignment</p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Publisher
              </h3>
              <p className="text-neutral-600 text-sm">Research Journal Press</p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Frequency
              </h3>
              <p className="text-neutral-600 text-sm">Quarterly</p>
            </div>
            <div className="bg-neutral-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Language
              </h3>
              <p className="text-neutral-600 text-sm">English</p>
            </div>
          </div>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Editorial Policies</h2>
          <p className="text-neutral-600 mb-4">
            The journal follows COPE-aligned publication ethics and maintains
            transparency in all editorial decisions.
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2 mb-6">
            <li>Peer review never guarantees acceptance</li>
            <li>Payment never influences editorial decisions</li>
            <li>Confidential reviewer comments are restricted to editors</li>
            <li>Rejected papers do not enter the publication workflow</li>
            <li>Accepted papers require editorial approval before publication</li>
          </ul>
          <div className="flex gap-2">
            <Badge variant="default">Peer-Reviewed</Badge>
            <Badge variant="secondary">Open Access</Badge>
            <Badge variant="success">COPE Member</Badge>
          </div>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <p className="text-neutral-600 mb-4">
            Have questions about the journal or submission process? Reach out
            to our editorial office.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-neutral-600">Email:</span>
              <a href="mailto:editor@researchjournal.example" className="text-primary-600 hover:underline">
                editor@researchjournal.example
              </a>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-neutral-600">Address:</span>
              <span className="text-neutral-600">Research Journal Press, 123 Academic Lane, Scholar City</span>
            </div>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 text-primary-600 hover:underline text-sm font-medium">
            Return to Home
          </Link>
        </Card>
      </main>
    </div>
  )
}
