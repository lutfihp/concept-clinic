import { render, screen } from '@testing-library/react'
import { Hero } from '@/components/sections/Hero'
import { LanguageProvider } from '@/context/LanguageContext'
import { strings } from '@/data/strings'

function renderHero() {
  return render(
    <LanguageProvider>
      <Hero />
    </LanguageProvider>
  )
}

beforeEach(() => {
  localStorage.clear()
})

describe('Hero', () => {
  it('renders the h1 headline', () => {
    renderHero()
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders the primary CTA button', () => {
    renderHero()
    expect(screen.getByText(strings.id['hero.cta1'])).toBeInTheDocument()
  })

  it('renders the secondary CTA link', () => {
    renderHero()
    expect(screen.getByText(strings.id['hero.cta2'])).toBeInTheDocument()
  })

  it('renders the eyebrow text', () => {
    renderHero()
    expect(screen.getByText(strings.id['hero.eyebrow'])).toBeInTheDocument()
  })
})
