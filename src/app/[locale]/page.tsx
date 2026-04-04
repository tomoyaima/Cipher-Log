import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/layout/SidebarLayout'
import { ArticleFilter } from '@/components/article/ArticleFilter'
import { StatsBar } from '@/components/home/StatsBar'
import { getArticlesByLocale } from '@/lib/articles'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

const SITE_URL = 'https://cipher-log.vercel.app'

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  const title = t('tagline')
  const description = 'In-depth security articles covering CISSP domains, AWS, and Azure security.'

  return {
    title,
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/${locale}`,
      title: `${title} | CipherLog`,
      description,
      images: [{ url: `/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`, width: 1200, height: 630, alt: 'CipherLog' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | CipherLog`,
      description,
      images: [`/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`],
    },
  }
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
