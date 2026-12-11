import type { RequestHandler } from 'msw'

// Default API mocks shared by all tests. Feature tests add their own with server.use(...).
export const handlers: RequestHandler[] = []
