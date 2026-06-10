import { render, screen, fireEvent } from '@testing-library/react'
import { LanguageProvider, useLanguage, useT } from '@/context/LanguageContext'
import { strings } from '@/data/strings'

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

beforeEach(() => {
  localStorage.clear()
})

describe('LanguageProvider', () => {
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
