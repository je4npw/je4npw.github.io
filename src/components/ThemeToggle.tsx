'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const syncFromDom = () => {
      const isDark = document.documentElement.classList.contains('dark')
      setTheme(isDark ? 'dark' : 'light')
    }
    syncFromDom()

    const onStorage = (event: StorageEvent) => {
      if (event.key !== 'theme') return
      const nextIsDark = event.newValue !== 'light'
      const root = document.documentElement
      root.classList.toggle('dark', nextIsDark)
      root.dataset.theme = nextIsDark ? 'dark' : 'light'
      root.style.colorScheme = nextIsDark ? 'dark' : 'light'
      setTheme(nextIsDark ? 'dark' : 'light')
    }

    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function toggleTheme() {
    const root = document.documentElement
    const nextTheme = root.classList.contains('dark') ? 'light' : 'dark'
    const isDark = nextTheme === 'dark'

    root.classList.toggle('dark', isDark)
    root.dataset.theme = nextTheme
    root.style.colorScheme = nextTheme
    setTheme(nextTheme)

    try {
      window.localStorage.setItem('theme', nextTheme)
    } catch {
      // Ignore storage restrictions
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
      }
      title={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/90 bg-white/80 text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
    >
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
      <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
    </button>
  )
}
