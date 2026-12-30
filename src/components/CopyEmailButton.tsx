'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CopyEmailButtonProps {
  email: string
  className?: string
  showLabel?: boolean
}

export function CopyEmailButton({
  email,
  className = '',
  showLabel = false,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'E-mail copiado' : `Copiar e-mail ${email}`}
      title={copied ? 'Copiado!' : 'Copiar e-mail'}
      className={`inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100 ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {showLabel && <span>{copied ? 'Copiado' : 'Copiar'}</span>}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Endereço de e-mail copiado para a área de transferência.' : ''}
      </span>
    </button>
  )
}
