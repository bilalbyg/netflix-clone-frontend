import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, beforeEach } from 'vitest'
import { i18n } from '../i18n/i18n'
import { server } from './server'
import { uninstallViewport } from './viewport'

// jsdom reports an English browser; tests assert Turkish texts unless they switch.
beforeEach(async () => {
  await i18n.changeLanguage('tr')
  localStorage.clear()
})

// Every request must hit an MSW handler; a request without one fails the test.
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => {
  server.resetHandlers()
  uninstallViewport()
  cleanup()
})
afterAll(() => server.close())
