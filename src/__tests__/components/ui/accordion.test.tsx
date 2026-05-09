import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@/test/test-utils'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'

function TestAccordion() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Question One</AccordionTrigger>
        <AccordionContent>Answer One</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Question Two</AccordionTrigger>
        <AccordionContent>Answer Two</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

describe('Accordion', () => {
  it('renders accordion trigger text', () => {
    render(<TestAccordion />)
    expect(screen.getByText('Question One')).toBeInTheDocument()
    expect(screen.getByText('Question Two')).toBeInTheDocument()
  })

  it('content is not visible before clicking trigger', () => {
    render(<TestAccordion />)
    // Content is in DOM but accordion uses data-state for visibility
    const trigger = screen.getByRole('button', { name: /Question One/i })
    expect(trigger).toHaveAttribute('data-state', 'closed')
  })

  it('expands an item on click', () => {
    render(<TestAccordion />)
    const trigger = screen.getByRole('button', { name: /Question One/i })
    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('data-state', 'open')
    expect(screen.getByText('Answer One')).toBeInTheDocument()
  })

  it('collapses when clicking an open item (collapsible)', () => {
    render(<TestAccordion />)
    const trigger = screen.getByRole('button', { name: /Question One/i })
    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('data-state', 'open')
    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('data-state', 'closed')
  })

  it('only one item is open at a time (type=single)', () => {
    render(<TestAccordion />)
    const trigger1 = screen.getByRole('button', { name: /Question One/i })
    const trigger2 = screen.getByRole('button', { name: /Question Two/i })

    fireEvent.click(trigger1)
    expect(trigger1).toHaveAttribute('data-state', 'open')
    expect(trigger2).toHaveAttribute('data-state', 'closed')

    fireEvent.click(trigger2)
    expect(trigger2).toHaveAttribute('data-state', 'open')
    expect(trigger1).toHaveAttribute('data-state', 'closed')
  })

  it('renders both trigger text and content', () => {
    render(<TestAccordion />)
    fireEvent.click(screen.getByRole('button', { name: /Question Two/i }))
    expect(screen.getByText('Question Two')).toBeInTheDocument()
    expect(screen.getByText('Answer Two')).toBeInTheDocument()
  })
})
