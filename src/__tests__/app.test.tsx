import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '@/App'

describe('App', () => {
  it('renders without crashing', () => {
    const { container } = render(<App />)
    expect(container).toBeTruthy()
  })

  it('renders the hero section', () => {
    render(<App />)
    expect(screen.getByText('Introducing NovaBiz 2.0')).toBeInTheDocument()
  })

  it('renders the features section', async () => {
    render(<App />)
    expect(await screen.findByText('Everything you need', {}, { timeout: 5000 })).toBeInTheDocument()
  })

  it('renders the stats section', async () => {
    render(<App />)
    expect(await screen.findByText('By the numbers')).toBeInTheDocument()
  })

  it('renders the testimonials section', async () => {
    render(<App />)
    expect(await screen.findByText('Customer stories')).toBeInTheDocument()
  })

  it('renders the pricing section', async () => {
    render(<App />)
    expect(await screen.findByText('Simple, transparent pricing')).toBeInTheDocument()
  })

  it('renders the FAQ section', async () => {
    render(<App />)
    expect(await screen.findByText('Questions & answers')).toBeInTheDocument()
  })

  it('renders the CTA banner section', async () => {
    render(<App />)
    expect(await screen.findByText('Ready to build', { exact: false })).toBeInTheDocument()
  })
})
