import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import App from './App'

describe('App', () => {
  it('should render the logo in the header', () => {
    // Given / When
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    // Then
    expect(within(screen.getByRole('banner')).getByRole('img', { name: 'Netflix Clone' })).toBeInTheDocument()
  })

  it('should have exactly one level 1 heading so screen readers can find the page title', () => {
    // Given / When
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    // Then
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
