# Noire Clinic — Next.js 15 Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the existing Noire Clinic HTML/CSS prototype into a production-quality Next.js 15 static site with TypeScript, Tailwind CSS, Framer Motion, and a client-side ID/EN language toggle.

**Architecture:** Single landing page (`app/page.tsx`) composing 12 section components + 3 static article detail routes (`app/articles/[slug]/page.tsx`). All copy driven by a typed `strings.ts` data file, served via a `LanguageProvider` context. Static export (`output: 'export'`) to `out/` for nginx deployment.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS (v4, CSS-first config), Framer Motion, clsx, tailwind-merge, Jest + React Testing Library

**Reference files (do not modify):**
- `handoffs/Noire Clinic.html` — visual prototype, primary reference for all layout/styling decisions
- `handoffs/README-handoff.md` — design tokens, section notes, bilingual strings (§6), image specs (§7)

---

## File Map

```
src/
  app/
    layout.tsx                    create  root layout, fonts, metadata, Providers wrapper
    page.tsx                      create  composes all 12 section components
    articles/[slug]/page.tsx      create  static article detail pages
  components/
    Providers.tsx                 create  client boundary wrapper for LanguageProvider
    layout/
      Nav.tsx                     create  sticky nav, scroll behavior, hamburger, lang toggle
      Footer.tsx                  create  noir bg footer with columns and disclaimer
    sections/
      Hero.tsx                    create
      TrustBar.tsx                create
      About.tsx                   create
      Services.tsx                create
      Doctors.tsx                 create
      HowItWorks.tsx              create
      Appointment.tsx             create
      Articles.tsx                create
      Testimonials.tsx            create
      Contact.tsx                 create
  context/
    LanguageContext.tsx           create  Lang type, provider, useLanguage, useT
  data/
    strings.ts                    create  all 60+ bilingual strings
    articles.ts                   create  3 article entries with slug, content, metadata
  lib/
    utils.ts                      create  cn() helper
public/
  images/                         create  7 Pexels images downloaded locally
next.config.ts                    modify  output:export, trailingSlash, images:unoptimized
globals.css                       modify  design tokens via @theme, custom utilities
jest.config.ts                    create
jest.setup.ts                     create
__tests__/
  context/LanguageContext.test.tsx  create
  data/strings.test.ts              create
  components/Nav.test.tsx           create
  components/Hero.test.tsx          create
```

---

## Task 1: Scaffold Project

**Files:**
- Modify: `next.config.ts`
- Create: `package.json` (via scaffold)

- [ ] **Step 1: Run create-next-app in the existing folder**

```bash
cd "d:/Codading Repo/concept-clinic"
npx create-next-app@latest . --typescript --tailwind --app --src-dir --no-eslint --import-alias "@/*"
```

When prompted "would you like to use Turbopack for `next dev`?" — select **No** (Turbopack has edge cases with static export).

Existing files (`handoffs/`, `docs/`) are not touched.

- [ ] **Step 2: Install additional dependencies**

```bash
npm install framer-motion clsx tailwind-merge
npm install -D jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom @types/jest
```

- [ ] **Step 3: Configure next.config.ts**

Replace the generated content with:

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
```

- [ ] **Step 4: Verify dev server starts**

```bash
npm run dev
```

Expected: server starts at http://localhost:3000, default Next.js page visible. Stop with Ctrl+C.

- [ ] **Step 5: Commit**

```bash
git init
git add next.config.ts package.json package-lock.json tsconfig.json .gitignore
git commit -m "feat: scaffold Next.js 15 project with static export config"
```

---

## Task 2: Set Up Testing

**Files:**
- Create: `jest.config.ts`
- Create: `jest.setup.ts`

- [ ] **Step 1: Create jest.config.ts**

```ts
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
}

export default createJestConfig(config)
```

- [ ] **Step 2: Create jest.setup.ts**

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 3: Add test script to package.json**

In `package.json`, add to `scripts`:
```json
"test": "jest",
"test:watch": "jest --watch"
```

- [ ] **Step 4: Create a smoke test to verify setup**

Create `__tests__/smoke.test.ts`:

```ts
describe('test setup', () => {
  it('works', () => {
    expect(true).toBe(true)
  })
})
```

- [ ] **Step 5: Run tests**

```bash
npm test
```

Expected: 1 test passes. Delete `__tests__/smoke.test.ts` after confirming.

- [ ] **Step 6: Commit**

```bash
git add jest.config.ts jest.setup.ts package.json package-lock.json
git commit -m "feat: add Jest + React Testing Library"
```

---

## Task 3: Design Tokens (globals.css + Tailwind)

**Files:**
- Modify: `src/app/globals.css`

Tailwind v4 (installed by create-next-app) uses CSS-first config via `@theme` in globals.css — no `tailwind.config.ts` needed.

- [ ] **Step 1: Replace globals.css with design tokens**

```css
@import "tailwindcss";

/* ── Custom breakpoint variants ── */
@variant max-md { @media (max-width: 980px) }
@variant max-sm { @media (max-width: 600px) }

/* ── Design tokens ── */
@theme {
  /* Colors */
  --color-noir:           #2B2330;
  --color-text-muted:     #8C8490;
  --color-text-on-dark:   #F6EEF0;
  --color-surface:        #FBF7F5;
  --color-surface-alt:    #F4E9E7;
  --color-surface-sage:   #EEF0E8;
  --color-primary:        #A75D67;
  --color-primary-hover:  #944E58;
  --color-primary-soft:   #EBD7D7;
  --color-primary-tint:   #F7ECEC;
  --color-accent:         #7F8A6B;
  --color-accent-soft:    #E6EADD;
  --color-line:           #ECE0DE;
  --color-line-strong:    #E0D2CF;
  --color-star:           #C9A24B;

  /* Typography */
  --font-heading: "Outfit", sans-serif;
  --font-body:    "DM Sans", sans-serif;

  /* Border radius */
  --radius-card: 16px;
  --radius-sm:   10px;
  --radius-pill: 9999px;

  /* Shadows */
  --shadow-sm-brand: 0 4px 20px rgba(43,35,48,.05);
  --shadow-md-brand: 0 12px 40px rgba(43,35,48,.08);
  --shadow-lg-brand: 0 24px 60px rgba(43,35,48,.10);
}

/* ── Fluid type scale (clamp — not expressible in @theme) ── */
@layer utilities {
  .text-hero  { font-size: clamp(2.6rem, 5.6vw, 4.4rem); line-height: 1.1; letter-spacing: -0.025em; }
  .text-h2    { font-size: clamp(1.9rem, 3.6vw, 2.9rem); line-height: 1.1; letter-spacing: -0.01em; }
  .text-h3    { font-size: 1.375rem; line-height: 1.2; }
  .text-body-brand  { font-size: 1.0625rem; line-height: 1.65; }
  .text-small-brand { font-size: 0.9375rem; line-height: 1.6; }
  .text-label-brand { font-size: 0.75rem; letter-spacing: 0.18em; text-transform: uppercase; }
}

/* ── Base styles ── */
html {
  font-family: var(--font-body);
  color: var(--color-noir);
  background-color: var(--color-surface);
  -webkit-font-smoothing: antialiased;
}

/* Section padding rhythm */
.section-py { padding-top: clamp(64px, 9vw, 120px); padding-bottom: clamp(64px, 9vw, 120px); }

/* Container */
.container-brand {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: clamp(20px, 5vw, 56px);
}
```

- [ ] **Step 2: Verify Tailwind compiles without errors**

```bash
npm run dev
```

Expected: no compile errors in terminal. Stop with Ctrl+C.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: add design tokens to globals.css via Tailwind v4 @theme"
```

---

## Task 4: Fonts + Root Layout

**Files:**
- Create: `src/components/Providers.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create Providers.tsx (client boundary)**

```tsx
// src/components/Providers.tsx
'use client'

export function Providers({ children }: { children: React.ReactNode }) {
  // LanguageProvider will be added in Task 6
  return <>{children}</>
}
```

- [ ] **Step 2: Replace layout.tsx**

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'
import { Outfit, DM_Sans } from 'next/font/google'
import { Providers } from '@/components/Providers'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NOIRE — Klinik Kulit & Estetika',
  description:
    'Klinik dermatologi & estetika yang dipimpin dokter — perawatan kulit yang aman, personal, dan berbasis bukti. Concept project by Codading.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="font-body bg-surface text-noir">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Verify fonts load**

```bash
npm run dev
```

Open http://localhost:3000. Open DevTools → Network → filter by "font". Outfit and DM Sans should load. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx src/components/Providers.tsx
git commit -m "feat: configure Google Fonts and root layout with Providers wrapper"
```

---

## Task 5: Utils

**Files:**
- Create: `src/lib/utils.ts`
- Create: `__tests__/lib/utils.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// __tests__/lib/utils.test.ts
import { cn } from '@/lib/utils'

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('resolves Tailwind conflicts (last wins)', () => {
    expect(cn('p-4', 'p-8')).toBe('p-8')
  })

  it('handles conditional classes', () => {
    expect(cn('base', false && 'ignored', 'kept')).toBe('base kept')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern=utils
```

Expected: FAIL — "Cannot find module '@/lib/utils'"

- [ ] **Step 3: Implement utils.ts**

```ts
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- --testPathPattern=utils
```

Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/lib/utils.ts __tests__/lib/utils.test.ts
git commit -m "feat: add cn() utility helper"
```

---

## Task 6: LanguageContext + useT Hook

**Files:**
- Create: `src/context/LanguageContext.tsx`
- Modify: `src/components/Providers.tsx`
- Create: `__tests__/context/LanguageContext.test.tsx`

- [ ] **Step 1: Write the failing tests**

```tsx
// __tests__/context/LanguageContext.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { LanguageProvider, useLanguage, useT } from '@/context/LanguageContext'
import { strings } from '@/data/strings'

// Minimal component that uses the context
function LangDisplay() {
  const { lang, setLang } = useLanguage()
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <button onClick={() => setLang(lang === 'id' ? 'en' : 'id')}>toggle</button>
    </div>
  )
}

function TDisplay() {
  const t = useT()
  return <span data-testid="t">{t('nav.about')}</span>
}

describe('LanguageProvider', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('defaults to id', () => {
    render(<LanguageProvider><LangDisplay /></LanguageProvider>)
    expect(screen.getByTestId('lang').textContent).toBe('id')
  })

  it('toggles to en', () => {
    render(<LanguageProvider><LangDisplay /></LanguageProvider>)
    fireEvent.click(screen.getByText('toggle'))
    expect(screen.getByTestId('lang').textContent).toBe('en')
  })

  it('persists lang to localStorage', () => {
    render(<LanguageProvider><LangDisplay /></LanguageProvider>)
    fireEvent.click(screen.getByText('toggle'))
    expect(localStorage.getItem('noire-lang')).toBe('en')
  })

  it('reads persisted lang from localStorage', () => {
    localStorage.setItem('noire-lang', 'en')
    render(<LanguageProvider><LangDisplay /></LanguageProvider>)
    expect(screen.getByTestId('lang').textContent).toBe('en')
  })
})

describe('useT', () => {
  it('returns id string by default', () => {
    render(<LanguageProvider><TDisplay /></LanguageProvider>)
    expect(screen.getByTestId('t').textContent).toBe(strings.id['nav.about'])
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npm test -- --testPathPattern=LanguageContext
```

Expected: FAIL — module not found.

- [ ] **Step 3: Create strings.ts with minimum keys needed for tests**

Create `src/data/strings.ts` with just the keys needed by tests (full strings added in Task 7):

```ts
// src/data/strings.ts
export const strings = {
  id: {
    'nav.about': 'Tentang Kami',
  } as Record<string, string>,
  en: {
    'nav.about': 'About',
  } as Record<string, string>,
}
```

- [ ] **Step 4: Implement LanguageContext.tsx**

```tsx
// src/context/LanguageContext.tsx
'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import { strings } from '@/data/strings'

type Lang = 'id' | 'en'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id')

  useEffect(() => {
    const saved = localStorage.getItem('noire-lang') as Lang | null
    if (saved === 'id' || saved === 'en') {
      setLangState(saved)
      document.documentElement.lang = saved
    }
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    localStorage.setItem('noire-lang', next)
    document.documentElement.lang = next
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}

export function useT() {
  const { lang } = useLanguage()
  return (key: string): string => strings[lang][key] ?? strings.id[key] ?? key
}
```

- [ ] **Step 5: Wire LanguageProvider into Providers.tsx**

```tsx
// src/components/Providers.tsx
'use client'

import { LanguageProvider } from '@/context/LanguageContext'

export function Providers({ children }: { children: React.ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>
}
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=LanguageContext
```

Expected: 5 tests pass.

- [ ] **Step 7: Commit**

```bash
git add src/context/LanguageContext.tsx src/components/Providers.tsx src/data/strings.ts __tests__/context/LanguageContext.test.tsx
git commit -m "feat: add LanguageProvider and useT hook with tests"
```

---

## Task 7: Complete strings.ts

**Files:**
- Modify: `src/data/strings.ts`
- Create: `__tests__/data/strings.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// __tests__/data/strings.test.ts
import { strings } from '@/data/strings'

const idKeys = Object.keys(strings.id)
const enKeys = Object.keys(strings.en)

describe('strings', () => {
  it('id and en have the same keys', () => {
    expect(idKeys.sort()).toEqual(enKeys.sort())
  })

  it('has required nav keys', () => {
    const required = ['nav.about','nav.services','nav.doctors','nav.articles','nav.contact','nav.cta']
    required.forEach(k => expect(strings.id).toHaveProperty(k))
  })

  it('has no empty values', () => {
    idKeys.forEach(k => expect(strings.id[k].length).toBeGreaterThan(0))
    enKeys.forEach(k => expect(strings.en[k].length).toBeGreaterThan(0))
  })
})
```

- [ ] **Step 2: Run test to see current state**

```bash
npm test -- --testPathPattern=strings
```

Expected: fails on "id and en have the same keys" and "has required nav keys".

- [ ] **Step 3: Replace strings.ts with full bilingual string catalog**

Source: `handoffs/README-handoff.md` §6. All 60+ string pairs:

```ts
// src/data/strings.ts
export const strings = {
  id: {
    'nav.about':           'Tentang Kami',
    'nav.services':        'Layanan',
    'nav.doctors':         'Dokter',
    'nav.articles':        'Artikel',
    'nav.contact':         'Kontak',
    'nav.cta':             'Buat Janji',
    'brand.sub':           'Klinik Kulit & Estetika',
    'hero.eyebrow':        'Klinik Dermatologi & Estetika',
    'hero.h1':             'Rawat Kulitmu dengan Tangan Ahli',
    'hero.h1.em':          'Tangan Ahli',
    'hero.sub':            'Ditangani langsung oleh dokter spesialis kulit (SpKK) berpengalaman — aman, tersertifikasi, dan dirancang khusus untuk kondisi kulitmu.',
    'hero.cta1':           'Konsultasi Sekarang',
    'hero.cta2':           'Lihat Layanan Kami',
    'hero.micro':          'Konsultasi pertama tanpa antrian panjang.',
    'hero.chip.t':         'Dokter SpKK',
    'hero.chip.s':         'Tersertifikasi & berlisensi',
    'trust.1.title':       'Dokter Spesialis Kulit (SpKK)',
    'trust.1.sub':         'Bukan dokter umum biasa',
    'trust.2.title':       'Produk Tersertifikasi BPOM',
    'trust.2.sub':         'Aman dan teruji klinis',
    'trust.3.title':       'Peralatan Medis Modern',
    'trust.3.sub':         'Teknologi terkini',
    'about.eyebrow':       'Tentang Noire',
    'about.title':         'Kami percaya setiap kulit memiliki keunikannya.',
    'about.body':          'Noire lahir dari satu keyakinan sederhana: perawatan kulit yang baik dimulai dari diagnosis yang tepat, bukan janji yang muluk. Setiap pasien ditemui langsung oleh dokter — bukan sekadar terapis.',
    'about.li1.t':         'Dokter, bukan sekadar terapis',
    'about.li1.s':         'Konsultasi dan tindakan oleh dokter berlisensi.',
    'about.li2.t':         'Peralatan steril & standar medis',
    'about.li2.s':         'Protokol kebersihan di setiap tindakan.',
    'about.li3.t':         'Rencana perawatan personal',
    'about.li3.s':         'Disesuaikan dengan kondisi dan tujuan kulitmu.',
    'about.badge.t':       'Sejak 2015',
    'about.badge.s':       'Bandung, Jawa Barat',
    'services.eyebrow':    'Layanan Kami',
    'services.title':      'Perawatan yang dirancang untuk kulitmu',
    'services.sub':        'Setiap perawatan disesuaikan khusus dengan kondisi dan kebutuhan kulitmu.',
    'service.1.title':     'Konsultasi Kulit',
    'service.1.desc':      'Diagnosis kondisi kulit dan rencana perawatan yang personal.',
    'service.2.title':     'Perawatan Jerawat',
    'service.2.desc':      'Penanganan jerawat aktif dan bekas luka secara bertahap.',
    'service.3.title':     'Facial & Peeling',
    'service.3.desc':      'Deep cleansing dan chemical peel untuk kulit yang lebih cerah.',
    'service.4.title':     'Laser & Teknologi',
    'service.4.desc':      'Laser untuk flek, pori besar, dan tekstur kulit tidak merata.',
    'service.5.title':     'Brightening & Drip',
    'service.5.desc':      'Infus glutathione dan vitamin untuk kulit cerah merata.',
    'service.6.title':     'Anti-Aging',
    'service.6.desc':      'Skin booster, filler, dan perawatan tanda penuaan kulit.',
    'service.link':        'Pelajari Lebih',
    'doctors.eyebrow':     'Dokter Kami',
    'doctors.title':       'Ditangani oleh dokter spesialis kulit',
    'doctor.title':        'Spesialis Kulit & Kelamin (SpKK)',
    'doctor.bio.1':        'Fokus pada perawatan jerawat dan kesehatan kulit remaja hingga dewasa muda. Lebih dari [X] tahun pengalaman klinis.',
    'doctor.bio.2':        'Fokus pada anti-aging, laser, dan perawatan estetika berbasis bukti. Lebih dari [X] tahun pengalaman klinis.',
    'how.eyebrow':         'Alur Perawatan',
    'how.title':           'Bagaimana prosesnya?',
    'how.sub':             'Perawatan yang aman dimulai dari konsultasi yang tepat.',
    'how.1.t':             'Konsultasi',
    'how.1.s':             'Dokter menganalisis kondisi dan kebutuhan kulitmu.',
    'how.2.t':             'Diagnosis',
    'how.2.s':             'Rencana perawatan yang personal dan transparan.',
    'how.3.t':             'Perawatan',
    'how.3.s':             'Tindakan oleh dokter berlisensi dengan alat medis steril.',
    'how.4.t':             'Hasil & Follow-up',
    'how.4.s':             'Pantau perkembangan dan jadwalkan sesi berikutnya.',
    'appoint.title':       'Mulai perjalanan kulitmu hari ini',
    'appoint.sub':         'Konsultasi pertama bersama dokter spesialis kami — tanpa antrian panjang, tanpa terburu-buru.',
    'appoint.info':        'Jl. [Alamat Klinik], Bandung · Senin–Sabtu, 09.00–20.00 · Respon cepat via WhatsApp',
    'appoint.cta':         'Buat Janji via WhatsApp',
    'appoint.alt':         'Atau hubungi kami di halo@noire.id',
    'articles.eyebrow':    'Artikel & Tips Kulit',
    'articles.title':      'Edukasi dari tim dokter kami',
    'articles.sub':        'Informasi yang bisa dipercaya — bukan sekadar tren kecantikan.',
    'article.byline':      'Ditulis oleh tim dokter kami',
    'article.link':        'Baca Selengkapnya',
    'testi.eyebrow':       'Testimoni',
    'testi.title':         'Apa kata pasien kami',
    'contact.eyebrow':     'Kontak',
    'contact.title':       'Temukan kami',
    'contact.address':     'Alamat',
    'contact.map':         'Peta Lokasi Klinik',
    'hours':               'Senin–Jumat 09.00–20.00 · Sabtu 09.00–17.00 · Minggu Tutup',
    'footer.tagline':      'Klinik dermatologi & estetika yang dipimpin dokter — perawatan kulit yang aman, personal, dan berbasis bukti.',
    'footer.col1':         'Navigasi',
    'footer.col2':         'Terhubung',
    'footer.legal':        'Tindakan medis hanya dilakukan oleh dokter berlisensi dan bersertifikat.',
    'footer.concept':      'Ini adalah concept project oleh Codading untuk menampilkan kemampuan desain web.',
  } as Record<string, string>,
  en: {
    'nav.about':           'About',
    'nav.services':        'Services',
    'nav.doctors':         'Doctors',
    'nav.articles':        'Articles',
    'nav.contact':         'Contact',
    'nav.cta':             'Book Now',
    'brand.sub':           'Skin & Aesthetics Clinic',
    'hero.eyebrow':        'Dermatology & Aesthetics Clinic',
    'hero.h1':             'Care for Your Skin in Expert Hands',
    'hero.h1.em':          'Expert Hands',
    'hero.sub':            'Handled directly by experienced dermatology specialists (SpKK) — safe, certified, and tailored to your skin.',
    'hero.cta1':           'Consult Now',
    'hero.cta2':           'Explore Our Services',
    'hero.micro':          'First consultation, no long queues.',
    'hero.chip.t':         'SpKK Specialist',
    'hero.chip.s':         'Certified & licensed',
    'trust.1.title':       'Dermatology Specialists (SpKK)',
    'trust.1.sub':         'Not your average GP',
    'trust.2.title':       'BPOM-Certified Products',
    'trust.2.sub':         'Safe and clinically tested',
    'trust.3.title':       'Modern Medical Equipment',
    'trust.3.sub':         'Latest technology',
    'about.eyebrow':       'About Noire',
    'about.title':         'We believe every skin has its own story.',
    'about.body':          'Noire began with one simple belief: good skincare starts with an accurate diagnosis, not grand promises. Every patient is seen directly by a doctor — not just a therapist.',
    'about.li1.t':         'Doctors, not just therapists',
    'about.li1.s':         'Consultation and treatment by licensed doctors.',
    'about.li2.t':         'Sterile equipment & medical standards',
    'about.li2.s':         'Hygiene protocols at every procedure.',
    'about.li3.t':         'Personalized treatment plans',
    'about.li3.s':         "Tailored to your skin's condition and goals.",
    'about.badge.t':       'Since 2015',
    'about.badge.s':       'Bandung, West Java',
    'services.eyebrow':    'Our Services',
    'services.title':      'Treatments designed for your skin',
    'services.sub':        "Every treatment is tailored specifically to your skin's condition and needs.",
    'service.1.title':     'Skin Consultation',
    'service.1.desc':      'Diagnosis of your skin condition and a personalized treatment plan.',
    'service.2.title':     'Acne Treatment',
    'service.2.desc':      'Step-by-step care for active acne and scarring.',
    'service.3.title':     'Facial & Peeling',
    'service.3.desc':      'Deep cleansing and chemical peels for brighter, clearer skin.',
    'service.4.title':     'Laser Treatments',
    'service.4.desc':      'Laser care for pigmentation, large pores, and uneven texture.',
    'service.5.title':     'Brightening Drip',
    'service.5.desc':      'Glutathione and vitamin infusions for an even, radiant glow.',
    'service.6.title':     'Anti-Aging',
    'service.6.desc':      'Skin boosters, fillers, and care for signs of ageing.',
    'service.link':        'Learn More',
    'doctors.eyebrow':     'Our Doctors',
    'doctors.title':       'Cared for by dermatology specialists',
    'doctor.title':        'Dermatology & Venereology (SpKK)',
    'doctor.bio.1':        'Focused on acne care and skin health for teens to young adults. Over [X] years of clinical experience.',
    'doctor.bio.2':        'Focused on anti-ageing, laser, and evidence-based aesthetic care. Over [X] years of clinical experience.',
    'how.eyebrow':         'How It Works',
    'how.title':           'How does it work?',
    'how.sub':             'Safe treatment begins with the right consultation.',
    'how.1.t':             'Consultation',
    'how.1.s':             "The doctor analyses your skin's condition and needs.",
    'how.2.t':             'Diagnosis',
    'how.2.s':             'A personal, transparent treatment plan.',
    'how.3.t':             'Treatment',
    'how.3.s':             'Procedures by licensed doctors using sterile medical tools.',
    'how.4.t':             'Results & Follow-up',
    'how.4.s':             'Track your progress and schedule the next session.',
    'appoint.title':       'Start your skin journey today',
    'appoint.sub':         'Your first consultation with our specialists — no long queues, no rushing.',
    'appoint.info':        'Jl. [Clinic Address], Bandung · Mon–Sat, 09.00–20.00 · Fast response via WhatsApp',
    'appoint.cta':         'Book via WhatsApp',
    'appoint.alt':         'Or reach us at halo@noire.id',
    'articles.eyebrow':    'Articles & Skin Tips',
    'articles.title':      'Education from our medical team',
    'articles.sub':        'Information you can trust — not just beauty trends.',
    'article.byline':      'Written by our medical team',
    'article.link':        'Read More',
    'testi.eyebrow':       'Testimonials',
    'testi.title':         'What our patients say',
    'contact.eyebrow':     'Contact',
    'contact.title':       'Find us',
    'contact.address':     'Address',
    'contact.map':         'Clinic Location Map',
    'hours':               'Mon–Fri 09.00–20.00 · Sat 09.00–17.00 · Sun Closed',
    'footer.tagline':      'A doctor-led dermatology & aesthetics clinic — skincare that is safe, personal, and evidence-based.',
    'footer.col1':         'Navigation',
    'footer.col2':         'Connect',
    'footer.legal':        'Medical procedures are performed only by licensed and certified doctors.',
    'footer.concept':      'This is a concept project by Codading to showcase web design capability.',
  } as Record<string, string>,
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=strings
```

Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/data/strings.ts __tests__/data/strings.test.ts
git commit -m "feat: add complete bilingual string catalog"
```

---

## Task 8: Articles Data

**Files:**
- Create: `src/data/articles.ts`
- Create: `__tests__/data/articles.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// __tests__/data/articles.test.ts
import { articles, type Article } from '@/data/articles'

describe('articles', () => {
  it('has exactly 3 articles', () => {
    expect(articles).toHaveLength(3)
  })

  it('each article has required fields', () => {
    articles.forEach((a: Article) => {
      expect(a.slug).toBeTruthy()
      expect(a.category.id).toBeTruthy()
      expect(a.category.en).toBeTruthy()
      expect(a.title.id).toBeTruthy()
      expect(a.title.en).toBeTruthy()
      expect(a.excerpt.id).toBeTruthy()
      expect(a.excerpt.en).toBeTruthy()
      expect(a.content.id).toBeTruthy()
      expect(a.content.en).toBeTruthy()
      expect(a.image).toMatch(/^\/images\//)
      expect(a.byline.id).toBeTruthy()
    })
  })

  it('has the expected slugs', () => {
    const slugs = articles.map((a: Article) => a.slug)
    expect(slugs).toContain('kulit-sehat-musim-hujan')
    expect(slugs).toContain('spkk-vs-dokter-umum')
    expect(slugs).toContain('mengenal-chemical-peel')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern=articles
```

Expected: FAIL — module not found.

- [ ] **Step 3: Create articles.ts**

```ts
// src/data/articles.ts
export type Article = {
  slug: string
  category: { id: string; en: string }
  title: { id: string; en: string }
  excerpt: { id: string; en: string }
  content: { id: string; en: string }
  image: string
  byline: { id: string; en: string }
}

export const articles: Article[] = [
  {
    slug: 'kulit-sehat-musim-hujan',
    category: { id: 'Tips Kulit', en: 'Skin Tips' },
    title: {
      id: '5 Cara Menjaga Kulit Sehat di Musim Hujan',
      en: '5 Ways to Keep Skin Healthy in the Rainy Season',
    },
    excerpt: {
      id: 'Musim hujan membawa kelembapan berlebih yang bisa memicu jerawat dan iritasi. Ketahui cara menjaga kulit tetap sehat.',
      en: 'The rainy season brings excess humidity that can trigger acne and irritation. Learn how to keep your skin healthy.',
    },
    content: {
      id: `Musim hujan sering kali membuat kulit lebih berminyak dan rentan berjerawat karena kelembapan udara yang meningkat. Namun, bukan berarti Anda harus berhenti merawat kulit — justru sebaliknya, rutinitas perawatan kulit yang tepat sangat penting di musim ini.\n\nPertama, gunakan pembersih wajah berbahan dasar air (water-based cleanser) yang ringan namun efektif mengangkat sisa kotoran dan minyak berlebih. Hindari pembersih yang terlalu keras karena dapat merusak skin barrier dan justru membuat kulit memproduksi lebih banyak minyak sebagai kompensasi.\n\nKedua, jangan lewatkan pelembap — meski udara terasa lembap, kulit tetap membutuhkan hidrasi dari luar. Pilih pelembap berbahan gel atau emulsi ringan yang tidak menyumbat pori. Ketiga, tetap gunakan SPF meski mendung — sinar UV tetap menembus awan dan bisa menyebabkan pigmentasi jangka panjang. Konsultasikan dengan dokter SpKK kami untuk rekomendasi produk yang sesuai dengan kondisi kulit Anda.`,
      en: `The rainy season often makes skin oilier and more prone to acne due to increased air humidity. But that doesn't mean you should stop caring for your skin — quite the opposite, a proper skincare routine is essential during this season.\n\nFirst, use a water-based cleanser that is gentle yet effective at removing dirt and excess oil. Avoid harsh cleansers as they can damage the skin barrier and cause your skin to produce even more oil as compensation.\n\nSecond, don't skip moisturizer — even if the air feels humid, your skin still needs external hydration. Choose a light gel or emulsion moisturizer that won't clog pores. Third, keep wearing SPF even on cloudy days — UV rays still penetrate clouds and can cause long-term pigmentation. Consult our SpKK doctors for product recommendations tailored to your skin.`,
    },
    image: '/images/article-1.jpg',
    byline: { id: 'Ditulis oleh tim dokter kami', en: 'Written by our medical team' },
  },
  {
    slug: 'spkk-vs-dokter-umum',
    category: { id: 'Edukasi', en: 'Education' },
    title: {
      id: 'Apa Bedanya Dokter SpKK dan Dokter Umum?',
      en: 'SpKK vs. General Practitioner: What\'s the Difference?',
    },
    excerpt: {
      id: 'Banyak pasien bertanya-tanya: apakah perlu ke dokter SpKK atau cukup ke dokter umum untuk masalah kulit?',
      en: 'Many patients wonder: do I need to see an SpKK specialist or is a general practitioner enough for skin problems?',
    },
    content: {
      id: `Dokter Spesialis Kulit dan Kelamin (SpKK), atau dalam bahasa Inggris disebut Dermatologist, adalah dokter yang telah menyelesaikan pendidikan kedokteran umum dan kemudian melanjutkan pendidikan spesialis di bidang kulit, kelamin, dan alergi-imunologi selama 3–4 tahun tambahan.\n\nBerbeda dengan dokter umum yang menangani berbagai keluhan kesehatan secara umum, dokter SpKK memiliki pemahaman mendalam tentang kondisi kulit yang kompleks seperti psoriasis, dermatitis atopik, rosacea, jerawat kistik, dan berbagai kelainan pigmentasi. Mereka juga berwenang melakukan prosedur laser, chemical peel tingkat lanjut, dan injeksi estetika.\n\nUntuk keluhan kulit ringan seperti ruam biasa atau jerawat minimal, dokter umum memang bisa membantu. Namun untuk kondisi yang persisten, tidak kunjung membaik, atau membutuhkan prosedur estetika, konsultasi dengan dokter SpKK adalah pilihan yang tepat. Di Noire, setiap pasien ditangani langsung oleh dokter SpKK dari konsultasi pertama.`,
      en: `A Dermatology and Venereology Specialist (SpKK), known in English as a Dermatologist, is a doctor who has completed general medical education and then pursued specialist training in skin, venereal, and allergy-immunology for an additional 3–4 years.\n\nUnlike general practitioners who handle a wide range of health complaints, SpKK specialists have deep expertise in complex skin conditions such as psoriasis, atopic dermatitis, rosacea, cystic acne, and various pigmentation disorders. They are also qualified to perform laser procedures, advanced chemical peels, and aesthetic injections.\n\nFor mild skin complaints like common rashes or minimal acne, a general practitioner can certainly help. However, for persistent conditions, conditions that don't improve, or those requiring aesthetic procedures, consulting with an SpKK specialist is the right choice. At Noire, every patient is seen directly by an SpKK doctor from the very first consultation.`,
    },
    image: '/images/article-2.jpg',
    byline: { id: 'Ditulis oleh tim dokter kami', en: 'Written by our medical team' },
  },
  {
    slug: 'mengenal-chemical-peel',
    category: { id: 'Perawatan', en: 'Treatment' },
    title: {
      id: 'Mengenal Chemical Peel: Manfaat dan Efek Sampingnya',
      en: 'Understanding Chemical Peels: Benefits and Side Effects',
    },
    excerpt: {
      id: 'Chemical peel adalah salah satu prosedur estetika paling populer. Tapi apa sebenarnya yang terjadi pada kulit Anda?',
      en: 'Chemical peels are one of the most popular aesthetic procedures. But what actually happens to your skin?',
    },
    content: {
      id: `Chemical peel adalah prosedur yang mengaplikasikan larutan asam pada permukaan kulit untuk mengeksfoliasi lapisan kulit mati dan merangsang regenerasi sel baru. Hasilnya adalah kulit yang lebih cerah, tekstur yang lebih halus, dan berkurangnya tampilan bekas jerawat atau bintik hitam.\n\nTerdapat tiga tingkat kedalaman chemical peel: superficial (menggunakan asam glikolat atau salisilat 20–30%), medium (TCA 20–35%), dan deep peel (fenol). Di klinik estetika yang aman dan berstandar medis seperti Noire, prosedur ini hanya dilakukan oleh dokter SpKK — bukan terapis kecantikan — untuk memastikan keamanan dan hasil yang optimal.\n\nEfek samping yang umum pasca chemical peel meliputi kemerahan, pengelupasan ringan, dan hipersensitivitas terhadap sinar matahari selama 1–2 minggu. Ini adalah respons normal dari proses regenerasi kulit. Dokter kami akan memberikan panduan aftercare yang detail dan jadwal follow-up untuk memantau perkembangan kulit Anda.`,
      en: `A chemical peel is a procedure that applies an acid solution to the skin's surface to exfoliate dead skin cells and stimulate new cell regeneration. The result is brighter skin, smoother texture, and a reduction in the appearance of acne scars or dark spots.\n\nThere are three depths of chemical peels: superficial (using glycolic or salicylic acid 20–30%), medium (TCA 20–35%), and deep peels (phenol). At a safe, medically-standard clinic like Noire, this procedure is only performed by SpKK doctors — not beauty therapists — to ensure safety and optimal results.\n\nCommon side effects after a chemical peel include redness, mild peeling, and sun sensitivity for 1–2 weeks. This is a normal response from the skin regeneration process. Our doctors will provide detailed aftercare instructions and a follow-up schedule to monitor your skin's progress.`,
    },
    image: '/images/article-3.jpg',
    byline: { id: 'Ditulis oleh tim dokter kami', en: 'Written by our medical team' },
  },
]
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=articles
```

Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/data/articles.ts __tests__/data/articles.test.ts
git commit -m "feat: add articles data with 3 bilingual entries"
```

---

## Task 9: Download Images

**Files:**
- Create: `public/images/hero.jpg`
- Create: `public/images/about.jpg`
- Create: `public/images/doctor-1.jpg`
- Create: `public/images/doctor-2.jpg`
- Create: `public/images/article-1.jpg`
- Create: `public/images/article-2.jpg`
- Create: `public/images/article-3.jpg`

All images are from Pexels (free for commercial use, no attribution required). Source URLs are in `handoffs/README-handoff.md` §7.1.

- [ ] **Step 1: Create public/images directory and download images**

```powershell
New-Item -ItemType Directory -Force -Path "public/images"

$images = @{
  "hero.jpg"     = "https://images.pexels.com/photos/3714743/pexels-photo-3714743.jpeg?auto=compress&cs=tinysrgb&w=1100"
  "about.jpg"    = "https://images.pexels.com/photos/8459996/pexels-photo-8459996.jpeg?auto=compress&cs=tinysrgb&w=1100"
  "doctor-1.jpg" = "https://images.pexels.com/photos/15752232/pexels-photo-15752232.jpeg?auto=compress&cs=tinysrgb&w=800"
  "doctor-2.jpg" = "https://images.pexels.com/photos/8376309/pexels-photo-8376309.jpeg?auto=compress&cs=tinysrgb&w=800"
  "article-1.jpg"= "https://images.pexels.com/photos/34939742/pexels-photo-34939742.jpeg?auto=compress&cs=tinysrgb&w=800"
  "article-2.jpg"= "https://images.pexels.com/photos/34939744/pexels-photo-34939744.jpeg?auto=compress&cs=tinysrgb&w=800"
  "article-3.jpg"= "https://images.pexels.com/photos/8945933/pexels-photo-8945933.jpeg?auto=compress&cs=tinysrgb&w=800"
}

foreach ($name in $images.Keys) {
  Invoke-WebRequest -Uri $images[$name] -OutFile "public/images/$name"
  Write-Host "Downloaded $name"
}
```

- [ ] **Step 2: Verify all 7 files exist**

```powershell
Get-ChildItem public/images
```

Expected: 7 .jpg files, each > 50KB.

- [ ] **Step 3: Commit**

```bash
git add public/images/
git commit -m "feat: add locally hosted Pexels images"
```

---

## Task 10: Nav Component

**Files:**
- Create: `src/components/layout/Nav.tsx`
- Create: `__tests__/components/Nav.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// __tests__/components/Nav.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { LanguageProvider } from '@/context/LanguageContext'
import Nav from '@/components/layout/Nav'

function Wrapper({ children }: { children: React.ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>
}

describe('Nav', () => {
  it('renders the brand wordmark', () => {
    render(<Nav />, { wrapper: Wrapper })
    expect(screen.getByText('NOIRE')).toBeInTheDocument()
  })

  it('renders the Book Now CTA', () => {
    render(<Nav />, { wrapper: Wrapper })
    expect(screen.getByText('Buat Janji')).toBeInTheDocument()
  })

  it('renders the language toggle', () => {
    render(<Nav />, { wrapper: Wrapper })
    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('EN')).toBeInTheDocument()
  })

  it('switches language on toggle click', () => {
    render(<Nav />, { wrapper: Wrapper })
    fireEvent.click(screen.getByText('EN'))
    expect(screen.getByText('Book Now')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern=Nav
```

Expected: FAIL — module not found.

- [ ] **Step 3: Create Nav.tsx**

Refer to `handoffs/Noire Clinic.html` for the exact visual structure. The implementation below matches the prototype behavior:

```tsx
// src/components/layout/Nav.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useT, useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#about',        labelKey: 'nav.about' },
  { href: '#services',     labelKey: 'nav.services' },
  { href: '#doctors',      labelKey: 'nav.doctors' },
  { href: '#articles',     labelKey: 'nav.articles' },
  { href: '#contact',      labelKey: 'nav.contact' },
]

export default function Nav() {
  const t = useT()
  const { lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-[76px] transition-all duration-300',
        scrolled
          ? 'bg-surface/86 backdrop-blur-md border-b border-line shadow-sm-brand'
          : 'bg-transparent'
      )}
    >
      <div className="container-brand h-full flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="flex flex-col leading-none">
          <span
            className="font-heading font-semibold text-noir tracking-[0.32em] text-lg"
            style={{ letterSpacing: '0.32em' }}
          >
            NOIRE
          </span>
          <span className="text-label-brand text-text-muted">{t('brand.sub')}</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 max-md:hidden md:flex">
          {NAV_LINKS.map(({ href, labelKey }) => (
            <a
              key={href}
              href={href}
              className="text-small-brand text-noir hover:text-primary transition-colors"
            >
              {t(labelKey)}
            </a>
          ))}
        </nav>

        {/* Right side: lang toggle + CTA */}
        <div className="flex items-center gap-4">
          {/* Language toggle — hidden on mobile (shown in menu) */}
          <div className="hidden max-sm:hidden sm:flex items-center rounded-pill border border-line overflow-hidden text-label-brand">
            <button
              onClick={() => setLang('id')}
              className={cn(
                'px-3 py-1.5 transition-colors',
                lang === 'id'
                  ? 'bg-noir text-text-on-dark'
                  : 'text-text-muted hover:text-noir'
              )}
            >
              ID
            </button>
            <button
              onClick={() => setLang('en')}
              className={cn(
                'px-3 py-1.5 transition-colors',
                lang === 'en'
                  ? 'bg-noir text-text-on-dark'
                  : 'text-text-muted hover:text-noir'
              )}
            >
              EN
            </button>
          </div>

          <a
            href="#appointment"
            className="hidden max-md:hidden md:inline-flex items-center px-5 py-2.5 rounded-pill bg-primary text-text-on-dark text-small-brand font-medium hover:bg-primary-hover transition-colors shadow-sm-brand hover:-translate-y-0.5"
          >
            {t('nav.cta')}
          </a>

          {/* Hamburger */}
          <button
            className="flex flex-col justify-center items-center w-9 h-9 gap-[5px] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                'block w-5 h-[1.5px] bg-noir transition-transform duration-300',
                menuOpen && 'translate-y-[6.5px] rotate-45'
              )}
            />
            <span
              className={cn(
                'block w-5 h-[1.5px] bg-noir transition-opacity duration-300',
                menuOpen && 'opacity-0'
              )}
            />
            <span
              className={cn(
                'block w-5 h-[1.5px] bg-noir transition-transform duration-300',
                menuOpen && '-translate-y-[6.5px] -rotate-45'
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'md:hidden absolute top-[76px] left-0 right-0 bg-surface border-b border-line shadow-md-brand transition-all duration-300 overflow-hidden',
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="container-brand py-6 flex flex-col gap-4">
          {NAV_LINKS.map(({ href, labelKey }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-body-brand text-noir hover:text-primary transition-colors py-1"
            >
              {t(labelKey)}
            </a>
          ))}
          {/* Lang toggle in menu on mobile */}
          <div className="flex items-center gap-3 pt-2 border-t border-line">
            <button
              onClick={() => setLang('id')}
              className={cn('text-label-brand px-3 py-1.5 rounded-pill border border-line transition-colors', lang === 'id' ? 'bg-noir text-text-on-dark border-noir' : 'text-text-muted')}
            >
              ID
            </button>
            <button
              onClick={() => setLang('en')}
              className={cn('text-label-brand px-3 py-1.5 rounded-pill border border-line transition-colors', lang === 'en' ? 'bg-noir text-text-on-dark border-noir' : 'text-text-muted')}
            >
              EN
            </button>
          </div>
          <a
            href="#appointment"
            onClick={() => setMenuOpen(false)}
            className="mt-2 w-full text-center px-5 py-3 rounded-pill bg-primary text-text-on-dark text-small-brand font-medium"
          >
            {t('nav.cta')}
          </a>
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=Nav
```

Expected: 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Nav.tsx __tests__/components/Nav.test.tsx
git commit -m "feat: add Nav component with scroll behavior, hamburger, and language toggle"
```

---

## Task 11: Footer Component

**Files:**
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create Footer.tsx**

```tsx
// src/components/layout/Footer.tsx
'use client'

import Link from 'next/link'
import { useT } from '@/context/LanguageContext'

const NAV_LINKS = [
  { href: '#about',    labelKey: 'nav.about' },
  { href: '#services', labelKey: 'nav.services' },
  { href: '#doctors',  labelKey: 'nav.doctors' },
  { href: '#articles', labelKey: 'nav.articles' },
  { href: '#contact',  labelKey: 'nav.contact' },
]

export default function Footer() {
  const t = useT()

  return (
    <footer className="bg-noir text-text-on-dark">
      <div className="container-brand py-16">
        <div className="grid grid-cols-[1fr_auto_auto] gap-12 max-md:grid-cols-1 max-md:gap-10">
          {/* Brand column */}
          <div className="max-w-sm">
            <p
              className="font-heading font-semibold text-text-on-dark tracking-[0.32em] text-lg mb-1"
              style={{ letterSpacing: '0.32em' }}
            >
              NOIRE
            </p>
            <p className="text-label-brand text-text-on-dark/60 mb-4">{t('brand.sub')}</p>
            <p className="text-small-brand text-text-on-dark/70 leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-label-brand text-text-on-dark/60 mb-5">{t('footer.col1')}</p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(({ href, labelKey }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-small-brand text-text-on-dark/80 hover:text-text-on-dark transition-colors"
                  >
                    {t(labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="text-label-brand text-text-on-dark/60 mb-5">{t('footer.col2')}</p>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="https://wa.me/62" className="text-small-brand text-text-on-dark/80 hover:text-text-on-dark transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:halo@noire.id" className="text-small-brand text-text-on-dark/80 hover:text-text-on-dark transition-colors">
                  halo@noire.id
                </a>
              </li>
              <li>
                <a href="https://instagram.com" className="text-small-brand text-text-on-dark/80 hover:text-text-on-dark transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col gap-2">
          <p className="text-small-brand text-text-on-dark/60">{t('footer.legal')}</p>
          <div className="flex justify-between items-center flex-wrap gap-2 max-sm:flex-col max-sm:items-start">
            <p className="text-label-brand text-text-on-dark/40">
              © {new Date().getFullYear()} NOIRE. All rights reserved.
            </p>
            <p className="text-label-brand text-text-on-dark/40">{t('footer.concept')}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "feat: add Footer component with noir theme and concept disclaimer"
```

---

## Task 12: Hero Section

**Files:**
- Create: `src/components/sections/Hero.tsx`
- Create: `__tests__/components/Hero.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// __tests__/components/Hero.test.tsx
import { render, screen } from '@testing-library/react'
import { LanguageProvider } from '@/context/LanguageContext'
import Hero from '@/components/sections/Hero'

describe('Hero', () => {
  it('renders the main headline', () => {
    render(<LanguageProvider><Hero /></LanguageProvider>)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders both CTAs', () => {
    render(<LanguageProvider><Hero /></LanguageProvider>)
    expect(screen.getByText('Konsultasi Sekarang')).toBeInTheDocument()
    expect(screen.getByText('Lihat Layanan Kami')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern="Hero.test"
```

Expected: FAIL — module not found.

- [ ] **Step 3: Create Hero.tsx**

Visual reference: `handoffs/Noire Clinic.html` — the `.hero` section. Key layout details from `handoffs/README-handoff.md` §3 row 2.

```tsx
// src/components/sections/Hero.tsx
'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '@/context/LanguageContext'

export default function Hero() {
  const t = useT()
  const shouldReduce = useReducedMotion()

  const fadeUp = shouldReduce
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: 'easeOut' } }

  const fadeUpDelay = (delay: number) =>
    shouldReduce
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: 'easeOut', delay } }

  return (
    <section className="section-py bg-surface pt-[calc(76px+clamp(64px,9vw,120px))]">
      <div className="container-brand grid grid-cols-[1.05fr_0.95fr] gap-16 items-center max-md:grid-cols-1 max-md:gap-10">
        {/* Text column */}
        <div>
          <motion.p
            {...fadeUp}
            className="text-label-brand text-primary mb-4"
          >
            {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            {...fadeUpDelay(0.1)}
            className="font-heading text-hero text-noir mb-6"
          >
            {t('hero.h1').replace(t('hero.h1.em'), '')}{' '}
            <em className="not-italic text-primary">{t('hero.h1.em')}</em>
          </motion.h1>

          <motion.p
            {...fadeUpDelay(0.2)}
            className="text-body-brand text-text-muted mb-8 max-w-lg"
          >
            {t('hero.sub')}
          </motion.p>

          <motion.div {...fadeUpDelay(0.3)} className="flex flex-wrap gap-4 mb-6 max-sm:flex-col">
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-pill bg-primary text-text-on-dark text-body-brand font-medium hover:bg-primary-hover hover:-translate-y-0.5 transition-all shadow-sm-brand"
            >
              {t('hero.cta1')}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-pill border border-line-strong text-noir text-body-brand font-medium hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all max-sm:justify-center"
            >
              {t('hero.cta2')}
            </a>
          </motion.div>

          <motion.p {...fadeUpDelay(0.4)} className="text-small-brand text-text-muted">
            {t('hero.micro')}
          </motion.p>
        </div>

        {/* Image column */}
        <motion.div
          {...fadeUpDelay(0.15)}
          className="relative flex justify-center max-md:order-first"
        >
          {/* Decorative rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
            <div className="w-[90%] h-[90%] rounded-[220px_220px_22px_22px] border border-primary-soft opacity-40" />
            <div className="absolute w-[80%] h-[80%] rounded-[220px_220px_22px_22px] border border-primary-soft opacity-25 -translate-x-4 translate-y-4" />
          </div>

          {/* Image with arched frame */}
          <div className="relative w-full max-w-[420px]">
            <Image
              src="/images/hero.jpg"
              alt="Dokter spesialis kulit Noire"
              width={800}
              height={1000}
              className="w-full h-auto rounded-[220px_220px_22px_22px] object-cover"
              priority
            />

            {/* Credential chip */}
            <div className="absolute bottom-6 -left-4 bg-white rounded-card px-4 py-3 shadow-md-brand flex items-center gap-3 max-sm:left-2 max-sm:bottom-4">
              <div className="w-9 h-9 rounded-full bg-primary-tint flex items-center justify-center text-primary text-lg">
                ✦
              </div>
              <div>
                <p className="text-label-brand text-noir font-semibold">{t('hero.chip.t')}</p>
                <p className="text-label-brand text-text-muted">{t('hero.chip.s')}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern="Hero.test"
```

Expected: 2 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Hero.tsx __tests__/components/Hero.test.tsx
git commit -m "feat: add Hero section with Framer Motion animations"
```

---

## Task 13: TrustBar, About, Services, Doctors, HowItWorks, Appointment, Articles, Testimonials, Contact

These 9 sections follow the same structural pattern as Hero. For each:
- It is a `'use client'` component
- It calls `useT()` for copy
- Main content block uses `<motion.div whileInView={{ opacity:1, y:0 }} initial={{ opacity:0, y:24 }} viewport={{ once:true }} transition={{ duration:0.5 }}>`
- Wrap motion in a `useReducedMotion()` check (same pattern as Hero)

**Visual reference for all sections:** `handoffs/Noire Clinic.html` — match the layout exactly.  
**Copy:** `src/data/strings.ts` — use the appropriate string keys (see Task 7).

For each section below, create the file with the component structure. A render smoke test verifying it renders without crashing is sufficient (no behavioral tests needed for pure display sections).

---

### 13a: TrustBar

- [ ] **Create `src/components/sections/TrustBar.tsx`**

3 trust signals in a flex row on `bg-surface-alt`, separated by hairline dividers. Stacks vertically `max-sm`. Each item: icon (🩺 / ✅ / 🏥) + bold title + muted subtitle. String keys: `trust.1.title`, `trust.1.sub`, `trust.2.*`, `trust.3.*`.

- [ ] **Commit**
```bash
git add src/components/sections/TrustBar.tsx
git commit -m "feat: add TrustBar section"
```

---

### 13b: About

- [ ] **Create `src/components/sections/About.tsx`**

2-col grid (`grid-cols-[1fr_1fr]`, stacks `max-md`). Left: `<Image src="/images/about.jpg" width={600} height={500}>` inside a `relative` container with a noir badge (absolute top-right: `bg-noir text-text-on-dark rounded-card px-4 py-3`). Right: eyebrow + `text-h2` title + body + 3 list items each with a sage checkmark (✓ in `text-accent`). String keys: `about.*`.

- [ ] **Commit**
```bash
git add src/components/sections/About.tsx
git commit -m "feat: add About section"
```

---

### 13c: Services

- [ ] **Create `src/components/sections/Services.tsx`**

3×2 card grid (`grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1`). Each card: `bg-white rounded-card shadow-sm-brand border border-line hover:-translate-y-1 transition-transform`. Inside: icon tile (`bg-primary-tint rounded-sm w-12 h-12 flex items-center justify-center text-2xl`) + title (text-h3) + desc (text-small-brand text-text-muted) + link (`text-primary`). 

Service icons (in order): 🔍 💊 ✨ 🔦 💧 🌿  
String keys: `service.1.title`, `service.1.desc` … `service.6.*`, `services.eyebrow`, `services.title`, `services.sub`, `service.link`.

- [ ] **Commit**
```bash
git add src/components/sections/Services.tsx
git commit -m "feat: add Services section"
```

---

### 13d: Doctors

- [ ] **Create `src/components/sections/Doctors.tsx`**

2-card row (`grid grid-cols-2 max-sm:grid-cols-1 gap-8`). Each card: `bg-white rounded-card shadow-sm-brand overflow-hidden`. Card layout: `grid grid-cols-[0.8fr_1fr] max-sm:grid-cols-1`. Left: `<Image width={400} height={500}` filling the col. Right: padding, name `[PLACEHOLDER]` bold, `text-label-brand text-primary` title, bio text, STR number in `text-label-brand text-text-muted`, IG handle. String keys: `doctors.eyebrow`, `doctors.title`, `doctor.title`, `doctor.bio.1`, `doctor.bio.2`.

- [ ] **Commit**
```bash
git add src/components/sections/Doctors.tsx
git commit -m "feat: add Doctors section"
```

---

### 13e: HowItWorks

- [ ] **Create `src/components/sections/HowItWorks.tsx`**

4-step row (`grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1`). Steps connected by a thin `bg-primary-soft h-[1px]` line rendered as a pseudo-element or an absolutely-positioned div between step circles (desktop only — `hidden max-md:hidden`). Each step: numbered ring (`w-12 h-12 rounded-full border-2 border-primary text-primary font-heading font-semibold flex items-center justify-center`) + title + subtitle. String keys: `how.*`.

- [ ] **Commit**
```bash
git add src/components/sections/HowItWorks.tsx
git commit -m "feat: add HowItWorks section"
```

---

### 13f: Appointment

- [ ] **Create `src/components/sections/Appointment.tsx`**

Centered layout, `bg-primary-tint`. Eyebrow + `text-h2` title + subtitle + info row (3 items: 📍 location, 🕐 hours, 📱 WhatsApp label) + large CTA button (`w-full max-w-sm mx-auto rounded-pill bg-primary text-text-on-dark py-4 text-body-brand font-medium`) + secondary email line. String keys: `appoint.*`.

- [ ] **Commit**
```bash
git add src/components/sections/Appointment.tsx
git commit -m "feat: add Appointment section"
```

---

### 13g: Articles

- [ ] **Create `src/components/sections/Articles.tsx`**

3-card row (`grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1`). Import `articles` from `@/data/articles` and `useT` and `useLanguage`. Each card links to `/articles/${slug}`. Card: `bg-white rounded-card shadow-sm-brand overflow-hidden hover:-translate-y-1 transition-transform`. Image: `<Image width={400} height={260}` with `object-cover` + `hover:scale-105 transition-transform duration-500`. Below image: `px-5 py-4` — category tag (`bg-accent-soft text-accent rounded-pill text-label-brand px-3 py-1`) + title + excerpt + byline (`text-label-brand text-text-muted`) + "Baca Selengkapnya →" link.

Use `useLanguage()` to select `article.title[lang]`, `article.excerpt[lang]`, `article.category[lang]` for each article.

- [ ] **Commit**
```bash
git add src/components/sections/Articles.tsx
git commit -m "feat: add Articles section with links to article detail pages"
```

---

### 13h: Testimonials

- [ ] **Create `src/components/sections/Testimonials.tsx`**

`bg-surface-alt`. 3-card row (`grid grid-cols-3 max-md:grid-cols-1`). Inline testimonial data (not in strings.ts — hardcoded in this component since testimonials are not i18n'd):

```ts
const testimonials = [
  { name: 'Rina A.', treatment: { id: 'Perawatan Jerawat', en: 'Acne Treatment' }, quote: { id: '"Setelah 3 bulan perawatan jerawat, kulit saya jauh lebih bersih. Dokternya sabar menjelaskan setiap langkah."', en: '"After 3 months of acne treatment, my skin is so much clearer. The doctor patiently explained every step."' } },
  { name: 'Dian S.', treatment: { id: 'Konsultasi Kulit', en: 'Skin Consultation' }, quote: { id: '"Baru pertama kali ke klinik kulit dan tidak menyesal. Tidak ada tekanan, tidak buru-buru, terasa personal."', en: '"My first time at a skin clinic and I don\'t regret it. No pressure, no rushing — it felt very personal."' } },
  { name: 'Anissa W.', treatment: { id: 'Laser & Teknologi', en: 'Laser Treatment' }, quote: { id: '"Flek hitam saya sudah jauh berkurang setelah 2 sesi laser. Hasilnya lebih baik dari yang saya harapkan."', en: '"My dark spots have reduced significantly after 2 laser sessions. The results exceeded my expectations."' } },
]
```

Each card: `bg-white rounded-card shadow-sm-brand p-6`. Stars: 5× `★` in `text-star`. Quote in `text-body-brand italic`. Name bold + treatment type in `text-label-brand text-text-muted` below.

- [ ] **Commit**
```bash
git add src/components/sections/Testimonials.tsx
git commit -m "feat: add Testimonials section"
```

---

### 13i: Contact

- [ ] **Create `src/components/sections/Contact.tsx`**

2-col grid (`grid grid-cols-[1fr_1fr] max-md:grid-cols-1`). Left: map placeholder — `bg-surface-alt rounded-card aspect-video flex items-center justify-center border border-line` with a centered "🗺 Peta Lokasi" label. Right: address block with 4 rows (📍 address, 📱 WhatsApp link, ✉ email, 📷 Instagram) + operating hours table:

```tsx
const hours = [
  { day: { id: 'Senin–Jumat', en: 'Mon–Fri' }, time: '09.00–20.00', closed: false },
  { day: { id: 'Sabtu', en: 'Sat' }, time: '09.00–17.00', closed: false },
  { day: { id: 'Minggu', en: 'Sun' }, time: { id: 'Tutup', en: 'Closed' }, closed: true },
]
```

Sunday row uses `text-primary` to highlight "Tutup/Closed". String keys: `contact.*`.

- [ ] **Commit**
```bash
git add src/components/sections/Contact.tsx
git commit -m "feat: add Contact section with hours table"
```

---

## Task 14: Article Detail Page

**Files:**
- Create: `src/app/articles/[slug]/page.tsx`

- [ ] **Step 1: Create the article page**

```tsx
// src/app/articles/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { articles } from '@/data/articles'
import ArticlePageClient from './ArticlePageClient'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  return {
    title: `${article.title.id} — NOIRE`,
    description: article.excerpt.id,
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()
  return <ArticlePageClient article={article} />
}
```

- [ ] **Step 2: Create the client component for article page**

```tsx
// src/app/articles/[slug]/ArticlePageClient.tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/context/LanguageContext'
import type { Article } from '@/data/articles'

export default function ArticlePageClient({ article }: { article: Article }) {
  const { lang } = useLanguage()

  return (
    <>
      <Nav />
      <main className="pt-[76px]">
        {/* Hero image */}
        <div className="relative w-full h-[340px] overflow-hidden">
          <Image
            src={article.image}
            alt={article.title[lang]}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-noir/30" />
        </div>

        {/* Article content */}
        <div className="container-brand py-16 max-w-2xl">
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 text-small-brand text-text-muted hover:text-primary transition-colors mb-8"
          >
            ← {lang === 'id' ? 'Kembali' : 'Back'}
          </Link>

          <span className="inline-block bg-accent-soft text-accent text-label-brand px-3 py-1 rounded-pill mb-4">
            {article.category[lang]}
          </span>

          <h1 className="font-heading text-h2 text-noir mb-4">{article.title[lang]}</h1>

          <p className="text-label-brand text-text-muted mb-8">{article.byline[lang]}</p>

          <div className="text-body-brand text-noir leading-relaxed space-y-5">
            {article.content[lang].split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/articles/
git commit -m "feat: add static article detail pages with generateStaticParams"
```

---

## Task 15: Landing Page (page.tsx)

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace the generated page.tsx**

```tsx
// src/app/page.tsx
import Nav from '@/components/layout/Nav'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Doctors from '@/components/sections/Doctors'
import HowItWorks from '@/components/sections/HowItWorks'
import Appointment from '@/components/sections/Appointment'
import Articles from '@/components/sections/Articles'
import Testimonials from '@/components/sections/Testimonials'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <section id="about"><About /></section>
        <section id="services"><Services /></section>
        <section id="doctors"><Doctors /></section>
        <HowItWorks />
        <section id="appointment"><Appointment /></section>
        <section id="articles"><Articles /></section>
        <Testimonials />
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Run dev server and verify the full page renders**

```bash
npm run dev
```

Open http://localhost:3000. Scroll through all 12 sections. Check:
- Fonts loaded (Outfit headings, DM Sans body)
- All 7 images visible
- Language toggle switches between ID/EN
- Nav scroll behavior (transparent → frosted)
- Hamburger opens/closes on mobile viewport
- Article card links navigate to `/articles/<slug>`

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: compose landing page with all 12 sections"
```

---

## Task 16: Build + Verify Static Export

**Files:**
- Verify: `out/` directory

- [ ] **Step 1: Run the build**

```bash
npm run build
```

Expected: build completes with no errors. Output includes:
```
Route (app)                               Size
┌ ○ /                                     ...
├ ○ /articles/kulit-sehat-musim-hujan     ...
├ ○ /articles/spkk-vs-dokter-umum         ...
└ ○ /articles/mengenal-chemical-peel      ...
```

- [ ] **Step 2: Verify out/ directory structure**

```powershell
Get-ChildItem out -Recurse -Filter "*.html" | Select-Object FullName
```

Expected output includes:
```
out\index.html
out\articles\kulit-sehat-musim-hujan\index.html
out\articles\spkk-vs-dokter-umum\index.html
out\articles\mengenal-chemical-peel\index.html
```

- [ ] **Step 3: Serve the out/ directory locally and do a final check**

```bash
npx serve out
```

Open http://localhost:3000. Verify:
- Landing page loads fully (all sections, all images)
- Navigating to `/articles/kulit-sehat-musim-hujan/` works and shows article content
- Language toggle works on both landing and article pages
- No 404s in the browser console

- [ ] **Step 4: Run all tests one final time**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: complete Noire Clinic Next.js 15 static site rebuild"
```

---

## Deployment Notes (nginx)

Point nginx document root to the `out/` directory. Minimal config:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/concept-clinic/out;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

`trailingSlash: true` means each route is a directory with `index.html` — `try_files $uri $uri/` handles this natively.
