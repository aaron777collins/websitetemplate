import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Badge } from '@/components/ui/badge'

describe('Badge', () => {
  it('renders with text content', () => {
    render(<Badge>New</Badge>)
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('renders with default variant classes', () => {
    const { container } = render(<Badge>Default</Badge>)
    const badge = container.firstChild as HTMLElement
    // default variant has indigo styling
    expect(badge.className).toMatch(/indigo/)
  })

  it('renders with secondary variant', () => {
    const { container } = render(<Badge variant="secondary">Secondary</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toMatch(/bg-secondary/)
  })

  it('renders with outline variant', () => {
    const { container } = render(<Badge variant="outline">Outline</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toMatch(/bg-transparent/)
  })

  it('applies custom className', () => {
    const { container } = render(<Badge className="extra-class">Label</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toMatch(/extra-class/)
  })
})
