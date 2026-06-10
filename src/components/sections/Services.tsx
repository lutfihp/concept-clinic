'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

const SERVICES = [
  { keyTitle: 'service.1.title', keyDesc: 'service.1.desc', icon: '🩺' },
  { keyTitle: 'service.2.title', keyDesc: 'service.2.desc', icon: '✨' },
  { keyTitle: 'service.3.title', keyDesc: 'service.3.desc', icon: '🌸' },
  { keyTitle: 'service.4.title', keyDesc: 'service.4.desc', icon: '💡' },
  { keyTitle: 'service.5.title', keyDesc: 'service.5.desc', icon: '💧' },
  { keyTitle: 'service.6.title', keyDesc: 'service.6.desc', icon: '⏳' },
]

export function Services() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <section id="services" className="section-py bg-surface-alt">
      <div className="container-brand">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-12"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-label-brand text-primary mb-3">{t('services.eyebrow')}</p>
          <h2 className="text-h2 font-heading text-noir mb-4">{t('services.title')}</h2>
          <p className="text-body-brand text-text-muted">{t('services.sub')}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ keyTitle, keyDesc, icon }, i) => (
            <motion.article
              key={keyTitle}
              className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm-brand border border-line flex flex-col gap-3 group hover:shadow-md-brand transition-shadow"
              initial={reduced ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <div className="text-2xl">{icon}</div>
              <h3 className="text-h3 font-heading text-noir">{t(keyTitle)}</h3>
              <p className="text-small-brand text-text-muted flex-1">{t(keyDesc)}</p>
              <a
                href="#appointment"
                className="text-xs font-medium text-primary hover:text-primary-hover transition-colors self-start"
              >
                {t('service.link')} →
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
