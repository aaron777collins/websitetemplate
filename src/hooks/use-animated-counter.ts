import { useState, useEffect, useRef } from 'react'
import { useInView } from './use-in-view'

export function useAnimatedCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.3 })
  const hasAnimated = useRef(false)

  useEffect(() => {
    // Only animate once when the element enters view
    if (!isInView || hasAnimated.current) return
    hasAnimated.current = true

    const startTime = performance.now()
    let rafId: number

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(2, -10 * progress)
      setCount(eased * target)

      if (progress < 1) {
        rafId = requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, target, duration])

  return { ref, count }
}
