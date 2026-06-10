'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

const TRUST_ITEMS = [
  {
    keyTitle: 'trust.1.title',
    keySub: 'trust.1.sub',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    keyTitle: 'trust.2.title',
    keySub: 'trust.2.sub',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    keyTitle: 'trust.3.title',
    keySub: 'trust.3.sub',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
]

export function TrustBar() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <section className="bg-noir py-10">
      <div className="container-brand">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
          {TRUST_ITEMS.map(({ keyTitle, keySub, icon }, i) => (
            <motion.div
              key={keyTitle}
              className="flex items-start gap-4"
              initial={reduced ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-primary-soft flex-shrink-0 mt-0.5">{icon}</div>
              <div>
                <p className="font-heading font-semibold text-white text-sm">{t(keyTitle)}</p>
                <p className="text-text-on-dark/50 text-xs mt-0.5">{t(keySub)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
