import { ArrowUp } from 'lucide-react'
import { useScrollPosition } from '@/hooks/use-scroll-position'

export function ScrollToTop() {
  const scrollY = useScrollPosition()
  const visible = scrollY > 400

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-110 active:scale-90 animate-[fadeIn_0.2s_ease-out] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
