import {
  getPublishedArticles,
  getArticleBySlugFromMdx,
} from './mdx'

export type { Article } from './mdx'

export async function getArticlesByLocale(locale: string) {
  const articles = getPublishedArticles()
  return articles.filter((a) => a.locale === locale)
}

export async function getFeaturedArticles(locale: string) {
  const articles = await getArticlesByLocale(locale)
  return articles.filter((a) => a.featured)
}

export async function getArticleBySlug(slug: string, locale: string) {
  return getArticleBySlugFromMdx(slug, locale)
}

export async function getArticlesByDomain(domain: string, locale: string) {
  const articles = await getArticlesByLocale(locale)
  return articles.filter((a) => a.domain === domain)
}
