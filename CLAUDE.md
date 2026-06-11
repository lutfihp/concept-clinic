# Noire Clinic — Concept Clinic Project

A static Next.js portfolio site for **Codading** (software house). Demonstrates web design capability via a fictional skin & aesthetics clinic brand called **NOIRE**. Fully bilingual (ID/EN). Deployed as `next export` static HTML for VPS + nginx.

---

## Tech Stack

- **Next.js 16.2.9** (App Router, static export)
- **TypeScript** (strict)
- **Tailwind CSS v4** — CSS-first config via `@theme {}` in `src/app/globals.css`
- **Framer Motion ^12** — `whileInView` scroll animations with `useReducedMotion()` guard
- **Jest 30** + Testing Library — TDD throughout

---

## Key Commands

```bash
npm run dev        # start dev server (localhost:3000)
npm run build      # static export → out/
npm test           # run all tests (23 tests, 6 suites)
npm run test:watch # watch mode
```

> **Jest 30 note:** use `--testPathPatterns` (plural). The old `--testPathPattern` flag is removed.

---

## Project Structure

```
src/
  app/
    layout.tsx                    # Root layout: fonts, Providers wrapper
    page.tsx                      # Landing page — composes all 12 sections
    globals.css                   # Tailwind v4 theme tokens + utility classes
    articles/[slug]/page.tsx      # Static article detail routes
  components/
    layout/
      Nav.tsx                     # Sticky nav, hamburger, language toggle
      Footer.tsx                  # Dark footer with links + concept disclaimer
    sections/
      Hero.tsx                    # Full-screen hero with Framer Motion entrance
      TrustBar.tsx                # 3 trust signals on dark background
      About.tsx                   # Split image + text with list items
      Services.tsx                # 6-card services grid
      Doctors.tsx                 # 2 doctor cards with photo overlay
      HowItWorks.tsx              # 4-step numbered process
      Appointment.tsx             # Dark CTA section with WhatsApp link
      Articles.tsx                # 3-card article grid (pulls from data)
      Testimonials.tsx            # 3 testimonial blockquotes
      Contact.tsx                 # Address/hours/WA info + map placeholder
    ArticlePageClient.tsx         # Client component for article detail pages
    Providers.tsx                 # Wraps app in LanguageProvider
  context/
    LanguageContext.tsx            # Lang state (id/en), localStorage persist, useT()
  data/
    strings.ts                    # All UI copy — 80+ bilingual key-value pairs
    articles.ts                   # 3 full bilingual article entries + Article type
  lib/
    utils.ts                      # cn() = twMerge(clsx(...))

__tests__/                        # Mirrors src/ structure
  lib/utils.test.ts
  context/LanguageContext.test.tsx
  data/strings.test.ts
  data/articles.test.ts
  components/layout/Nav.test.tsx
  components/sections/Hero.test.tsx

public/images/                    # 7 placeholder images from picsum.photos
  hero.jpg, about.jpg, doctor-1.jpg, doctor-2.jpg
  article-1.jpg, article-2.jpg, article-3.jpg

out/                              # Static build output (gitignored)
  index.html                      # Landing page
  articles/*/index.html           # 3 article pages

deployment.md                     # Step-by-step VPS deployment guide (nginx + certbot + FileZilla)
```

---

## Design System (Tailwind v4)

Tokens defined in `src/app/globals.css` under `@theme {}`:

| Token | Value |
|---|---|
| `--color-noir` | `#2B2330` (dark brand background) |
| `--color-primary` | `#A75D67` (mauve-rose CTA colour) |
| `--color-surface` | `#FBF7F5` (warm off-white page bg) |
| `--color-text-muted` | `#8C8490` |
| `--font-heading` | Outfit (Google Fonts) |
| `--font-body` | DM Sans (Google Fonts) |

Custom utilities in `@layer utilities`:
- `.text-hero`, `.text-h2`, `.text-h3` — fluid heading sizes
- `.text-body-brand`, `.text-small-brand`, `.text-label-brand`
- `.section-py` — `clamp(64px, 9vw, 120px)` vertical padding
- `.container-brand` — max-w 1200px with fluid inline padding

Custom variants:
- `max-md` → `@media (max-width: 980px)`
- `max-sm` → `@media (max-width: 600px)`

---

## i18n Pattern

Single `LanguageProvider` context (no URL routing):

```tsx
// Reading a string
const t = useT()
t('nav.about')  // → 'Tentang Kami' (id) or 'About' (en)

// Reading raw lang
const { lang, setLang } = useLanguage()  // lang: 'id' | 'en'
```

- Default language: `id`
- Persisted in `localStorage` under key `noire-lang`
- All copy lives in `src/data/strings.ts` — both `id` and `en` must have identical key sets
- Article bilingual fields use `{ id: string; en: string }` objects (not the `t()` hook)

---

## Article Data Shape

```ts
interface Article {
  slug: string         // URL segment
  date: string         // ISO date
  readingTime: number  // minutes
  image: string        // /images/article-N.jpg
  category: { id: string; en: string }
  title:    { id: string; en: string }
  excerpt:  { id: string; en: string }
  content:  { id: string; en: string }  // paragraphs separated by \n\n
}
```

Slugs: `kulit-sehat-musim-hujan`, `spkk-vs-dokter-umum`, `mengenal-chemical-peel`

---

## Animation Pattern

All sections use Framer Motion `whileInView` with `useReducedMotion()` guard:

```tsx
const reduced = useReducedMotion()

<motion.div
  initial={reduced ? {} : { opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-60px' }}
  transition={{ duration: 0.55 }}
>
```

When returning a full `Variants` object (with named keys), return `undefined` not `{}` for the reduced case — TypeScript will reject `{}` as incompatible with the `Variants` type.

---

## Build Output

`npm run build` produces `out/` (static HTML, no server needed):

```
out/index.html                                 ~46 KB
out/articles/kulit-sehat-musim-hujan/index.html
out/articles/spkk-vs-dokter-umum/index.html
out/articles/mengenal-chemical-peel/index.html
```

Serve with: `npx serve out` or `nginx` pointing `root` at the `out/` directory.

---

## Git / Deployment Status

- **GitHub repo:** https://github.com/lutfihp/concept-clinic (branch: `main`)
- **Deployment guide:** `deployment.md` at project root — covers first-time nginx+certbot setup and recurring build→FileZilla→upload workflow
- **VPS target:** `/var/www/concept-clinic` — fill in `YOUR_SUBDOMAIN`, `YOUR_VPS_IP`, `YOUR_SSH_USER` in `deployment.md` before first deploy

---

## What Remains / Possible Next Work

- [ ] **Replace placeholder images** — picsum.photos images are used throughout; swap with real clinic photography or purchased stock photos
- [ ] **Real clinic address/contact** — several placeholder strings (`Jl. [Alamat Klinik]`, `+62 8xx-xxxx-xxxx`, WA link) need real data
- [ ] **Doctor names and bios** — `[X]` placeholders in `doctor.bio.1` / `doctor.bio.2` strings
- [ ] **Google Maps embed** — `Contact.tsx` has a placeholder div instead of a real map
- [ ] **Testimonials language toggle** — `Testimonials.tsx` currently hardcodes `text.id`; wire to `lang` to show bilingual reviews
- [ ] **Article back-link i18n** — "Kembali ke Artikel" in `ArticlePageClient.tsx` is hardcoded ID
- [ ] **OG/meta images** — `layout.tsx` has minimal metadata; add `opengraph-image` for social sharing
- [x] **GitHub repo** — live at https://github.com/lutfihp/concept-clinic
- [x] **Domain / nginx config** — `deployment.md` written; `trailingSlash: true` confirmed compatible with `try_files $uri $uri/ =404`

---

## Known Quirks / Gotchas

- **Tailwind v4 syntax**: config is CSS-first (`@theme {}` in globals.css). No `tailwind.config.js`. Don't use `@theme inline {}` — that's for overriding, not defining new tokens.
- **Jest 30**: `--testPathPatterns` (plural). `setupFilesAfterEnv` (not `setupFilesAfterFramework`).
- **Framer Motion + TypeScript**: returning `{}` as a Variants placeholder fails type-check; use `undefined`.
- **Nav test regex**: `/EN|ID/i` matches "menu" (contains "en") — use exact `{ name: 'EN' }` in test queries.
- **String keys with dots**: Jest's `toHaveProperty('nav.about')` traverses nested objects. Use `toContain(k)` on `Object.keys()` instead.
- **Images**: `next/image` requires `unoptimized: true` in `next.config.ts` for static export.
- **Favicon files**: live in `src/app/` — `favicon.ico` (multi-size), `icon.svg` (modern browsers), `apple-icon.png` (iOS). Next.js App Router picks these up automatically by filename; no `<link>` tags needed.
- **Viewport themeColor**: exported as `const viewport: Viewport` (separate from `metadata`) in `layout.tsx` — Next.js 13+ requires this split.
