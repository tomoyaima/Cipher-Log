import type { Article } from '@/lib/articles'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import type { CISSPDomain } from '@/lib/categories'
import { Clock } from 'lucide-react'

interface ArticleCardProps {
  article: Article
  locale: string
}

export function ArticleCard({ article, locale }: ArticleCardProps) {
  const t = useTranslations()

  return (
    <article className="group flex flex-col rounded-xl border border-surface-overlay bg-surface p-5 transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-center gap-2">
        <Badge
          domain={article.domain as CISSPDomain}
          label={t(`domains.${article.domain}`)}
        />
        <span className="flex items-center gap-1 text-xs text-ink-tertiary">
          <Clock className="h-3 w-3" />
          {t('article.readingTime', { minutes: article.readingTimeMinutes })}
        </span>
      </div>

      <Link href={`/articles/${article.slug}`}>
        <h2 className="mb-2 text-base font-semibold text-ink transition-colors group-hover:text-accent">
          {article.title}
        </h2>
      </Link>

      <p className="mb-4 line-clamp-2 flex-1 text-sm text-ink-secondary">
        {article.description}
      </p>

      <div className="flex items-center justify-between">
        <time className="text-xs text-ink-tertiary">
          {formatDate(article.date, locale)}
        </time>
        <Link
          href={`/articles/${article.slug}`}
          className="text-xs font-medium text-accent hover:text-accent-dark"
        >
          {t('home.readMore')} →
        </Link>
      </div>
    </article>
  )
}
