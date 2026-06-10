import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { articles } from '@/data/articles'
import { ArticlePageClient } from '@/components/ArticlePageClient'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return articles.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find(a => a.slug === slug)
  if (!article) return {}
  return {
    title: `${article.title.id} — NOIRE`,
    description: article.excerpt.id,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = articles.find(a => a.slug === slug)
  if (!article) notFound()

  return <ArticlePageClient article={article} />
}
