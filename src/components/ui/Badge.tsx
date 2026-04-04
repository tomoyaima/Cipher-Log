'use client'

import { CISSP_DOMAINS, DOMAIN_COLOR } from '@/lib/categories'
import type { CISSPDomain } from '@/lib/categories'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

interface BadgeProps {
  domain: CISSPDomain
  label: string
  className?: string
  asLink?: boolean
}

export function Badge({ domain, label, className, asLink = true }: BadgeProps) {
  const domainMeta = CISSP_DOMAINS.find((d) => d.slug === domain)
  const color = domainMeta ? DOMAIN_COLOR[domainMeta.colorKey] : '#999'

  const style = {
    backgroundColor: `${color}18`,
    color,
    border: `1px solid ${color}40`,
  }

  const cls = cn(
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-opacity hover:opacity-80',
    className
  )

  if (asLink) {
    return (
      <Link href={`/category/${domain}`} className={cls} style={style}>
        {label}
      </Link>
    )
  }

  return (
    <span className={cls} style={style}>
      {label}
    </span>
  )
}
