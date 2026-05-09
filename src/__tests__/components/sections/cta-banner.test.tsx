import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { CTABanner } from '@/components/sections/cta-banner'
import { siteConfig } from '@/data/site-config'

describe('CTABanner', () => {
  it('renders heading with gradient text', () => {
    render(<CTABanner />)
    expect(screen.getByText('Ready to build', { exact: false })).toBeInTheDocument()
    expect(screen.getByText('the future?')).toBeInTheDocument()
  })

  it('renders subtitle', () => {
    render(<CTABanner />)
    expect(screen.getByText(siteConfig.cta.subtitle)).toBeInTheDocument()
  })

  it('renders primary button label', () => {
    render(<CTABanner />)
    expect(screen.getByText(siteConfig.cta.buttonLabel, { exact: false })).toBeInTheDocument()
  })

  it('renders secondary "Talk to sales" button', () => {
    render(<CTABanner />)
    expect(screen.getByText('Talk to sales', { exact: false })).toBeInTheDocument()
  })

  it('primary button link has correct href', () => {
    render(<CTABanner />)
    const links = screen.getAllByRole('link').filter((el) =>
      el.textContent?.includes(siteConfig.cta.buttonLabel),
    )
    expect(links.length).toBeGreaterThan(0)
    expect(links[0]).toHaveAttribute('href', siteConfig.cta.buttonHref)
  })

  it('secondary button link points to #contact', () => {
    render(<CTABanner />)
    const links = screen.getAllByRole('link').filter((el) =>
      el.textContent?.includes('Talk to sales'),
    )
    expect(links.length).toBeGreaterThan(0)
    expect(links[0]).toHaveAttribute('href', '#contact')
  })
})
