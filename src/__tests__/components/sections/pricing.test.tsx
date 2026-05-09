import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Pricing } from '@/components/sections/pricing'
import { siteConfig } from '@/data/site-config'

describe('Pricing', () => {
  it('renders section heading', () => {
    render(<Pricing />)
    expect(screen.getByText(siteConfig.pricing.title)).toBeInTheDocument()
  })

  it('renders section subtitle', () => {
    render(<Pricing />)
    expect(screen.getByText(siteConfig.pricing.subtitle)).toBeInTheDocument()
  })

  it('renders all 3 pricing tiers', () => {
    render(<Pricing />)
    expect(siteConfig.pricing.tiers).toHaveLength(3)
    for (const tier of siteConfig.pricing.tiers) {
      expect(screen.getByText(tier.name)).toBeInTheDocument()
    }
  })

  it('each tier shows its price', () => {
    render(<Pricing />)
    for (const tier of siteConfig.pricing.tiers) {
      expect(screen.getByText(tier.price)).toBeInTheDocument()
    }
  })

  it('each tier shows its features', () => {
    render(<Pricing />)
    for (const tier of siteConfig.pricing.tiers) {
      for (const feature of tier.features) {
        expect(screen.getByText(feature)).toBeInTheDocument()
      }
    }
  })

  it('the highlighted tier has a "Most Popular" badge', () => {
    render(<Pricing />)
    const highlighted = siteConfig.pricing.tiers.find((t) => t.highlighted)
    expect(highlighted).toBeDefined()
    expect(screen.getByText('Most Popular')).toBeInTheDocument()
  })

  it('each tier has a CTA button/link', () => {
    render(<Pricing />)
    // Starter and Professional share the "Start free trial" CTA text — use getAllByText
    const uniqueCtas = [...new Set(siteConfig.pricing.tiers.map((t) => t.cta))]
    for (const cta of uniqueCtas) {
      const elements = screen.getAllByText(cta)
      expect(elements.length).toBeGreaterThan(0)
    }
  })

  it('renders the "Pricing" section label', () => {
    render(<Pricing />)
    expect(screen.getByText('Pricing')).toBeInTheDocument()
  })
})
