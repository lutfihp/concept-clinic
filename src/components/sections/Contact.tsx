'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

export function Contact() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <section id="contact" className="section-py bg-surface">
      <div className="container-brand">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-start"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          {/* Info */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-label-brand text-primary mb-3">{t('contact.eyebrow')}</p>
              <h2 className="text-h2 font-heading text-noir mb-4">{t('contact.title')}</h2>
            </div>

            <div className="flex flex-col gap-4">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-primary-tint text-primary flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-noir">{t('contact.address')}</p>
                  <p className="text-small-brand text-text-muted mt-0.5">Jl. [Alamat Klinik], Bandung, Jawa Barat</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-primary-tint text-primary flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-noir">Jam Operasional</p>
                  <p className="text-small-brand text-text-muted mt-0.5">{t('hours')}</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-primary-tint text-primary flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-noir">WhatsApp</p>
                  <a
                    href="https://wa.me/628xxxxxxxxxx"
                    className="text-small-brand text-primary hover:text-primary-hover transition-colors mt-0.5 block"
                  >
                    +62 8xx-xxxx-xxxx
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-[var(--radius-card)] overflow-hidden border border-line shadow-sm-brand aspect-[4/3] bg-surface-alt flex items-center justify-center">
            <div className="text-center text-text-muted p-8">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 opacity-40" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p className="text-small-brand">{t('contact.map')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
