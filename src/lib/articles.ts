import {
  getPublishedArticles,
  getArticleBySlugFromNotion,
} from './notion'

export type { Article } from './notion'

export async function getArticlesByLocale(locale: string) {
  const articles = await getPublishedArticles()
  return articles.filter((a) => a.locale === locale)
}

export async function getFeaturedArticles(locale: string) {
  const articles = await getArticlesByLocale(locale)
  return articles.filter((a) => a.featured)
}

export async function getArticleBySlug(slug: string, locale: string) {
  return getArticleBySlugFromNotion(slug, locale)
}

export async function getArticlesByDomain(domain: string, locale: string) {
  const articles = await getArticlesByLocale(locale)
  return articles.filter((a) => a.domain === domain)
}
