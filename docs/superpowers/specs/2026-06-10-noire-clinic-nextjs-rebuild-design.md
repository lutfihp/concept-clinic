# Noire Clinic — Next.js 15 Rebuild Design Spec
**Date:** 2026-06-10  
**Project:** concept-clinic (Codading portfolio piece)  
**Source:** `handoffs/Noire Clinic.html` + `handoffs/README-handoff.md`

---

## 1. Overview

Rebuild the existing Noire Clinic HTML/CSS prototype into a production-quality Next.js 15 static site. This is a Codading portfolio piece demonstrating a doctor-led skin & aesthetics clinic landing page ("NOIRE — Klinik Kulit & Estetika").

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion  
**Output:** `next export` → `out/` directory, served from VPS via nginx  
**Languages:** Bahasa Indonesia (default) + English via client-side toggle

---

## 2. Project Structure

```
concept-clinic/
├── handoffs/                        # existing — untouched
├── docs/superpowers/specs/          # this file lives here
├── src/
│   ├── app/
│   │   ├── layout.tsx               # root layout: fonts, metadata, LanguageProvider wrapper
│   │   ├── page.tsx                 # landing page — composes all 12 section components
│   │   └── articles/
│   │       └── [slug]/
│   │           └── page.tsx         # static article detail page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx
│   │   │   └── Footer.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── TrustBar.tsx
│   │       ├── About.tsx
│   │       ├── Services.tsx
│   │       ├── Doctors.tsx
│   │       ├── HowItWorks.tsx
│   │       ├── Appointment.tsx
│   │       ├── Articles.tsx
│   │       ├── Testimonials.tsx
│   │       └── Contact.tsx
│   ├── context/
│   │   └── LanguageContext.tsx
│   ├── data/
│   │   ├── strings.ts               # all ID/EN copy from README §6
│   │   └── articles.ts              # 3 article entries with slug + content
│   └── lib/
│       └── utils.ts                 # cn() helper (clsx + tailwind-merge)
├── public/
│   └── images/                      # locally hosted Pexels images (7 files)
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 3. Next.js Config

```ts
// next.config.ts
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },   // required for static export
  trailingSlash: true,             // /articles/slug/ → index.html, nginx-friendly
}
```

`trailingSlash: true` ensures nginx can serve article pages without URL-rewrite rules — Next.js generates `/articles/<slug>/index.html` in `out/`.

---

## 4. Tailwind Config — Design Tokens

All tokens from README §2 mapped to `tailwind.config.ts` `theme.extend`:

### 4.1 Colors
```ts
colors: {
  noir:          '#2B2330',  // headings, body text
  'text-muted':  '#8C8490',  // captions, secondary
  'text-on-dark':'#F6EEF0',  // footer
  surface:       '#FBF7F5',  // page background
  'surface-alt': '#F4E9E7',  // alternating sections
  'surface-sage':'#EEF0E8',  // sage accent block
  primary:       '#A75D67',  // CTAs, links
  'primary-hover':'#944E58',
  'primary-soft':'#EBD7D7',  // timeline, soft fills
  'primary-tint':'#F7ECEC',  // appointment section, icon bg
  accent:        '#7F8A6B',  // sage micro-accents
  'accent-soft': '#E6EADD',  // sage icon backgrounds
  line:          '#ECE0DE',  // hairline borders
  'line-strong': '#E0D2CF',  // dividers, outline buttons
  star:          '#C9A24B',  // testimonial stars
}
```

### 4.2 Typography
Outfit + DM Sans loaded via `next/font/google`, injected as CSS variables `--font-heading` / `--font-body`.

```ts
fontFamily: {
  heading: ['var(--font-heading)', 'sans-serif'],
  body:    ['var(--font-body)',    'sans-serif'],
}
```

Font sizes use `clamp()` values from README §2.2, defined as custom utilities in `globals.css` (Tailwind's `fontSize` config doesn't support `clamp` natively).

### 4.3 Border Radius
```ts
borderRadius: {
  card: '16px',
  sm:   '10px',
  pill: '9999px',
}
```

### 4.4 Box Shadow
```ts
boxShadow: {
  'sm-brand': '0 4px 20px rgba(43,35,48,.05)',
  'md-brand': '0 12px 40px rgba(43,35,48,.08)',
  'lg-brand': '0 24px 60px rgba(43,35,48,.10)',
}
```

---

## 5. i18n — LanguageProvider

**Approach:** simple client-side context, no URL changes, no external library.

```ts
// src/context/LanguageContext.tsx
type Lang = 'id' | 'en'
// - exposes: lang, setLang
// - persists to localStorage('noire-lang') on toggle
// - sets document.documentElement.lang on change
// - default: 'id'
```

**`useT()` hook** — returns `t(key: keyof typeof strings.id): string` for the active language.

**`strings.ts`** — typed object with all 60+ key-value pairs from README §6, structured as:
```ts
export const strings = {
  id: { 'nav.about': 'Tentang Kami', ... },
  en: { 'nav.about': 'About', ... },
}
```

The `LanguageProvider` wraps the root layout client component. All section components that render copy are client components and call `useT()`.

---

## 6. Component Architecture

### 6.1 Server vs Client split
Components only need `'use client'` if they use hooks (language context, Framer Motion, scroll behavior). The goal is to keep as many components server-rendered as possible for static export — but since language state is client-side, most section components will be client components.

| Component | Directive | Reason |
|---|---|---|
| `Nav` | `'use client'` | scroll state, hamburger, language toggle |
| `Hero` | `'use client'` | Framer Motion entrance, language |
| `TrustBar` | `'use client'` | language |
| `About` | `'use client'` | language, Framer Motion |
| `Services` | `'use client'` | language, Framer Motion |
| `Doctors` | `'use client'` | language, Framer Motion |
| `HowItWorks` | `'use client'` | language, Framer Motion |
| `Appointment` | `'use client'` | language, Framer Motion |
| `Articles` | `'use client'` | language, Framer Motion |
| `Testimonials` | `'use client'` | language, Framer Motion |
| `Contact` | `'use client'` | language, Framer Motion |
| `Footer` | `'use client'` | language |
| `app/layout.tsx` | server | wraps LanguageProvider (client boundary inside) |
| `app/page.tsx` | server | composes section components |

### 6.2 Scroll animations
Each section's main content block uses:
```tsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, ease: 'easeOut' }}
>
```
A `useReducedMotion()` check from Framer Motion disables animations when the OS `prefers-reduced-motion` is set.

### 6.3 Images
- All 7 Pexels images downloaded to `public/images/` with descriptive filenames
- All `<img>` replaced with `next/image` `<Image>` with `width`/`height` from README §7 ratios
- Hero image uses the arched frame via Tailwind `rounded-[220px_220px_22px_22px]` (arbitrary value)
- `unoptimized: true` in `next.config.ts` — no server-side optimization, images served as-is

---

## 7. Article Routes

### 7.1 Data shape (`src/data/articles.ts`)
```ts
type Article = {
  slug: string
  category: { id: string; en: string }
  title: { id: string; en: string }
  excerpt: { id: string; en: string }
  content: { id: string; en: string }   // placeholder body prose (~3 paragraphs)
  image: string                          // '/images/article-1.jpg'
  byline: { id: string; en: string }
}
```

Three entries with slugs: `kulit-sehat-musim-hujan`, `spkk-vs-dokter-umum`, `mengenal-chemical-peel`.

### 7.2 Route (`app/articles/[slug]/page.tsx`)
- `generateStaticParams()` → 3 HTML files at build
- `generateMetadata()` → per-article `<title>` + `<description>`
- Page layout: Nav + hero image + category tag + title + body prose + "← Kembali" link
- Client-side language toggle works on article pages (same LanguageProvider via layout)

---

## 8. Landing Page Sections

All 12 sections from the prototype, faithful to the README handoff:

| # | Component | Key notes |
|---|---|---|
| 1 | `Nav` | Sticky 76px; transparent → surface+blur on scroll; hamburger ≤980px; ID/EN toggle |
| 2 | `Hero` | 2-col; arched image frame; floating credential chip; decorative rings |
| 3 | `TrustBar` | surface-alt band; 3 trust signals + dividers; stacks ≤600px |
| 4 | `About` | 2-col; noir badge top-right on image; 3 sage-check bullets |
| 5 | `Services` | 3×2 card grid; hover lift; icon tile + title + desc + link |
| 6 | `Doctors` | 2 cards; photo 4:5 + info; STR number shown; stacks ≤600px |
| 7 | `HowItWorks` | 4-step row; primary-soft connector line desktop only; numbered rings |
| 8 | `Appointment` | primary-tint bg; location/hours/WA info row; large WhatsApp CTA |
| 9 | `Articles` | 3 cards; image zoom on hover; category tag; links to `/articles/[slug]` |
| 10 | `Testimonials` | surface-alt; gold stars; first name + initial only; no photos |
| 11 | `Contact` | 2-col; map placeholder iframe; address + WA + email + hours table |
| 12 | `Footer` | noir bg; wordmark + tagline; nav + connect columns; concept disclaimer |

---

## 9. Responsive Breakpoints

Matches prototype exactly (Tailwind breakpoints used):

| Breakpoint | Changes |
|---|---|
| `md` (≤980px → `max-md`) | Nav → hamburger; hero/about stack; services 2-col; doctors 1-col; steps 2-col (connector hidden); articles 2-col; testimonials/contact/footer 1-col |
| `sm` (≤600px → `max-sm`) | Gutter 20px; lang toggle hidden in bar (in menu only); services/articles/doctors 1-col; trust stacks; steps 1-col left-aligned; buttons full-width |

Tailwind's default `md` is 768px — `max-md` variant used for mobile-first overrides at the 980px threshold. Custom `screens` values added to `tailwind.config.ts`:
```ts
screens: { 'max-md': { max: '980px' }, 'max-sm': { max: '600px' } }
```

---

## 10. Out of Scope

- Real doctor names, STR numbers, address, WhatsApp number — all remain `[PLACEHOLDER]`
- Google Maps embed — stays as a styled placeholder `<div>`
- Real article content — placeholder prose (~3 paragraphs per article)
- SEO beyond basic `generateMetadata` (no sitemap, no robots.txt)
- Contact form / WhatsApp deep-link logic beyond the static href

---

## 11. Deployment

Build command: `npm run build` → generates `out/`  
Nginx document root: `out/`  
No special rewrite rules needed (trailingSlash handles directory-based routing).
