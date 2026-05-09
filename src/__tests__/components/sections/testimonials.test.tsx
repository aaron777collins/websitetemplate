import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Testimonials } from '@/components/sections/testimonials'
import { siteConfig } from '@/data/site-config'

describe('Testimonials', () => {
  it('renders section heading', () => {
    render(<Testimonials />)
    expect(screen.getByText(/Loved by teams/i)).toBeInTheDocument()
  })

  it('renders all testimonial cards', () => {
    render(<Testimonials />)
    for (const testimonial of siteConfig.testimonials) {
      expect(screen.getByText(testimonial.author)).toBeInTheDocument()
    }
  })

  it('each card shows the quote text', () => {
    render(<Testimonials />)
    for (const testimonial of siteConfig.testimonials) {
      // The component wraps quotes with curly quote entities
      expect(screen.getByText(testimonial.quote, { exact: false })).toBeInTheDocument()
    }
  })

  it('each card shows the author name', () => {
    render(<Testimonials />)
    for (const testimonial of siteConfig.testimonials) {
      expect(screen.getByText(testimonial.author)).toBeInTheDocument()
    }
  })

  it('each card shows role and company', () => {
    render(<Testimonials />)
    for (const testimonial of siteConfig.testimonials) {
      // Role and company are combined in a single element: "Role, Company"
      expect(
        screen.getByText(`${testimonial.role}, ${testimonial.company}`),
      ).toBeInTheDocument()
    }
  })

  it('avatar fallbacks show initials', () => {
    render(<Testimonials />)
    for (const testimonial of siteConfig.testimonials) {
      expect(screen.getByText(testimonial.avatar)).toBeInTheDocument()
    }
  })

  it('renders "Customer stories" label', () => {
    render(<Testimonials />)
    expect(screen.getByText('Customer stories')).toBeInTheDocument()
  })
})
