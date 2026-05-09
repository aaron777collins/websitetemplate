import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@/test/test-utils'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders with default variant and size', () => {
    render(<Button>Click me</Button>)
    const btn = screen.getByRole('button', { name: 'Click me' })
    expect(btn).toBeInTheDocument()
    // default variant uses gradient classes
    expect(btn.className).toMatch(/from-\[hsl/)
    // default size uses h-10
    expect(btn.className).toMatch(/h-10/)
  })

  it('renders with secondary variant', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const btn = screen.getByRole('button', { name: 'Secondary' })
    expect(btn.className).toMatch(/bg-secondary/)
  })

  it('renders with outline variant', () => {
    render(<Button variant="outline">Outline</Button>)
    const btn = screen.getByRole('button', { name: 'Outline' })
    expect(btn.className).toMatch(/border/)
  })

  it('renders with ghost variant', () => {
    render(<Button variant="ghost">Ghost</Button>)
    const btn = screen.getByRole('button', { name: 'Ghost' })
    expect(btn.className).toMatch(/hover:bg-secondary/)
    // ghost has no background by default
    expect(btn.className).not.toMatch(/bg-gradient/)
  })

  it('renders with link variant', () => {
    render(<Button variant="link">Link</Button>)
    const btn = screen.getByRole('button', { name: 'Link' })
    expect(btn.className).toMatch(/underline-offset-4/)
  })

  it('renders with sm size', () => {
    render(<Button size="sm">Small</Button>)
    const btn = screen.getByRole('button', { name: 'Small' })
    expect(btn.className).toMatch(/h-8/)
  })

  it('renders with default size', () => {
    render(<Button size="default">Default</Button>)
    const btn = screen.getByRole('button', { name: 'Default' })
    expect(btn.className).toMatch(/h-10/)
  })

  it('renders with lg size', () => {
    render(<Button size="lg">Large</Button>)
    const btn = screen.getByRole('button', { name: 'Large' })
    expect(btn.className).toMatch(/h-12/)
  })

  it('renders as child element (anchor) when asChild is true', () => {
    render(
      <Button asChild>
        <a href="/test">Go somewhere</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Go somewhere' })
    expect(link).toBeInTheDocument()
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/test')
  })

  it('calls onClick handler when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Clickable</Button>)
    fireEvent.click(screen.getByRole('button', { name: 'Clickable' }))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('fires haptic feedback (navigator.vibrate) on click', () => {
    const vibrateMock = vi.fn()
    Object.defineProperty(navigator, 'vibrate', {
      writable: true,
      configurable: true,
      value: vibrateMock,
    })
    render(<Button>Vibrate</Button>)
    fireEvent.click(screen.getByRole('button', { name: 'Vibrate' }))
    expect(vibrateMock).toHaveBeenCalledWith(10) // 'light' pattern = 10ms
  })

  it('applies custom className via cn merge', () => {
    render(<Button className="my-custom-class">Styled</Button>)
    const btn = screen.getByRole('button', { name: 'Styled' })
    expect(btn.className).toMatch(/my-custom-class/)
  })

  it('forwards ref correctly', () => {
    const ref = { current: null } as React.RefObject<HTMLButtonElement>
    render(<Button ref={ref}>Ref Button</Button>)
    expect(ref.current).not.toBeNull()
    expect(ref.current?.tagName).toBe('BUTTON')
  })

  it('is disabled when disabled prop is set', () => {
    render(<Button disabled>Disabled</Button>)
    const btn = screen.getByRole('button', { name: 'Disabled' })
    expect(btn).toBeDisabled()
    expect(btn.className).toMatch(/disabled:opacity-50/)
  })

  describe('haptic feedback not available', () => {
    it('does not throw when navigator.vibrate is not available', () => {
      // First make the property configurable so we can delete it
      Object.defineProperty(navigator, 'vibrate', {
        writable: true,
        configurable: true,
        value: undefined,
      })
      // Now delete it — makes `'vibrate' in navigator` evaluate to false
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (navigator as any).vibrate

      expect(() => {
        render(<Button>No Haptic</Button>)
        fireEvent.click(screen.getByRole('button', { name: 'No Haptic' }))
      }).not.toThrow()
    })
  })
})
