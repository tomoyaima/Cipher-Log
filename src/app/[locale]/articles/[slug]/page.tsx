import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { SidebarLayout } from '@/components/layout/SidebarLayout'
import { ArticleBody } from '@/components/article/ArticleBody'
import { Badge } from '@/components/ui/Badge'
import { Link } from '@/i18n/navigation'
import { getArticleBySlug, getArticlesByLocale } from '@/lib/articles'
import type { Article } from '@/lib/articles'
import { formatDate } from '@/lib/utils'
import type { CISSPDomain } from '@/lib/categories'
import { Clock, ChevronLeft } from 'lucide-react'
import { ShareButtons } from '@/components/article/ShareButtons'
import { routing } from '@/i18n/routing'

interface ArticlePageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateStaticParams() {
  return (
    await Promise.all(
      routing.locales.map(async (locale) => {
        const articles = await getArticlesByLocale(locale)
        return articles.map(({ slug }) => ({ locale, slug }))
      })
    )
  ).flat()
}

const SITE_URL = 'https://cipher-log.vercel.app'

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const article = await getArticleBySlug(slug, locale)
  if (!article) return {}

  const url = `${SITE_URL}/${locale}/articles/${slug}`
  const ogImage = `/api/og?title=${encodeURIComponent(article.title)}&description=${encodeURIComponent(article.description)}&domain=${encodeURIComponent(article.domain)}`

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      tags: article.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [ogImage],
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { locale, slug } = await params
  const article = await getArticleBySlug(slug, locale)
  if (!article) notFound()

  const articleUrl = `${SITE_URL}/${locale}/articles/${slug}`

  return (
    <SidebarLayout>
      <ArticleContent article={article} locale={locale} url={articleUrl} />
    </SidebarLayout>
  )
}

function ArticleContent({ article, locale, url }: { article: Article; locale: string; url: string }) {
  const t = useTranslations()

  return (
    <article className="max-w-article">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm text-ink-tertiary hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" />
        {t('article.backToHome')}
      </Link>

      <header className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge
            domain={article.domain as CISSPDomain}
            label={t(`domains.${article.domain}`)}
          />
          <span className="flex items-center gap-1 text-xs text-ink-tertiary">
            <Clock className="h-3 w-3" />
            {t('article.readingTime', { minutes: article.readingTimeMinutes })}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {article.title}
        </h1>

        <p className="text-lg text-ink-secondary">{article.description}</p>

        <div className="flex items-center justify-between border-t border-surface-overlay pt-4">
          <time className="text-sm text-ink-tertiary">
            {t('article.publishedOn', { date: formatDate(article.date, locale) })}
          </time>
          <ShareButtons title={article.title} url={url} />
        </div>
      </header>

      <ArticleBody markdown={article.body} />

      <footer className="mt-12 border-t border-surface-overlay pt-6 space-y-4">
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/?tag=${encodeURIComponent(tag)}`}
                className="rounded-full bg-surface-subtle px-3 py-1 text-xs text-ink-secondary transition-colors hover:bg-accent-muted hover:text-accent"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs text-ink-tertiary">
            {locale === 'ja' ? 'この記事をシェア' : 'Share this article'}
          </span>
          <ShareButtons title={article.title} url={url} />
        </div>
      </footer>
    </article>
  )
}
