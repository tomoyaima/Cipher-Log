import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type Article = {
  id: string
  title: string
  description: string
  date: string
  locale: 'en' | 'ja'
  slug: string
  domain: string
  featured: boolean
  tags: string[]
  body: string
  readingTimeMinutes: number
}

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles')

function calcReadingTime(text: string): number {
  if (!text) return 1
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / 200)
}

function loadArticle(filePath: string): Article {
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const slug = data.slug ?? path.basename(filePath, path.extname(filePath))
  return {
    id: slug,
    title: data.title ?? '',
    description: data.description ?? '',
    date: data.date ? String(data.date) : '',
    locale: data.locale ?? 'ja',
    slug,
    domain: data.domain ?? '',
    featured: data.featured ?? false,
    tags: Array.isArray(data.tags) ? data.tags : [],
    body: content,
    readingTimeMinutes: calcReadingTime(content),
  }
}

function loadAllArticles(): Article[] {
  const articles: Article[] = []
  for (const locale of ['ja', 'en']) {
    const dir = path.join(ARTICLES_DIR, locale)
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue
      articles.push(loadArticle(path.join(dir, file)))
    }
  }
  return articles.sort((a, b) => b.date.localeCompare(a.date))
}

export function getPublishedArticles(): Article[] {
  return loadAllArticles()
}

export function getArticleBySlugFromMdx(slug: string, locale: string): Article | undefined {
  return loadAllArticles().find((a) => a.slug === slug && a.locale === locale)
}
