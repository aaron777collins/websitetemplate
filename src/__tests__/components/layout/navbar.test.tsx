import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Navbar } from '@/components/layout/navbar'
import { siteConfig } from '@/data/site-config'

describe('Navbar', () => {
  it('renders logo text', () => {
    render(<Navbar />)
    // The brand name appears in the NavLogo and potentially elsewhere
    const logos = screen.getAllByText(siteConfig.name)
    expect(logos.length).toBeGreaterThan(0)
  })

  it('renders navigation links from site config', () => {
    render(<Navbar />)
    for (const item of siteConfig.nav) {
      const links = screen.getAllByText(item.label)
      expect(links.length).toBeGreaterThan(0)
    }
  })

  it('renders Get Started CTA button', () => {
    render(<Navbar />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('has proper ARIA label on logo link', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: 'NovaBiz home' })).toBeInTheDocument()
  })

  it('theme toggle button exists', () => {
    render(<Navbar />)
    // ThemeToggle uses aria-label "Switch to X mode"
    const toggleBtn = screen.getByRole('button', { name: /switch to/i })
    expect(toggleBtn).toBeInTheDocument()
  })

  it('navigation links have correct hrefs', () => {
    render(<Navbar />)
    for (const item of siteConfig.nav) {
      // Use getAllByRole since links appear in both desktop nav and mobile menu
      const links = screen.getAllByRole('link', { name: item.label })
      const hrefs = links.map((l) => l.getAttribute('href'))
      expect(hrefs).toContain(item.href)
    }
  })

  it('main navigation has correct aria-label', () => {
    render(<Navbar />)
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
  })

  it('mobile menu button has open navigation menu aria-label', () => {
    render(<Navbar />)
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toBeInTheDocument()
  })
})
