'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLanguage, useT } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.services', href: '#services' },
  { key: 'nav.doctors', href: '#doctors' },
  { key: 'nav.articles', href: '#articles' },
  { key: 'nav.contact', href: '#contact' },
]

export function Nav() {
  const t = useT()
  const { lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-surface/95 backdrop-blur-md shadow-sm-brand border-b border-line'
          : 'bg-transparent'
      )}
    >
      <nav className="container-brand flex h-16 items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="flex flex-col leading-none"
          aria-label="NOIRE Home"
        >
          <span
            className="text-noir font-heading font-semibold tracking-widest text-sm"
          >
            NOIRE
          </span>
          <span className="text-text-muted text-[0.625rem] tracking-widest uppercase">
            {t('brand.sub')}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                className="text-small-brand text-text-muted hover:text-noir transition-colors"
              >
                {t(key)}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            className="text-xs font-medium text-text-muted hover:text-noir transition-colors border border-line rounded-pill px-2.5 py-1"
            aria-label={lang === 'id' ? 'EN' : 'ID'}
          >
            {lang === 'id' ? 'EN' : 'ID'}
          </button>

          {/* CTA - desktop */}
          <a
            href="#appointment"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-pill bg-primary text-white text-xs font-medium hover:bg-primary-hover transition-colors"
          >
            {t('nav.cta')}
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-noir"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="menu"
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-line">
          <ul className="container-brand py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  className="block py-2.5 text-small-brand text-noir"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(key)}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#appointment"
                className="inline-flex items-center px-5 py-2.5 rounded-pill bg-primary text-white text-sm font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {t('nav.cta')}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
