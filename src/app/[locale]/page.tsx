import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/layout/SidebarLayout'
import { ArticleFilter } from '@/components/article/ArticleFilter'
import { StatsBar } from '@/components/home/StatsBar'
import { getArticlesByLocale } from '@/lib/articles'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return { title: t('tagline') }
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const articles = await getArticlesByLocale(locale)

  const domainCount = new Set(articles.map((a) => a.domain).filter(Boolean)).size
  const tagCount = new Set(articles.flatMap((a) => a.tags)).size

  return (
    <SidebarLayout>
      <div className="space-y-8">
        <StatsBar
          articleCount={articles.length}
          domainCount={domainCount}
          tagCount={tagCount}
        />
        <ArticleFilter allArticles={articles} locale={locale} />
      </div>
    </SidebarLayout>
  )
}
