import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { CISSP_DOMAINS, DOMAIN_COLOR } from '@/lib/categories'
import { Clock } from 'lucide-react'

const recentCertifications = [
  { name: 'Associate of ISC2', org: 'ISC2', issued: '2026年4月' },
  { name: 'Azure Developer Associate', org: 'Microsoft', issued: '2025年7月' },
  { name: '情報処理安全確保支援士', org: 'IPA', issued: '2024年12月' },
]

export function Sidebar() {
  const t = useTranslations()

  return (
    <aside className="w-64 shrink-0">
      <div className="sticky top-20 space-y-4">
        {/* CISSP Domains */}
        <div className="rounded-xl border border-surface-overlay bg-surface-subtle p-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
            {t('sidebar.cisspdDomains')}
          </h3>
          <ul className="space-y-1">
            {CISSP_DOMAINS.map(({ slug, colorKey }) => (
              <li key={slug}>
                <Link
                  href={`/category/${slug}`}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: DOMAIN_COLOR[colorKey] }}
                  />
                  <span className="line-clamp-1">
                    {t(`domains.${slug}`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-surface-overlay bg-surface-subtle p-4">
          <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
            <Clock className="h-3 w-3" />
            {t('sidebar.recentActivity')}
          </h3>
          <ul className="space-y-3">
            {recentCertifications.map((cert) => (
              <li key={cert.name} className="text-sm">
                <p className="font-medium text-ink leading-snug">{cert.name}</p>
                <p className="text-xs text-ink-tertiary">{cert.org} · {cert.issued}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  )
}
