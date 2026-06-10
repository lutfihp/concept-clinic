'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import type { Article } from '@/data/articles'

interface Props {
  article: Article
}

export function ArticlePageClient({ article }: Props) {
  const { lang } = useLanguage()

  return (
    <>
      <Nav />
      <main className="bg-surface min-h-screen pt-16">
        {/* Hero image */}
        <div className="relative w-full aspect-[16/7] max-h-[480px] overflow-hidden">
          <Image
            src={article.image}
            alt={article.title[lang]}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-transparent" />
        </div>

        {/* Article content */}
        <div className="container-brand py-12 max-w-3xl">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-label-brand text-primary">{article.category[lang]}</span>
            <span className="text-text-muted text-xs">·</span>
            <time className="text-text-muted text-xs">{article.date}</time>
            <span className="text-text-muted text-xs">·</span>
            <span className="text-text-muted text-xs">{article.readingTime} min read</span>
          </div>

          <h1 className="text-h2 font-heading text-noir mb-4">{article.title[lang]}</h1>
          <p className="text-body-brand text-text-muted mb-8 border-l-2 border-primary pl-4 italic">
            {article.excerpt[lang]}
          </p>

          {/* Body — paragraphs split by blank lines */}
          <div className="flex flex-col gap-5">
            {article.content[lang].split('\n\n').map((para, i) => (
              <p key={i} className="text-body-brand text-noir leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-line">
            <Link
              href="/#articles"
              className="inline-flex items-center gap-2 text-small-brand text-primary hover:text-primary-hover transition-colors font-medium"
            >
              ← Kembali ke Artikel
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
