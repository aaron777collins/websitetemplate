import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MotionConfig } from 'framer-motion'
import App from '@/App'

// App includes ThemeProvider internally so we just need MotionConfig for tests
function TestWrapper({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="always">{children}</MotionConfig>
}

describe('App', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(container).toBeTruthy()
  })

  it('renders the hero section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    // Hero is not lazy-loaded so getByText (synchronous) is correct here
    expect(screen.getByText('Introducing Apex 2.0')).toBeInTheDocument()
  })

  // The sections below are wrapped in <Suspense>, so their chunks load
  // asynchronously. findByText polls until the element appears.

  it('renders the features section', async () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(await screen.findByText('Everything you need')).toBeInTheDocument()
  })

  it('renders the stats section', async () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(await screen.findByText('By the numbers')).toBeInTheDocument()
  })

  it('renders the testimonials section', async () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(await screen.findByText('Customer stories')).toBeInTheDocument()
  })

  it('renders the pricing section', async () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(await screen.findByText('Simple, transparent pricing')).toBeInTheDocument()
  })

  it('renders the FAQ section', async () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(await screen.findByText('Questions & answers')).toBeInTheDocument()
  })

  it('renders the CTA banner section', async () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(await screen.findByText('Ready to build', { exact: false })).toBeInTheDocument()
  })
})
