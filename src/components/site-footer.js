import Link from "next/link"

const exploreLinks = [
  { href: "/aims-scope", label: "Aims & Scope" },
  { href: "/editorial-board", label: "Editorial Board" },
  { href: "/search", label: "Search articles" },
]

const authorLinks = [
  { href: "/author-guidelines", label: "Author Guidelines" },
  { href: "/submission-guidelines", label: "Submission Guidelines" },
  { href: "/submissions", label: "Submit a manuscript" },
]

const accountLinks = [
  { href: "/auth/signin", label: "Sign in" },
  { href: "/auth/register", label: "Register" },
  { href: "/notifications", label: "Notifications" },
]

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-xl font-bold text-foreground">
            Research Journal
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A peer-reviewed, open-access journal publishing original research
            across academic disciplines.
          </p>
        </div>
        <FooterColumn title="Explore" links={exploreLinks} />
        <FooterColumn title="For authors" links={authorLinks} />
        <FooterColumn title="Account" links={accountLinks} />
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Research Journal. Published by Research Journal Press.</p>
          <p>Double-blind peer review. Open access.</p>
        </div>
      </div>
    </footer>
  )
}
