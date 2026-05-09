import '@testing-library/jest-dom/vitest'

// ──────────────────────────────────────────────────────────────────────────────
// localStorage mock
// Vitest 4's jsdom environment does not fully implement the Storage API, so we
// provide a simple in-memory implementation that satisfies getItem / setItem /
// removeItem / clear and behaves correctly across tests.
// ──────────────────────────────────────────────────────────────────────────────
function createStorageMock() {
  let store: Record<string, string> = {}
  return {
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key]! : null
    },
    setItem(key: string, value: string) {
      store[key] = String(value)
    },
    removeItem(key: string) {
      delete store[key]
    },
    clear() {
      store = {}
    },
    get length() {
      return Object.keys(store).length
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null
    },
  }
}

Object.defineProperty(globalThis, 'localStorage', {
  writable: true,
  configurable: true,
  value: createStorageMock(),
})

Object.defineProperty(globalThis, 'sessionStorage', {
  writable: true,
  configurable: true,
  value: createStorageMock(),
})

// ──────────────────────────────────────────────────────────────────────────────
// IntersectionObserver mock — immediately reports every element as intersecting
// ──────────────────────────────────────────────────────────────────────────────
class MockIntersectionObserver {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  constructor(callback: IntersectionObserverCallback) {
    setTimeout(() => {
      callback(
        [{ isIntersecting: true, target: document.createElement('div') }] as unknown as IntersectionObserverEntry[],
        this as unknown as IntersectionObserver,
      )
    }, 0)
  }
}
Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
})

// ──────────────────────────────────────────────────────────────────────────────
// matchMedia mock — reports dark preference by default
// ──────────────────────────────────────────────────────────────────────────────
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: query === '(prefers-color-scheme: dark)',
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})
