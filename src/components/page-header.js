export function PageHeader({ title, description }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {description}
          </p>
        )}
      </div>
    </header>
  )
}
