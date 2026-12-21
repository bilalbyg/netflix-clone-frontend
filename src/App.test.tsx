import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import App from './App'

function renderApp() {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('App', () => {
  it('should render the logo in the header', () => {
    // Given / When
    renderApp()

    // Then
    expect(within(screen.getByRole('banner')).getByRole('img', { name: 'Netflix Clone' })).toBeInTheDocument()
  })

  it('should have exactly one level 1 heading so screen readers can find the page title', () => {
    // Given / When
    renderApp()

    // Then
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
