import { useCallback } from 'react'

type HapticPattern = 'light' | 'medium' | 'heavy' | 'success' | 'error'

const patterns: Record<HapticPattern, number | number[]> = {
  light: 10,
  medium: 25,
  heavy: 50,
  success: [10, 50, 10],
  error: [50, 30, 50],
}

export function useHapticFeedback() {
  const trigger = useCallback((pattern: HapticPattern = 'light') => {
    // Vibration API is best-effort — not all browsers support it
    if ('vibrate' in navigator) {
      navigator.vibrate(patterns[pattern])
    }
  }, [])

  return { trigger }
}
