import Image from 'next/image'
import { aboutContent, siteConfig } from '@/data/portfolio'
import { SectionHeader } from '@/components/SectionHeader'

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index={aboutContent.index}
          label={aboutContent.label}
          title={aboutContent.title}
          headingId="sobre-heading"
        />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 text-base leading-relaxed text-zinc-600 lg:col-span-7 dark:text-zinc-400">
            {aboutContent.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <aside
            aria-label="Resumo da atuação atual"
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]">
              <div className="flex items-center gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-black shadow-sm ring-1 ring-emerald-500/20 dark:border-zinc-700/80">
                  <Image
                    src="/avatar.webp"
                    alt={`Retrato ilustrado de ${siteConfig.name}`}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                    Visão Executiva • 2026
                  </p>
                  <p className="mt-1 truncate text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    {siteConfig.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    @{siteConfig.handle} · Joinville/SC
                  </p>
                </div>
              </div>

              <dl className="mt-5 divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                {aboutContent.pillars.map((pillar) => (
                  <div key={pillar.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] font-medium tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                      {pillar.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {pillar.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
