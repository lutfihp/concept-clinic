import { render, screen, fireEvent, act } from '@testing-library/react'
import { Nav } from '@/components/layout/Nav'
import { LanguageProvider } from '@/context/LanguageContext'

function renderNav() {
  return render(
    <LanguageProvider>
      <Nav />
    </LanguageProvider>
  )
}

beforeEach(() => {
  localStorage.clear()
})

describe('Nav', () => {
  it('renders brand name', () => {
    renderNav()
    expect(screen.getByText('NOIRE')).toBeInTheDocument()
  })

  it('renders nav links', () => {
    renderNav()
    expect(screen.getByText('Tentang Kami')).toBeInTheDocument()
    expect(screen.getByText('Layanan')).toBeInTheDocument()
  })

  it('renders language toggle button', () => {
    renderNav()
    expect(screen.getByRole('button', { name: 'EN' })).toBeInTheDocument()
  })

  it('toggles language on button click', () => {
    renderNav()
    const toggleBtn = screen.getByRole('button', { name: 'EN' })
    fireEvent.click(toggleBtn)
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  it('renders hamburger button on mobile', () => {
    renderNav()
    expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument()
  })
})
