import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useHapticFeedback } from '@/hooks/use-haptic-feedback'

describe('useHapticFeedback', () => {
  let vibrateMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    vibrateMock = vi.fn()
    Object.defineProperty(navigator, 'vibrate', {
      writable: true,
      configurable: true,
      value: vibrateMock,
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns a trigger function', () => {
    const { result } = renderHook(() => useHapticFeedback())
    expect(typeof result.current.trigger).toBe('function')
  })

  it('calls navigator.vibrate with pattern 10 for "light"', () => {
    const { result } = renderHook(() => useHapticFeedback())
    act(() => {
      result.current.trigger('light')
    })
    expect(vibrateMock).toHaveBeenCalledWith(10)
  })

  it('calls navigator.vibrate with pattern 25 for "medium"', () => {
    const { result } = renderHook(() => useHapticFeedback())
    act(() => {
      result.current.trigger('medium')
    })
    expect(vibrateMock).toHaveBeenCalledWith(25)
  })

  it('calls navigator.vibrate with pattern 50 for "heavy"', () => {
    const { result } = renderHook(() => useHapticFeedback())
    act(() => {
      result.current.trigger('heavy')
    })
    expect(vibrateMock).toHaveBeenCalledWith(50)
  })

  it('calls navigator.vibrate with array pattern for "success"', () => {
    const { result } = renderHook(() => useHapticFeedback())
    act(() => {
      result.current.trigger('success')
    })
    expect(vibrateMock).toHaveBeenCalledWith([10, 50, 10])
  })

  it('calls navigator.vibrate with array pattern for "error"', () => {
    const { result } = renderHook(() => useHapticFeedback())
    act(() => {
      result.current.trigger('error')
    })
    expect(vibrateMock).toHaveBeenCalledWith([50, 30, 50])
  })

  it('defaults to "light" pattern when no argument is passed', () => {
    const { result } = renderHook(() => useHapticFeedback())
    act(() => {
      result.current.trigger()
    })
    expect(vibrateMock).toHaveBeenCalledWith(10)
  })

  it('does not throw when navigator.vibrate is not available', () => {
    // The hook guards with `'vibrate' in navigator`.
    // We delete the property (safe because beforeEach set it as configurable)
    // to make the guard evaluate false and verify no error is raised.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete (navigator as any).vibrate

    const { result } = renderHook(() => useHapticFeedback())
    expect(() => {
      act(() => {
        result.current.trigger('light')
      })
    }).not.toThrow()
  })
})
