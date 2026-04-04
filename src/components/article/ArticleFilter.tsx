'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { X } from 'lucide-react'
import type { Article } from '@/lib/articles'
import { FeaturedArticle } from './FeaturedArticle'
import { ArticleGrid } from './ArticleGrid'

interface ArticleFilterProps {
  allArticles: Article[]
  locale: string
}

export function ArticleFilter({ allArticles, locale }: ArticleFilterProps) {
  const t = useTranslations()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  // URLパラメータからフィルターを初期化
  useEffect(() => {
    const tag = searchParams.get('tag')
    if (tag) setSelectedTag(tag)
  }, [searchParams])

  const domains = useMemo(() => {
    const seen = new Set<string>()
    return allArticles.map((a) => a.domain).filter((d) => d && !seen.has(d) && seen.add(d))
  }, [allArticles])

  const tags = useMemo(() => {
    const seen = new Set<string>()
    return allArticles
      .flatMap((a) => a.tags)
      .filter((tag) => tag && !seen.has(tag) && seen.add(tag))
  }, [allArticles])

  const isFiltering = selectedDomain !== null || selectedTag !== null

  const filtered = useMemo(() => {
    return allArticles.filter((a) => {
      if (selectedDomain && a.domain !== selectedDomain) return false
      if (selectedTag && !a.tags.includes(selectedTag)) return false
      return true
    })
  }, [allArticles, selectedDomain, selectedTag])

  const featured = useMemo(() => allArticles.filter((a) => a.featured), [allArticles])
  const latest = useMemo(() => allArticles.filter((a) => !a.featured), [allArticles])

  function clearFilters() {
    setSelectedDomain(null)
    setSelectedTag(null)
    router.replace(window.location.pathname)
  }

  return (
    <div className="space-y-8">
      {/* Filter bar */}
      <div className="space-y-3">
        {/* Domain pills */}
        {domains.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {domains.map((domain) => (
              <button
                key={domain}
                onClick={() => setSelectedDomain(selectedDomain === domain ? null : domain)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedDomain === domain
                    ? 'border-accent bg-accent text-white'
                    : 'border-surface-overlay text-ink-secondary hover:border-accent hover:text-accent'
                }`}
              >
                {t(`domains.${domain}`)}
              </button>
            ))}
          </div>
        )}

        {/* Tag pills */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  selectedTag === tag
                    ? 'border-accent bg-accent-muted text-accent'
                    : 'border-surface-overlay text-ink-tertiary hover:border-accent hover:text-accent'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        {/* Clear button */}
        {isFiltering && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-ink-tertiary hover:text-ink"
          >
            <X className="h-3 w-3" />
            {t('search.clearFilters')}
          </button>
        )}
      </div>

      {/* Results */}
      {isFiltering ? (
        filtered.length > 0 ? (
          <ArticleGrid articles={filtered} locale={locale} />
        ) : (
          <div className="py-20 text-center">
            <p className="text-ink-tertiary">{t('search.noResults')}</p>
          </div>
        )
      ) : (
        <>
          {featured.length > 0 && (
            <section>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
                {t('home.featured')}
              </h2>
              <div className="space-y-4">
                {featured.map((article) => (
                  <FeaturedArticle key={article.id} article={article} locale={locale} />
                ))}
              </div>
            </section>
          )}
          {latest.length > 0 && (
            <section>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
                {t('home.latest')}
              </h2>
              <ArticleGrid articles={latest} locale={locale} />
            </section>
          )}
          {featured.length === 0 && latest.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-ink-tertiary">No articles yet. Check back soon.</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
