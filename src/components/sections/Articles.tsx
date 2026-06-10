'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { useT, useLanguage } from '@/context/LanguageContext'
import { articles } from '@/data/articles'

export function Articles() {
  const t = useT()
  const { lang } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section id="articles" className="section-py bg-surface">
      <div className="container-brand">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-12"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-label-brand text-primary mb-3">{t('articles.eyebrow')}</p>
          <h2 className="text-h2 font-heading text-noir mb-4">{t('articles.title')}</h2>
          <p className="text-body-brand text-text-muted">{t('articles.sub')}</p>
        </motion.div>

        {/* Article cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={article.slug}
              className="flex flex-col rounded-[var(--radius-card)] overflow-hidden border border-line shadow-sm-brand bg-white group hover:shadow-md-brand transition-shadow"
              initial={reduced ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Thumbnail */}
              <Link href={`/articles/${article.slug}/`} className="relative aspect-video block overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title[lang]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              {/* Content */}
              <div className="flex flex-col gap-3 p-5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-label-brand text-primary">{article.category[lang]}</span>
                  <span className="text-text-muted text-xs">· {article.readingTime} min</span>
                </div>
                <h3 className="text-h3 font-heading text-noir line-clamp-2">
                  <Link href={`/articles/${article.slug}/`} className="hover:text-primary transition-colors">
                    {article.title[lang]}
                  </Link>
                </h3>
                <p className="text-small-brand text-text-muted line-clamp-2 flex-1">{article.excerpt[lang]}</p>
                <div className="flex items-center justify-between pt-2 border-t border-line mt-auto">
                  <span className="text-xs text-text-muted">{t('article.byline')}</span>
                  <Link
                    href={`/articles/${article.slug}/`}
                    className="text-xs font-medium text-primary hover:text-primary-hover transition-colors"
                  >
                    {t('article.link')} →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
