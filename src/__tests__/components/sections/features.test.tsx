import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Features } from '@/components/sections/features'
import { siteConfig } from '@/data/site-config'

describe('Features', () => {
  it('renders section heading', () => {
    render(<Features />)
    expect(screen.getByText('modern teams work', { exact: false })).toBeInTheDocument()
  })

  it('renders all 6 feature cards from site config', () => {
    render(<Features />)
    expect(siteConfig.features).toHaveLength(6)
    for (const feature of siteConfig.features) {
      expect(screen.getByText(feature.title)).toBeInTheDocument()
    }
  })

  it('each card has a title', () => {
    render(<Features />)
    for (const feature of siteConfig.features) {
      expect(screen.getByText(feature.title)).toBeInTheDocument()
    }
  })

  it('each card has a description', () => {
    render(<Features />)
    for (const feature of siteConfig.features) {
      expect(screen.getByText(feature.description)).toBeInTheDocument()
    }
  })

  it('each card has an icon container element', () => {
    const { container } = render(<Features />)
    // Icon containers use a specific class combination
    const iconContainers = container.querySelectorAll('.bg-indigo-500\\/10')
    expect(iconContainers.length).toBe(siteConfig.features.length)
  })

  it('renders the "Everything you need" label', () => {
    render(<Features />)
    expect(screen.getByText('Everything you need')).toBeInTheDocument()
  })
})
