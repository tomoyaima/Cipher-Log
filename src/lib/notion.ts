import { Client } from '@notionhq/client'
import { NotionToMarkdown } from 'notion-to-md'
import { unstable_cache } from 'next/cache'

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

const notion = new Client({ auth: process.env.NOTION_API_KEY })
const n2m = new NotionToMarkdown({ notionClient: notion })

function calcReadingTime(text: string | undefined): number {
  if (!text) return 1
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / 200)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toArticle(page: any, body: string): Article {
  const p = page.properties
  return {
    id: page.id,
    title: p.Title?.title?.[0]?.plain_text ?? '',
    description: p.Description?.rich_text?.[0]?.plain_text ?? '',
    date: p.Date?.date?.start ?? '',
    locale: p.Locale?.select?.name ?? 'ja',
    slug: p.Slug?.rich_text?.[0]?.plain_text ?? '',
    domain: p.Domain?.select?.name ?? '',
    featured: p.Featured?.checkbox ?? false,
    tags: p.Tags?.multi_select?.map((t: { name: string }) => t.name) ?? [],
    body,
    readingTimeMinutes: calcReadingTime(body),
  }
}

async function fetchPublishedArticles(): Promise<Article[]> {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      property: 'Status',
      select: { equals: 'Published' },
    },
    sorts: [{ property: 'Date', direction: 'descending' }],
  })

  const articles = await Promise.all(
    response.results.map(async (page) => {
      const mdBlocks = await n2m.pageToMarkdown(page.id)
      const body = n2m.toMarkdownString(mdBlocks).parent ?? ''
      return toArticle(page, body)
    })
  )

  return articles
}

async function fetchArticleBySlug(slug: string, locale: string): Promise<Article | undefined> {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      and: [
        { property: 'Status', select: { equals: 'Published' } },
        { property: 'Slug', rich_text: { equals: slug } },
        { property: 'Locale', select: { equals: locale } },
      ],
    },
  })

  if (response.results.length === 0) return undefined

  const page = response.results[0]
  const mdBlocks = await n2m.pageToMarkdown(page.id)
  const body = n2m.toMarkdownString(mdBlocks).parent ?? ''
  return toArticle(page, body)
}

// キャッシュ付きエクスポート（revalidate: 60秒）
export const getPublishedArticles = unstable_cache(
  fetchPublishedArticles,
  ['published-articles'],
  { revalidate: 60 }
)

export const getArticleBySlugFromNotion = unstable_cache(
  (slug: string, locale: string) => fetchArticleBySlug(slug, locale),
  ['article-by-slug'],
  { revalidate: 60 }
)
