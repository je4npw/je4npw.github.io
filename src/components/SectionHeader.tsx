interface SectionHeaderProps {
  index: string
  label: string
  title: string
  description?: string
  headingId: string
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 font-mono text-xs font-medium tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
        <span>{index}</span>
        <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2
        id={headingId}
        className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 text-balance sm:text-3xl dark:text-zinc-50"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}
    </div>
  )
}
