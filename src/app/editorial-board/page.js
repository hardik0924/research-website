import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export const metadata = {
  title: "Editorial Board | Research Journal",
  description: "Meet the verified editorial board members of the research journal.",
}

export default function EditorialBoardPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <header className="border-b bg-card px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Editorial Board</h1>
          <p className="text-neutral-600 text-lg mt-2">
            Verified editorial board members overseeing the peer-review process
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-8 p-4 space-y-8">
        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">Editorial Board Members</h2>
          <p className="text-neutral-600 mb-6">
            The editorial board consists of verified members who have been
            approved by the journal&rsquo;s editorial leadership. Member information
            is displayed only after verification.
          </p>
          <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-100">
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              No verified members yet
            </h3>
            <p className="text-neutral-600 text-sm mb-4">
              Editorial board members will be listed here once they have been
              verified and approved by authorized personnel.
            </p>
            <p className="text-neutral-500 text-sm">
              Roles shown will include editor-in-chief, associate editors, and
              board members, along with their affiliations and institutional
              links where verified.
            </p>
          </div>
        </Card>

        <Card className="border-neutral-200">
          <h2 className="text-2xl font-bold mb-4">About the Editorial Process</h2>
          <p className="text-neutral-600 mb-4">
            The editorial board is responsible for maintaining the integrity of
            the peer-review process, including:
          </p>
          <ul className="list-disc list-inside text-neutral-600 space-y-2 mb-6">
            <li>Overseeing manuscript review and editorial decisions</li>
            <li>Assigning appropriate reviewers to submissions</li>
            <li>Ensuring confidentiality and conflict-of-interest policies</li>
            <li>Maintaining transparent and fair publication standards</li>
          </ul>
          <div className="flex items-start gap-3">
            <Badge variant="default" className="shrink-0">Verified Members Only</Badge>
            <span className="text-neutral-600 text-sm">
              Affiliations and roles displayed only where explicitly approved
            </span>
          </div>
        </Card>

        <div className="flex justify-end">
          <Link href="/" className="inline-flex items-center gap-2 text-primary-600 hover:underline text-sm font-medium">
            Return to Home
          </Link>
        </div>
      </main>
    </div>
  )
}
