import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { caseStudies, openSourceProjects, siteConfig } from '@/data/portfolio'
import { SectionHeader } from '@/components/SectionHeader'

export function ProjectsSection() {
  const featured = caseStudies.find((study) => study.featured)
  const secondary = caseStudies.filter((study) => !study.featured)

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="02"
          label="Projetos & Estudos de Caso"
          title="Sistemas em produção, workflows com IA e consultoria aplicada."
          description="Cada iniciativa estruturada do contexto operacional às escolhas de arquitetura e ao resultado concreto de negócio."
          headingId="projetos-heading"
        />

        {featured && (
          <article className="relative mt-12 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-xs dark:border-zinc-800/90 dark:bg-[#111114]">
            <div
              className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent"
              aria-hidden="true"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-medium tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                      {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                        aria-hidden="true"
                      />
                      {featured.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                    {featured.title}
                  </h3>
                  {featured.subtitle && (
                    <p className="mt-1.5 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
                      {featured.subtitle}
                    </p>
                  )}
                </div>

                {featured.link && (
                  <a
                    href={featured.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-2 font-mono text-xs font-medium text-zinc-900 transition hover:border-emerald-500/60 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-emerald-500/60 dark:hover:text-emerald-300"
                  >
                    <span>{featured.link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-200/80 pt-7 md:grid-cols-3 dark:border-zinc-800/80">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                    01 · Problema / Contexto
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {featured.context}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                    02 · Arquitetura & Solução
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {featured.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                    03 · Impacto
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {featured.impact}
                  </p>
                </div>
              </div>

              <ul
                aria-label="Tecnologias e práticas aplicadas no GITER RT"
                className="mt-7 flex flex-wrap gap-2 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80"
              >
                {featured.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-zinc-200/90 bg-zinc-100/80 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondary.map((study) => (
            <article
              key={study.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition hover:border-zinc-300 sm:p-7 dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-zinc-700/90"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                    {study.category}
                  </span>
                  <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    {study.badge}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {study.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                  <div>
                    <dt className="font-mono text-[11px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                      Problema / Contexto
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {study.context}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                      Arquitetura & Solução
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {study.architecture}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
                      Impacto
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {study.impact}
                    </dd>
                  </div>
                </dl>
              </div>

              <ul
                aria-label={`Tags de ${study.title}`}
                className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80"
              >
                {study.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-zinc-200/90 bg-zinc-100/80 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-6 sm:p-7 dark:border-zinc-800/90 dark:bg-zinc-950/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                  Projetos Open Source & Laboratório
                </h3>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  github.com/{siteConfig.handle}
                </p>
              </div>
            </div>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
            >
              <span>Ver perfil completo no GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {openSourceProjects.map((repo) => (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-5 transition hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-zinc-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-mono text-sm font-semibold text-zinc-950 transition group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                      {repo.name}
                    </h4>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-3">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
