import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/layout/SidebarLayout'
import { ArticleGrid } from '@/components/article/ArticleGrid'
import { Badge } from '@/components/ui/Badge'
import { getArticlesByDomain } from '@/lib/articles'
import { CISSP_DOMAINS } from '@/lib/categories'
import type { CISSPDomain } from '@/lib/categories'
import { routing } from '@/i18n/routing'

interface CategoryPageProps {
  params: Promise<{ locale: string; domain: string }>
}

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CISSP_DOMAINS.map(({ slug }) => ({ locale, domain: slug }))
  )
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { locale, domain } = await params
  const t = await getTranslations({ locale, namespace: 'domains' })
  const key = domain as CISSPDomain
  return { title: t(key) }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { locale, domain } = await params
  const isValid = CISSP_DOMAINS.some((d) => d.slug === domain)
  if (!isValid) notFound()

  const articles = await getArticlesByDomain(domain, locale)

  return (
    <SidebarLayout>
      <CategoryContent articles={articles} domain={domain as CISSPDomain} locale={locale} />
    </SidebarLayout>
  )
}

function CategoryContent({
  articles,
  domain,
  locale,
}: {
  articles: Awaited<ReturnType<typeof getArticlesByDomain>>
  domain: CISSPDomain
  locale: string
}) {
  const t = useTranslations()

  return (
    <div>
      <header className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
          {t('category.articlesIn')}
        </p>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-ink">{t(`domains.${domain}`)}</h1>
          <Badge domain={domain} label={t(`domains.${domain}`)} />
        </div>
      </header>

      {articles.length > 0 ? (
        <ArticleGrid articles={articles} locale={locale} />
      ) : (
        <div className="py-20 text-center">
          <p className="text-ink-tertiary">No articles in this domain yet.</p>
        </div>
      )}
    </div>
  )
}
