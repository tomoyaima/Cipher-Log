'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export function LocaleSwitcher() {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const toggle = () => {
    const nextLocale = locale === 'en' ? 'ja' : 'en'
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <button
      onClick={toggle}
      className={cn(
        'rounded-md border border-surface-overlay px-3 py-1 text-sm font-medium',
        'text-ink-secondary hover:border-accent hover:text-accent',
        'transition-colors duration-150'
      )}
    >
      {locale === 'en' ? '日本語' : 'English'}
    </button>
  )
}
