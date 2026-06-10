'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const LIST_ITEMS = [
  { keyTitle: 'about.li1.t', keySub: 'about.li1.s' },
  { keyTitle: 'about.li2.t', keySub: 'about.li2.s' },
  { keyTitle: 'about.li3.t', keySub: 'about.li3.s' },
]

export function About() {
  const t = useT()
  const reduced = useReducedMotion()

  const slideIn = (dir: 'left' | 'right') =>
    reduced
      ? undefined
      : { hidden: { opacity: 0, x: dir === 'left' ? -40 : 40 }, visible: { opacity: 1, x: 0 } }

  return (
    <section id="about" className="section-py bg-surface">
      <div className="container-brand grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image side */}
        <motion.div
          className="relative aspect-[4/5] rounded-[var(--radius-card)] overflow-hidden shadow-lg-brand"
          variants={slideIn('left')}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <Image
            src="/images/about.jpg"
            alt={t('about.eyebrow')}
            fill
            className="object-cover"
          />
          {/* Badge overlay */}
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-[var(--radius-sm)] px-4 py-3 shadow-md-brand">
            <p className="font-heading font-semibold text-noir text-sm">{t('about.badge.t')}</p>
            <p className="text-text-muted text-xs mt-0.5">{t('about.badge.s')}</p>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div
          className="flex flex-col gap-6"
          variants={slideIn('right')}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <p className="text-label-brand text-primary">{t('about.eyebrow')}</p>
          <h2 className="text-h2 font-heading text-noir">{t('about.title')}</h2>
          <p className="text-body-brand text-text-muted">{t('about.body')}</p>

          <ul className="flex flex-col gap-4 mt-2">
            {LIST_ITEMS.map(({ keyTitle, keySub }) => (
              <li key={keyTitle} className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-primary-tint text-primary flex-shrink-0 flex items-center justify-center">
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-noir text-sm">{t(keyTitle)}</p>
                  <p className="text-text-muted text-small-brand">{t(keySub)}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
