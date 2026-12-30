import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react'
import { heroContent, siteConfig } from '@/data/portfolio'
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons'
import { CopyEmailButton } from '@/components/CopyEmailButton'

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-emerald-500/[0.06] via-transparent to-transparent dark:from-emerald-500/[0.09]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/90 px-3.5 py-1.5 font-mono text-xs text-zinc-700 shadow-xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
          <span
            className="animate-pulse-soft h-2 w-2 shrink-0 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          <span>{heroContent.eyebrow}</span>
        </div>

        <h1
          id="hero-heading"
          className="mt-7 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-zinc-950 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-zinc-50"
        >
          {heroContent.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
          {heroContent.subtitle}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href={heroContent.primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-zinc-50 shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf9] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white dark:focus-visible:ring-offset-[#09090b]"
          >
            <span>{heroContent.primaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={heroContent.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white/90 px-5 py-3 text-sm font-medium text-zinc-900 transition hover:border-zinc-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 dark:border-zinc-700/80 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <span>{heroContent.secondaryCta.label}</span>
            <ArrowDown className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-zinc-600 dark:text-zinc-400">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
            /
          </span>

          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <span
            className="hidden text-zinc-300 sm:inline dark:text-zinc-700"
            aria-hidden="true"
          >
            /
          </span>

          <div className="inline-flex items-center gap-2">
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs transition hover:text-zinc-950 sm:text-sm dark:hover:text-zinc-100"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.links.email}</span>
            </a>
            <CopyEmailButton email={siteConfig.links.email} />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-200/80 dark:border-zinc-800/90 dark:bg-zinc-800/80 md:grid-cols-3">
          {heroContent.proofStrip.map((item) => (
            <div
              key={item.label}
              className="bg-white/95 p-5 dark:bg-[#111114]/95"
            >
              <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-zinc-500 dark:text-zinc-500">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
