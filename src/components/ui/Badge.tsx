import { CISSP_DOMAINS, DOMAIN_COLOR } from '@/lib/categories'
import type { CISSPDomain } from '@/lib/categories'
import { cn } from '@/lib/utils'

interface BadgeProps {
  domain: CISSPDomain
  label: string
  className?: string
}

export function Badge({ domain, label, className }: BadgeProps) {
  const domainMeta = CISSP_DOMAINS.find((d) => d.slug === domain)
  const color = domainMeta ? DOMAIN_COLOR[domainMeta.colorKey] : '#999'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        className
      )}
      style={{
        backgroundColor: `${color}18`,
        color,
        border: `1px solid ${color}40`,
      }}
    >
      {label}
    </span>
  )
}
