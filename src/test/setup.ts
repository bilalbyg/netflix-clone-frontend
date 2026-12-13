import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from './server'
import { uninstallViewport } from './viewport'

// Every request must hit an MSW handler; a request without one fails the test.
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => {
  server.resetHandlers()
  uninstallViewport()
  cleanup()
})
afterAll(() => server.close())
