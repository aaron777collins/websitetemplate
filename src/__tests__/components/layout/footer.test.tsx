import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@/test/test-utils'
import { Footer } from '@/components/layout/footer'
import { siteConfig } from '@/data/site-config'

describe('Footer', () => {
  it('renders company name/logo', () => {
    render(<Footer />)
    const names = screen.getAllByText(siteConfig.name)
    expect(names.length).toBeGreaterThan(0)
  })

  it('renders footer column titles', () => {
    render(<Footer />)
    for (const column of siteConfig.footer.columns) {
      expect(screen.getByText(column.title)).toBeInTheDocument()
    }
  })

  it('renders footer column links', () => {
    render(<Footer />)
    // Check at least one link from each column is rendered
    for (const column of siteConfig.footer.columns) {
      for (const link of column.links) {
        const els = screen.getAllByText(link.label)
        expect(els.length).toBeGreaterThan(0)
      }
    }
  })

  it('renders social media links with aria-labels', () => {
    render(<Footer />)
    for (const social of siteConfig.footer.social) {
      expect(screen.getByRole('link', { name: social.label })).toBeInTheDocument()
    }
  })

  it('renders newsletter form with input and submit button', () => {
    render(<Footer />)
    expect(screen.getByRole('textbox', { name: /email address/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: siteConfig.footer.newsletter.buttonLabel })).toBeInTheDocument()
  })

  it('newsletter form clears input on submit', async () => {
    render(<Footer />)
    const input = screen.getByRole('textbox', { name: /email address/i }) as HTMLInputElement
    fireEvent.change(input, { target: { value: 'test@example.com' } })
    expect(input.value).toBe('test@example.com')

    fireEvent.submit(input.closest('form')!)
    await waitFor(() => {
      expect(input.value).toBe('')
    })
  })

  it('renders copyright text', () => {
    render(<Footer />)
    expect(screen.getByText(siteConfig.footer.copyright)).toBeInTheDocument()
  })

  it('renders newsletter title', () => {
    render(<Footer />)
    expect(screen.getByText(siteConfig.footer.newsletter.title)).toBeInTheDocument()
  })

  it('renders newsletter subtitle', () => {
    render(<Footer />)
    expect(screen.getByText(siteConfig.footer.newsletter.subtitle)).toBeInTheDocument()
  })
})
