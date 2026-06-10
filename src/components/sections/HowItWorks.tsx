'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

const STEPS = [
  { keyT: 'how.1.t', keyS: 'how.1.s', num: '01' },
  { keyT: 'how.2.t', keyS: 'how.2.s', num: '02' },
  { keyT: 'how.3.t', keyS: 'how.3.s', num: '03' },
  { keyT: 'how.4.t', keyS: 'how.4.s', num: '04' },
]

export function HowItWorks() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <section id="how-it-works" className="section-py bg-surface-sage">
      <div className="container-brand">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-14"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-label-brand text-primary mb-3">{t('how.eyebrow')}</p>
          <h2 className="text-h2 font-heading text-noir mb-4">{t('how.title')}</h2>
          <p className="text-body-brand text-text-muted">{t('how.sub')}</p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(({ keyT, keyS, num }, i) => (
            <motion.div
              key={num}
              className="relative flex flex-col gap-3 bg-white rounded-[var(--radius-card)] p-6 shadow-sm-brand border border-line"
              initial={reduced ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="font-heading text-4xl font-bold text-primary-soft leading-none select-none">
                {num}
              </span>
              <h3 className="text-h3 font-heading text-noir">{t(keyT)}</h3>
              <p className="text-small-brand text-text-muted">{t(keyS)}</p>
              {/* Connector line on desktop */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-9 -right-3 w-6 h-px bg-line-strong z-10" aria-hidden="true" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
