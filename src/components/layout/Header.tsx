'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { Shield, Menu, X, Languages } from 'lucide-react'

export function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'ja' : 'en'
    router.replace(pathname, { locale: nextLocale })
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-surface-overlay bg-surface/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink" onClick={() => setMenuOpen(false)}>
          <Shield className="h-5 w-5 text-accent" strokeWidth={2} />
          <span className="text-lg tracking-tight">CipherLog</span>
        </Link>

        <nav className="flex items-center gap-6">
          {/* Desktop links */}
          <Link href="/" className="hidden text-sm text-ink-secondary transition-colors hover:text-ink sm:block">
            {t('home')}
          </Link>
          <Link href="/about" className="hidden text-sm text-ink-secondary transition-colors hover:text-ink sm:block">
            {t('about')}
          </Link>

          {/* Hamburger button (all sizes) */}
          <button
            className="flex items-center"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="メニューを開く"
          >
            {menuOpen ? <X className="h-5 w-5 text-ink" /> : <Menu className="h-5 w-5 text-ink" />}
          </button>
        </nav>
      </div>

      {/* Dropdown menu */}
      {menuOpen && (
        <div className="border-t border-surface-overlay bg-surface/95 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col py-3 gap-1">
              {/* Mobile-only nav links */}
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-surface-subtle hover:text-ink sm:hidden"
                onClick={() => setMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                href="/about"
                className="rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-surface-subtle hover:text-ink sm:hidden"
                onClick={() => setMenuOpen(false)}
              >
                {t('about')}
              </Link>

              {/* Divider (mobile only) */}
              <div className="my-1 border-t border-surface-overlay sm:hidden" />

              {/* Language switcher (all sizes) */}
              <button
                onClick={toggleLocale}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-surface-subtle hover:text-ink text-left"
              >
                <Languages className="h-4 w-4" />
                {locale === 'en' ? '日本語に切り替え' : 'Switch to English'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
