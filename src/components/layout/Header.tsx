'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { LocaleSwitcher } from '@/components/ui/LocaleSwitcher'
import { Shield, Menu, X } from 'lucide-react'

export function Header() {
  const t = useTranslations('nav')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-surface-overlay bg-surface/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink" onClick={() => setMenuOpen(false)}>
          <Shield className="h-5 w-5 text-accent" strokeWidth={2} />
          <span className="text-lg tracking-tight">CipherLog</span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          {/* Desktop links */}
          <Link href="/" className="hidden text-sm text-ink-secondary transition-colors hover:text-ink sm:block">
            {t('home')}
          </Link>
          <Link href="/about" className="hidden text-sm text-ink-secondary transition-colors hover:text-ink sm:block">
            {t('about')}
          </Link>
          <LocaleSwitcher />

          {/* Hamburger button (mobile only) */}
          <button
            className="flex items-center sm:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="メニューを開く"
          >
            {menuOpen ? <X className="h-5 w-5 text-ink" /> : <Menu className="h-5 w-5 text-ink" />}
          </button>
        </nav>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-surface-overlay bg-surface/95 backdrop-blur-sm sm:hidden">
          <div className="flex flex-col px-4 py-3 gap-1">
            <Link
              href="/"
              className="rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-surface-subtle hover:text-ink"
              onClick={() => setMenuOpen(false)}
            >
              {t('home')}
            </Link>
            <Link
              href="/about"
              className="rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-surface-subtle hover:text-ink"
              onClick={() => setMenuOpen(false)}
            >
              {t('about')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
