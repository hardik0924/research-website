import Link from "next/link"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/aims-scope", label: "Aims & Scope" },
  { href: "/editorial-board", label: "Editorial Board" },
  { href: "/author-guidelines", label: "Author Guidelines" },
  { href: "/submission-guidelines", label: "Submission Guidelines" },
  { href: "/search", label: "Search" },
]

const mobileLinks = [
  ...navLinks,
  { href: "/notifications", label: "Notifications" },
  { href: "/dashboard", label: "Dashboard" },
]

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-start justify-between gap-6 py-6">
          <Link href="/" className="block">
            <span className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Research Publication
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Research publishing platform
            </span>
          </Link>

          <div className="hidden items-center gap-5 pt-2 sm:flex">
            <Link
              href="/auth/signin"
              className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
            <Link
              href="/submissions"
              className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
            >
              Submit manuscript
            </Link>
          </div>

          <details className="relative pt-1 sm:hidden">
            <summary className="cursor-pointer rounded-sm border border-border px-3 py-2 text-sm font-medium text-foreground">
              Menu
            </summary>
            <div className="absolute right-0 z-50 mt-2 w-60 border border-border bg-background p-2 shadow-md">
              {mobileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-border pt-2">
                <Link
                  href="/auth/signin"
                  className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
                >
                  Sign in
                </Link>
                <Link
                  href="/submissions"
                  className="mt-1 block rounded-sm bg-accent px-3 py-2 text-center text-sm font-medium text-accent-foreground hover:bg-accent-hover"
                >
                  Submit manuscript
                </Link>
              </div>
            </div>
          </details>
        </div>

        <nav aria-label="Main" className="hidden border-t border-border sm:block">
          <ul className="flex flex-wrap gap-x-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
