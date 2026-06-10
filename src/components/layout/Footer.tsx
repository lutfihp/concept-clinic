'use client'

import { useT } from '@/context/LanguageContext'

const NAV_LINKS = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.services', href: '#services' },
  { key: 'nav.doctors', href: '#doctors' },
  { key: 'nav.articles', href: '#articles' },
  { key: 'nav.contact', href: '#contact' },
]

const SOCIALS = [
  { label: 'Instagram', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )},
  { label: 'WhatsApp', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  )},
]

export function Footer() {
  const t = useT()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-noir text-text-on-dark">
      <div className="container-brand py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col leading-none">
              <span className="font-heading font-semibold tracking-widest text-sm text-white">NOIRE</span>
              <span className="text-text-on-dark/50 text-[0.625rem] tracking-widest uppercase mt-0.5">
                {t('brand.sub')}
              </span>
            </div>
            <p className="text-text-on-dark/60 text-small-brand max-w-xs leading-relaxed">
              {t('footer.tagline')}
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-1">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-text-on-dark/50 hover:text-white transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h3 className="text-label-brand text-text-on-dark/40 mb-4">{t('footer.col1')}</h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="text-small-brand text-text-on-dark/60 hover:text-white transition-colors"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect column */}
          <div>
            <h3 className="text-label-brand text-text-on-dark/40 mb-4">{t('footer.col2')}</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="https://wa.me/628xxxxxxxxxx"
                  className="text-small-brand text-text-on-dark/60 hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:halo@noire.id"
                  className="text-small-brand text-text-on-dark/60 hover:text-white transition-colors"
                >
                  halo@noire.id
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/noire.id"
                  className="text-small-brand text-text-on-dark/60 hover:text-white transition-colors"
                >
                  @noire.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p className="text-text-on-dark/40 text-xs">
            © {year} NOIRE. {t('footer.legal')}
          </p>
          <p className="text-text-on-dark/30 text-xs italic">
            {t('footer.concept')}
          </p>
        </div>
      </div>
    </footer>
  )
}
