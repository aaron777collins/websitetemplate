import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'

describe('Card', () => {
  it('Card renders with children', () => {
    render(<Card>Card body</Card>)
    expect(screen.getByText('Card body')).toBeInTheDocument()
  })

  it('CardHeader renders children', () => {
    render(
      <Card>
        <CardHeader>Header content</CardHeader>
      </Card>,
    )
    expect(screen.getByText('Header content')).toBeInTheDocument()
  })

  it('CardTitle renders children', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>My Card Title</CardTitle>
        </CardHeader>
      </Card>,
    )
    expect(screen.getByText('My Card Title')).toBeInTheDocument()
  })

  it('CardDescription renders children', () => {
    render(
      <Card>
        <CardHeader>
          <CardDescription>A description here</CardDescription>
        </CardHeader>
      </Card>,
    )
    expect(screen.getByText('A description here')).toBeInTheDocument()
  })

  it('CardContent renders children', () => {
    render(
      <Card>
        <CardContent>Content section</CardContent>
      </Card>,
    )
    expect(screen.getByText('Content section')).toBeInTheDocument()
  })

  it('CardFooter renders children', () => {
    render(
      <Card>
        <CardFooter>Footer section</CardFooter>
      </Card>,
    )
    expect(screen.getByText('Footer section')).toBeInTheDocument()
  })

  it('Card applies custom className', () => {
    const { container } = render(<Card className="custom-card">body</Card>)
    expect(container.firstChild).toHaveClass('custom-card')
  })

  it('CardHeader applies custom className', () => {
    const { container } = render(<CardHeader className="custom-header">h</CardHeader>)
    expect(container.firstChild).toHaveClass('custom-header')
  })

  it('CardTitle applies custom className', () => {
    render(<CardTitle className="custom-title">Title</CardTitle>)
    expect(screen.getByText('Title')).toHaveClass('custom-title')
  })

  it('CardDescription applies custom className', () => {
    render(<CardDescription className="custom-desc">Desc</CardDescription>)
    expect(screen.getByText('Desc')).toHaveClass('custom-desc')
  })

  it('CardContent applies custom className', () => {
    const { container } = render(<CardContent className="custom-content">c</CardContent>)
    expect(container.firstChild).toHaveClass('custom-content')
  })

  it('CardFooter applies custom className', () => {
    const { container } = render(<CardFooter className="custom-footer">f</CardFooter>)
    expect(container.firstChild).toHaveClass('custom-footer')
  })
})
