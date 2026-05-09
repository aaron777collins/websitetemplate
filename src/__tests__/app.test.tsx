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
    // Hero badge is a reliable hero identifier
    expect(screen.getByText('Introducing Apex 2.0')).toBeInTheDocument()
  })

  it('renders the features section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(screen.getByText('Everything you need')).toBeInTheDocument()
  })

  it('renders the stats section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(screen.getByText('By the numbers')).toBeInTheDocument()
  })

  it('renders the testimonials section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(screen.getByText('Customer stories')).toBeInTheDocument()
  })

  it('renders the pricing section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(screen.getByText('Simple, transparent pricing')).toBeInTheDocument()
  })

  it('renders the FAQ section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(screen.getByText('Questions & answers')).toBeInTheDocument()
  })

  it('renders the CTA banner section', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>,
    )
    expect(screen.getByText('Ready to build', { exact: false })).toBeInTheDocument()
  })
})
