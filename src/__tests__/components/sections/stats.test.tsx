import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Stats } from '@/components/sections/stats'
import { siteConfig } from '@/data/site-config'

describe('Stats', () => {
  it('renders "By the numbers" heading', () => {
    render(<Stats />)
    expect(screen.getByText('By the numbers')).toBeInTheDocument()
  })

  it('renders all stat labels', () => {
    render(<Stats />)
    for (const stat of siteConfig.stats) {
      expect(screen.getByText(stat.label)).toBeInTheDocument()
    }
  })

  it('renders all stat suffixes', () => {
    render(<Stats />)
    const suffixes = siteConfig.stats.map((s) => s.suffix)
    for (const suffix of suffixes) {
      const elements = screen.getAllByText(suffix)
      expect(elements.length).toBeGreaterThan(0)
    }
  })

  it('renders the correct number of stat items', () => {
    render(<Stats />)
    for (const stat of siteConfig.stats) {
      expect(screen.getByText(stat.label)).toBeInTheDocument()
    }
    expect(siteConfig.stats).toHaveLength(4)
  })
})
