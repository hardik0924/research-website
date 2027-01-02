import Link from "next/link"
import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Dashboard | Research Journal",
  description: "Your Research Journal account dashboard.",
}

const quickLinks = [
  {
    href: "/submissions",
    title: "Manuscript submission",
    description:
      "Start a new submission or review the status of your existing manuscripts.",
  },
  {
    href: "/notifications",
    title: "Notifications",
    description:
      "Check updates on editorial decisions, reviews, and submission status.",
  },
  {
    href: "/search",
    title: "Published articles",
    description: "Browse and search articles published in the journal.",
  },
]

const primaryAction =
  "inline-flex items-center justify-center rounded-sm bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground hover:bg-accent-hover"
const secondaryAction =
  "inline-flex items-center justify-center rounded-sm border border-border px-5 py-2.5 text-base font-medium text-foreground hover:bg-muted"

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Manage your submissions, notifications, and account activity."
      />

      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <section className="border-t border-border pt-6">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Sign in to continue
          </h2>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">
            The dashboard is a protected area of the journal. Sign in to manage
            your manuscripts and notifications, or create an account to get
            started.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/auth/signin" className={primaryAction}>
              Sign in
            </Link>
            <Link href="/auth/register" className={secondaryAction}>
              Create an account
            </Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Go to
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group block py-5 hover:bg-muted/60"
                >
                  <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-accent">
                    {link.title}
                  </h3>
                  <p className="mt-1 max-w-[62ch] leading-relaxed text-muted-foreground">
                    {link.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
