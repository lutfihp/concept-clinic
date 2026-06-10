'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

const DOCTORS = [
  { name: 'dr. Rania Putri, SpKK', image: '/images/doctor-1.jpg', bioKey: 'doctor.bio.1' },
  { name: 'dr. Alicia Mahendra, SpKK', image: '/images/doctor-2.jpg', bioKey: 'doctor.bio.2' },
]

export function Doctors() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <section id="doctors" className="section-py bg-surface">
      <div className="container-brand">
        {/* Header */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-12"
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-label-brand text-primary mb-3">{t('doctors.eyebrow')}</p>
          <h2 className="text-h2 font-heading text-noir">{t('doctors.title')}</h2>
        </motion.div>

        {/* Doctor cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {DOCTORS.map(({ name, image, bioKey }, i) => (
            <motion.article
              key={name}
              className="flex flex-col gap-4"
              initial={reduced ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
            >
              {/* Doctor photo */}
              <div className="relative aspect-[3/4] rounded-[var(--radius-card)] overflow-hidden shadow-md-brand">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-heading font-semibold text-white text-base">{name}</p>
                  <p className="text-text-on-dark/70 text-xs mt-0.5">{t('doctor.title')}</p>
                </div>
              </div>
              {/* Bio */}
              <p className="text-small-brand text-text-muted px-1">{t(bioKey)}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
