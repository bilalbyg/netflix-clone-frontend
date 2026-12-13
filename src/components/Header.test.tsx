import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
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

function CurrentPath() {
  return <output data-testid="path">{useLocation().pathname}</output>
}

function renderHeader(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Header />
      <CurrentPath />
    </MemoryRouter>,
  )
}

describe('Header', () => {
  it('should show the logo as the level 1 heading of the page', () => {
    // Given / When
    renderHeader()

    // Then
    const heading = screen.getByRole('heading', { level: 1, name: 'Netflix Clone' })
    expect(within(heading).getByRole('img', { name: 'Netflix Clone' })).toHaveAttribute(
      'src',
      '/brand/logo.svg',
    )
  })

  it('should list the main navigation links in order', () => {
    // Given / When
    renderHeader()

    // Then
    const nav = screen.getByRole('navigation', { name: 'Ana gezinme' })
    const labels = within(nav).getAllByRole('link').map((link) => link.textContent)
    expect(labels).toEqual(NAV_LINKS)
  })

  it('should mark the home link as the current page', () => {
    // Given / When
    renderHeader()

    // Then
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Diziler' })).not.toHaveAttribute('aria-current')
  })

  it('should offer search, notifications, kids and account menu on the right', () => {
    // Given / When
    renderHeader()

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
    renderHeader()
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
    renderHeader()

    // Then
    const container = screen.getByRole('banner').firstElementChild
    expect(container).toHaveClass('justify-between')
    expect(container?.children).toHaveLength(2)
  })

  it('should mark the link that matches the current url', () => {
    // Given / When
    renderHeader('/series')

    // Then
    expect(screen.getByRole('link', { name: 'Diziler' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).not.toHaveAttribute('aria-current')
  })

  it('should change the url and move the highlight when a link is clicked', async () => {
    // Given
    const user = userEvent.setup()
    renderHeader('/')
    expect(screen.getByTestId('path')).toHaveTextContent('/')

    // When
    await user.click(screen.getByRole('link', { name: 'Filmler' }))

    // Then
    expect(screen.getByTestId('path')).toHaveTextContent('/movies')
    const movies = screen.getByRole('link', { name: 'Filmler' })
    expect(movies).toHaveAttribute('aria-current', 'page')
    expect(movies).toHaveClass('lg:bg-neutral-700')
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).not.toHaveClass('lg:bg-neutral-700')
  })

  it('should show the kids icon image in the kids link', () => {
    // Given / When
    renderHeader()

    // Then
    const icon = screen.getByRole('link', { name: 'Çocuk' }).querySelector('img')
    expect(icon).toHaveAttribute('src', '/brand/kids.png')
  })
})
