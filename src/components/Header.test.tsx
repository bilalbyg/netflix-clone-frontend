import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from './Header'

const NAV_LINKS = [
  'Ana Sayfa',
  'Diziler',
  'Filmler',
  'Oyunlar',
  'Yeni ve Popüler',
  "Benim Netflix'im",
  'Dile Göre Göz Atın',
]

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

  it('should list the main navigation links in order', () => {
    // Given / When
    render(<Header />)

    // Then
    const nav = screen.getByRole('navigation', { name: 'Ana gezinme' })
    const labels = within(nav).getAllByRole('link').map((link) => link.textContent)
    expect(labels).toEqual(NAV_LINKS)
  })

  it('should mark the home link as the current page', () => {
    // Given / When
    render(<Header />)

    // Then
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Diziler' })).not.toHaveAttribute('aria-current')
  })

  it('should offer search, notifications, kids and account menu on the right', () => {
    // Given / When
    render(<Header />)

    // Then
    expect(screen.getByRole('button', { name: 'Ara' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Bildirimler' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Çocuk' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hesap menüsü' })).toHaveAttribute(
      'aria-haspopup',
      'menu',
    )
  })

  it('should open and close the browse menu used on small screens', async () => {
    // Given
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole('button', { name: 'Gözat' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    // When
    await user.click(toggle)

    // Then
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    // When
    await user.click(toggle)

    // Then
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('should spread the left group and the right group to the two edges', () => {
    // Given / When
    render(<Header />)

    // Then
    const container = screen.getByRole('banner').firstElementChild
    expect(container).toHaveClass('justify-between')
    expect(container?.children).toHaveLength(2)
  })
})
