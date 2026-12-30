import { ArrowUp } from 'lucide-react'
import { siteConfig } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-10 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
            &copy; 2026 {siteConfig.name} ({siteConfig.handle})
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
            {siteConfig.location} · Arquitetura SaaS, IA Aplicada & Consultoria de TI
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <a
            href={siteConfig.links.giter}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            giter.info
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1 text-zinc-700 transition hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
          >
            <span>Topo</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
