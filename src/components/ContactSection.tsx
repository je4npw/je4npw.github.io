import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { contactChannels, siteConfig } from '@/data/portfolio'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '@/components/BrandIcons'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { SectionHeader } from '@/components/SectionHeader'

export function ContactSection() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="05"
          label="Contato & Serviços"
          title="Como podemos trabalhar juntos."
          description="Escolha a frente mais alinhada à sua demanda para uma conversa objetiva."
          headingId="contato-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {contactChannels.map((channel) => (
            <div
              key={channel.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]"
            >
              <div>
                <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                  {channel.eyebrow}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {channel.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {channel.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                {channel.actions.map((action) => {
                  const isWhatsApp = action.label === 'WhatsApp'
                  const isLinkedIn = action.label === 'LinkedIn'
                  const isGitHub = action.label === 'GitHub'

                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target={action.external ? '_blank' : undefined}
                      rel={action.external ? 'noopener noreferrer' : undefined}
                      className={
                        action.primary
                          ? 'inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-50 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white'
                          : 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition hover:border-zinc-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600'
                      }
                    >
                      {isWhatsApp && <WhatsAppIcon className="h-3.5 w-3.5" />}
                      {isLinkedIn && <LinkedInIcon className="h-3.5 w-3.5" />}
                      {isGitHub && <GitHubIcon className="h-3.5 w-3.5" />}
                      {!isWhatsApp && !isLinkedIn && !isGitHub && !action.external && (
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{action.label}</span>
                      {action.external && (
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </a>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-zinc-100/70 p-5 sm:flex-row sm:items-center sm:px-6 dark:border-zinc-800/90 dark:bg-zinc-900/50">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
              Contato direto:
            </span>
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="font-mono text-sm font-medium text-zinc-950 transition hover:text-emerald-700 dark:text-zinc-100 dark:hover:text-emerald-400"
            >
              {siteConfig.links.email}
            </a>
            <CopyEmailButton email={siteConfig.links.email} showLabel />
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>{siteConfig.location}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
