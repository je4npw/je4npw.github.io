import { Code2, Compass, Database, Server } from 'lucide-react'
import { stackLayers, type StackLayer } from '@/data/portfolio'
import { SectionHeader } from '@/components/SectionHeader'

const iconMap: Record<StackLayer['icon'], typeof Code2> = {
  code: Code2,
  database: Database,
  server: Server,
  compass: Compass,
}

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="03"
          label="Stack & Ambiente"
          title="Ferramentas escolhidas por longevidade, velocidade e previsibilidade em produção."
          headingId="stack-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {stackLayers.map((layer) => {
            const Icon = iconMap[layer.icon]
            return (
              <div
                key={layer.id}
                className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/90 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    {layer.name}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {layer.summary}
                </p>

                <ul
                  aria-label={`Tecnologias da camada ${layer.name}`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {layer.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-zinc-200/90 bg-zinc-100/80 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
