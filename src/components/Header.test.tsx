import { render, screen, within } from '@testing-library/react'
import { Header } from './Header'

describe('Header', () => {
  it('should show the logo as the level 1 heading of the page', () => {
    // Given / When
    render(<Header />)

    // Then
    const heading = screen.getByRole('heading', { level: 1, name: 'Netflix Clone' })
    expect(within(heading).getByRole('img', { name: 'Netflix Clone' })).toHaveAttribute(
      'src',
      '/brand/logo.svg',
    )
  })

  it('should show a sign in action', () => {
    // Given / When
    render(<Header />)

    // Then
    expect(screen.getByRole('button', { name: 'Giriş Yap' })).toBeInTheDocument()
  })

  it('should place the logo on one side and the actions on the other side', () => {
    // Given / When
    render(<Header />)

    // Then: the header container spreads its two children to both edges
    const header = screen.getByRole('banner')
    expect(header.firstElementChild).toHaveClass('justify-between')
    expect(header.firstElementChild?.children).toHaveLength(2)
  })
})
