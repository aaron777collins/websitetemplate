import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@/test/test-utils'
import { FAQ } from '@/components/sections/faq'
import { siteConfig } from '@/data/site-config'

describe('FAQ', () => {
  it('renders section heading', () => {
    render(<FAQ />)
    expect(screen.getByText('Questions & answers')).toBeInTheDocument()
  })

  it('renders all FAQ questions', () => {
    render(<FAQ />)
    for (const item of siteConfig.faq) {
      expect(screen.getByText(item.question)).toBeInTheDocument()
    }
  })

  it('FAQ questions are visible as trigger buttons', () => {
    render(<FAQ />)
    for (const item of siteConfig.faq) {
      expect(screen.getByRole('button', { name: item.question })).toBeInTheDocument()
    }
  })

  it('clicking a question reveals the answer', () => {
    render(<FAQ />)
    const firstItem = siteConfig.faq[0]!
    const trigger = screen.getByRole('button', { name: firstItem.question })

    // Before click — trigger is closed
    expect(trigger).toHaveAttribute('data-state', 'closed')

    fireEvent.click(trigger)

    // After click — trigger is open and answer content is present
    expect(trigger).toHaveAttribute('data-state', 'open')
    expect(screen.getByText(firstItem.answer)).toBeInTheDocument()
  })

  it('clicking a second question closes the first (single accordion)', () => {
    render(<FAQ />)
    const firstItem = siteConfig.faq[0]!
    const secondItem = siteConfig.faq[1]!

    const trigger1 = screen.getByRole('button', { name: firstItem.question })
    const trigger2 = screen.getByRole('button', { name: secondItem.question })

    fireEvent.click(trigger1)
    expect(trigger1).toHaveAttribute('data-state', 'open')

    fireEvent.click(trigger2)
    expect(trigger2).toHaveAttribute('data-state', 'open')
    expect(trigger1).toHaveAttribute('data-state', 'closed')
  })

  it('renders the "FAQ" section label', () => {
    render(<FAQ />)
    expect(screen.getByText('FAQ')).toBeInTheDocument()
  })
})
