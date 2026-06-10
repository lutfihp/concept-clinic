'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

const TESTIMONIALS = [
  {
    name: 'Siti A.',
    rating: 5,
    text: {
      id: 'Dokternya sangat teliti dan sabar. Jerawat saya yang sudah bertahun-tahun akhirnya membaik setelah beberapa sesi konsultasi.',
      en: 'The doctor was very thorough and patient. My acne, which had persisted for years, finally improved after a few consultations.',
    },
  },
  {
    name: 'Bunga R.',
    rating: 5,
    text: {
      id: 'Pelayanannya profesional dan bersih. Peralatan modern, prosedur laser hasilnya memuaskan. Highly recommended!',
      en: 'The service is professional and clean. Modern equipment, laser procedure results are satisfying. Highly recommended!',
    },
  },
  {
    name: 'Maya P.',
    rating: 5,
    text: {
      id: 'Pertama kali ke klinik kulit dan sangat puas. Dokternya menjelaskan kondisi kulit saya dengan detail dan tidak buru-buru.',
      en: 'First time at a skin clinic and very satisfied. The doctor explained my skin condition in detail without rushing.',
    },
  },
]

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export function Testimonials() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <section id="testimonials" className="section-py bg-surface-alt">
      <div className="container-brand">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-12"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-label-brand text-primary mb-3">{t('testi.eyebrow')}</p>
          <h2 className="text-h2 font-heading text-noir">{t('testi.title')}</h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, rating, text }, i) => (
            <motion.blockquote
              key={name}
              className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm-brand border border-line flex flex-col gap-4"
              initial={reduced ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 text-star">
                {Array.from({ length: rating }).map((_, j) => (
                  <StarIcon key={j} />
                ))}
              </div>
              <p className="text-body-brand text-noir flex-1 italic">&ldquo;{text.id}&rdquo;</p>
              <footer className="text-small-brand text-text-muted font-medium">— {name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
