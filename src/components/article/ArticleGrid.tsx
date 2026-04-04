import type { Article } from '@/lib/articles'
import { ArticleCard } from './ArticleCard'

interface ArticleGridProps {
  articles: Article[]
  locale: string
}

export function ArticleGrid({ articles, locale }: ArticleGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} locale={locale} />
      ))}
    </div>
  )
}
