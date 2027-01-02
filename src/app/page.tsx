import Link from "next/link"

const steps = [
  ["Prepare your paper", "Read the author guidelines and prepare your title, abstract, keywords and manuscript."],
  ["Submit for review", "Create an author account and save your research details."],
  ["Receive a decision", "The planned review workflow will support acceptance, revision or rejection."],
  ["Publish and share", "Accepted papers will be eligible for publication and a publication certificate once these services launch."],
]
const types = ["Original research", "Review articles", "Case studies", "Short communications"]
export default function HomePage() {
  return (
    <main>
      <section className="bg-[#123747] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:py-24">
          <div>
            <p className="mb-5 text-sm font-medium text-[#c6dfe5]">Research publication platform</p>
            <h1 className="max-w-[17ch] font-serif text-5xl font-bold leading-tight sm:text-6xl">A place for research to be discovered.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e0edf0]">A publishing platform for students, researchers and academic authors. Prepare your manuscript, follow its progress and share your work.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/submissions" className="rounded-sm bg-white px-5 py-3 font-semibold text-[#123747] hover:bg-[#e0edf0]">Start a submission</Link>
              <Link href="/author-guidelines" className="rounded-sm border border-white/50 px-5 py-3 font-medium hover:bg-white/10">Author guidelines</Link>
            </div>
          </div>
          <aside className="self-center border border-white/25 bg-white/5 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold">Explore research</h2>
            <p className="mt-3 text-sm text-[#e0edf0]">Find papers in the public archive as they become available.</p>
            <form action="/search" className="mt-5 flex flex-col gap-3">
              <label htmlFor="home-search" className="text-sm">Title, author or keyword</label>
              <input id="home-search" name="q" type="search" className="min-w-0 rounded-sm bg-white px-3 py-3 text-[#123747]" placeholder="Search research papers" />
              <button className="rounded-sm border border-white/60 px-4 py-3 text-sm font-semibold hover:bg-white/10">Search archive</button>
            </form>
          </aside>
        </div>
      </section>
      <div className="border-b border-border bg-white"><div className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-3 px-5 py-5 text-sm font-medium sm:px-8"><Link href="/about" className="text-accent hover:underline">About the platform →</Link><Link href="/aims-scope" className="text-accent hover:underline">Research scope →</Link><Link href="/submission-guidelines" className="text-accent hover:underline">Submission requirements →</Link></div></div>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div><h2 className="font-serif text-3xl font-bold">From manuscript to publication</h2><ol className="mt-6 divide-y divide-border border-y border-border">{steps.map(([title,description],i)=><li key={title} className="flex gap-5 py-5"><span className="font-serif text-2xl text-accent">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-serif text-xl font-bold">{title}</h3><p className="mt-2 text-muted-foreground">{description}</p></div></li>)}</ol></div>
        <aside className="border border-border bg-white p-6 sm:p-8"><h2 className="font-serif text-2xl font-bold">Article types</h2><ul className="mt-5 divide-y divide-border">{types.map(type=><li key={type} className="py-3">{type}</li>)}</ul><Link href="/aims-scope" className="mt-5 inline-block font-medium text-accent underline underline-offset-4">View aims and scope</Link><div className="mt-8 border-t border-border pt-5"><h3 className="font-serif text-xl font-bold">Platform availability</h3><p className="mt-2 text-sm text-muted-foreground">Author registration and draft submission are being prepared. File upload, review, payments, public publication and certificates are not yet available.</p></div></aside>
      </section>
    </main>
  )
}
