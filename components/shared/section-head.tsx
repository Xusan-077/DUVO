interface SectionHeadProps {
  eyebrow?: string
  title: string
  description: string
}

export function SectionHead({ eyebrow, title, description }: SectionHeadProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
      </div>
      <p className="max-w-sm text-muted-foreground">{description}</p>
    </div>
  )
}
