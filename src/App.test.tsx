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
})
