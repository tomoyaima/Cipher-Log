import type { Article } from '@/lib/articles'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import type { CISSPDomain } from '@/lib/categories'
import { Clock, ArrowRight } from 'lucide-react'

interface FeaturedArticleProps {
  article: Article
  locale: string
}

export function FeaturedArticle({ article, locale }: FeaturedArticleProps) {
  const t = useTranslations()

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-surface-overlay bg-gradient-to-br from-accent-muted to-surface p-8">
      <div className="absolute right-0 top-0 h-48 w-48 translate-x-16 -translate-y-16 rounded-full bg-accent/5" />

      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-white">
            {t('home.featured')}
          </span>
          <Badge
            domain={article.domain as CISSPDomain}
            label={t(`domains.${article.domain}`)}
          />
        </div>

        <Link href={`/articles/${article.slug}`}>
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-3xl">
            {article.title}
          </h2>
        </Link>

        <p className="mb-6 text-base text-ink-secondary">{article.description}</p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-sm text-ink-tertiary">
            <time>{formatDate(article.date, locale)}</time>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {t('article.readingTime', { minutes: article.readingTimeMinutes })}
            </span>
          </div>

          <Link
            href={`/articles/${article.slug}`}
            className="flex items-center gap-1 font-medium text-accent hover:text-accent-dark"
          >
            {t('home.readMore')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}
