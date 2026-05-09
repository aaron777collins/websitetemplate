import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Hero } from '@/components/sections/hero'
import { siteConfig } from '@/data/site-config'

describe('Hero', () => {
  it('renders badge text from site config', () => {
    render(<Hero />)
    expect(screen.getByText(siteConfig.hero.badge)).toBeInTheDocument()
  })

  it('renders headline title text', () => {
    render(<Hero />)
    expect(screen.getByText(siteConfig.hero.title, { exact: false })).toBeInTheDocument()
  })

  it('renders headline highlight text', () => {
    render(<Hero />)
    expect(screen.getByText(siteConfig.hero.highlight)).toBeInTheDocument()
  })

  it('renders subtitle', () => {
    render(<Hero />)
    expect(screen.getByText(siteConfig.hero.subtitle)).toBeInTheDocument()
  })

  it('renders primary CTA button text', () => {
    render(<Hero />)
    expect(screen.getByText(siteConfig.hero.primaryCta.label, { exact: false })).toBeInTheDocument()
  })

  it('renders secondary CTA button text', () => {
    render(<Hero />)
    expect(screen.getByText(siteConfig.hero.secondaryCta.label, { exact: false })).toBeInTheDocument()
  })

  it('primary CTA link has correct href', () => {
    render(<Hero />)
    const primaryLinks = screen.getAllByRole('link').filter((el) =>
      el.textContent?.includes(siteConfig.hero.primaryCta.label),
    )
    expect(primaryLinks.length).toBeGreaterThan(0)
    expect(primaryLinks[0]).toHaveAttribute('href', siteConfig.hero.primaryCta.href)
  })

  it('secondary CTA link has correct href', () => {
    render(<Hero />)
    const secondaryLinks = screen.getAllByRole('link').filter((el) =>
      el.textContent?.includes(siteConfig.hero.secondaryCta.label),
    )
    expect(secondaryLinks.length).toBeGreaterThan(0)
    expect(secondaryLinks[0]).toHaveAttribute('href', siteConfig.hero.secondaryCta.href)
  })

  it('renders dashboard mockup URL text', () => {
    render(<Hero />)
    expect(screen.getByText('app.novabiz.com/dashboard')).toBeInTheDocument()
  })
})
