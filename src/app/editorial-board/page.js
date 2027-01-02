import Link from "next/link"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Editorial Board | Research Journal",
  description: "Meet the verified editorial board members of the research journal.",
}

const responsibilities = [
  "Overseeing manuscript review and editorial decisions",
  "Assigning appropriate reviewers to submissions",
  "Ensuring confidentiality and conflict-of-interest policies",
  "Maintaining transparent and fair publication standards",
]

export default function EditorialBoardPage() {
  return (
    <>
      <PageHeader
        title="Editorial Board"
        description="Verified editorial board members overseeing the peer-review process."
      />

      <main className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Editorial board members
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The editorial board consists of verified members who have been
            approved by the journal&rsquo;s editorial leadership. Member
            information is displayed only after verification.
          </p>
          <div className="mt-6 border-l-2 border-accent pl-5">
            <h3 className="font-serif text-lg font-bold text-foreground">
              No verified members yet
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Editorial board members will be listed here once they have been
              verified and approved by authorized personnel.
            </p>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Roles shown will include editor-in-chief, associate editors, and
              board members, along with their affiliations and institutional
              links where verified.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            About the editorial process
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The editorial board is responsible for maintaining the integrity of
            the peer-review process, including:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground">
            {responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Only verified members are listed. Affiliations and roles are shown
            where explicitly approved by the editorial leadership.
          </p>
        </section>

        <p className="border-t border-border pt-5">
          <Link
            href="/"
            className="text-base font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            Return to home
          </Link>
        </p>
      </main>
    </>
  )
}
