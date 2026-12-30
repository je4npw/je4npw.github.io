import { timelineEntries } from '@/data/portfolio'
import { SectionHeader } from '@/components/SectionHeader'

export function TimelineSection() {
  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="04"
          label="Formação & Trajetória"
          title="Da sustentação de sistemas corporativos à arquitetura de SaaS e consultoria."
          headingId="trajetoria-heading"
        />

        <ol className="relative mt-12 space-y-8 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
          {timelineEntries.map((entry) => (
            <li key={`${entry.period}-${entry.organization}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 sm:-left-[37px] ${
                  entry.current
                    ? 'border-emerald-500 bg-emerald-500 ring-4 ring-emerald-500/20'
                    : 'border-zinc-400 bg-[#fafaf9] dark:border-zinc-600 dark:bg-[#09090b]'
                }`}
              />

              <div
                className={`rounded-2xl border p-6 ${
                  entry.current
                    ? 'border-emerald-500/35 bg-white dark:border-emerald-500/30 dark:bg-[#111114]'
                    : 'border-zinc-200/90 bg-white dark:border-zinc-800/90 dark:bg-[#111114]/80'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400">
                    {entry.period}
                    {entry.current ? ' · ATUAL' : ''}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {entry.organization}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {entry.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {entry.description}
                </p>

                {entry.highlights && (
                  <ul className="mt-4 flex flex-wrap gap-2 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-md border border-emerald-500/25 bg-emerald-500/[0.07] px-2.5 py-1 font-mono text-xs text-emerald-800 dark:text-emerald-300"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
