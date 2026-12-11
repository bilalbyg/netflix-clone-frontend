import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('should render the application name in the header', () => {
    // Given / When
    render(<App />)

    // Then
    expect(screen.getByRole('banner')).toHaveTextContent('NETFLIX CLONE')
  })

  it('should render the featured content banner on the home page', () => {
    // Given / When
    render(<App />)

    // Then
    expect(screen.getByRole('heading', { level: 2, name: 'Big Buck Bunny' })).toBeInTheDocument()
  })

  it('should have exactly one level 1 heading so screen readers can find the page title', () => {
    // Given / When
    render(<App />)

    // Then
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
