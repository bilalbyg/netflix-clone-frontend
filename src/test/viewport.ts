import { act } from '@testing-library/react'

// jsdom has no layout and no matchMedia. This fake answers min-width media queries from a
// width the test controls, and notifies listeners like a real browser when the width changes.
type Listener = () => void

let width = 1920
const listeners = new Set<Listener>()

export function installViewport(initialWidth: number) {
  width = initialWidth
  listeners.clear()
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => {
      const min = Number(/min-width:\s*(\d+)px/.exec(query)?.[1] ?? 0)
      return {
        media: query,
        get matches() {
          return width >= min
        },
        addEventListener: (_type: string, listener: Listener) => listeners.add(listener),
        removeEventListener: (_type: string, listener: Listener) => listeners.delete(listener),
      } as unknown as MediaQueryList
    },
  })
}

export function setViewportWidth(next: number) {
  width = next
  act(() => listeners.forEach((listener) => listener()))
}

export function uninstallViewport() {
  Reflect.deleteProperty(window, 'matchMedia')
  listeners.clear()
}
