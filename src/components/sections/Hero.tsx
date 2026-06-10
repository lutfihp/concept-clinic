'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

export function Hero() {
  const t = useT()
  const reduced = useReducedMotion()

  const variants = reduced ? {} : fadeUp
  const containerVariants = reduced ? {} : stagger

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-surface pt-16"
    >
      {/* Background arch image */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[55%] pointer-events-none select-none">
        <div className="relative h-full w-full">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            className="object-cover object-top"
            priority
            aria-hidden="true"
          />
          {/* Gradient overlay fading into background */}
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
        </div>
      </div>

      <div className="container-brand relative z-10 section-py grid md:grid-cols-2 gap-8 items-center">
        {/* Text content */}
        <motion.div
          className="flex flex-col gap-6 max-w-xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.p
            variants={variants}
            transition={{ duration: 0.5 }}
            className="text-label-brand text-primary"
          >
            {t('hero.eyebrow')}
          </motion.p>

          {/* H1 */}
          <motion.h1
            variants={variants}
            transition={{ duration: 0.55 }}
            className="text-hero font-heading text-noir"
          >
            {t('hero.h1').replace(t('hero.h1.em'), '').trim()}{' '}
            <em className="not-italic text-primary">{t('hero.h1.em')}</em>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={variants}
            transition={{ duration: 0.55 }}
            className="text-body-brand text-text-muted max-w-md"
          >
            {t('hero.sub')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={variants}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#appointment"
              className="inline-flex items-center px-6 py-3 rounded-pill bg-primary text-white font-medium hover:bg-primary-hover transition-colors shadow-md-brand"
            >
              {t('hero.cta1')}
            </a>
            <a
              href="#services"
              className="inline-flex items-center px-6 py-3 rounded-pill border border-line text-noir font-medium hover:border-primary hover:text-primary transition-colors"
            >
              {t('hero.cta2')}
            </a>
          </motion.div>

          {/* Micro copy */}
          <motion.p
            variants={variants}
            transition={{ duration: 0.5 }}
            className="text-small-brand text-text-muted"
          >
            {t('hero.micro')}
          </motion.p>

          {/* Credential chip */}
          <motion.div
            variants={variants}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 self-start bg-white border border-line rounded-pill px-4 py-2 shadow-sm-brand"
          >
            <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="text-xs font-semibold text-noir">{t('hero.chip.t')}</span>
              <span className="text-[0.65rem] text-text-muted">{t('hero.chip.s')}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Spacer for desktop layout — image is absolute positioned */}
        <div className="hidden md:block" aria-hidden="true" />
      </div>
    </section>
  )
}
