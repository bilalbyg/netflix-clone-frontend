import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('should render the application title', () => {
    // Given / When
    render(<App />)

    // Then
    expect(screen.getByRole('heading', { name: 'Netflix Clone' })).toBeInTheDocument()
  })
})
