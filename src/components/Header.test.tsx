import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { installViewport, setViewportWidth } from '../test/viewport'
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
    expect(movies).toHaveClass('bg-neutral-700')
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).not.toHaveClass('bg-neutral-700')
  })

  it('should show the kids icon image in the kids link', () => {
    // Given / When
    renderHeader()

    // Then
    const icon = screen.getByRole('link', { name: 'Çocuk' }).querySelector('img')
    expect(icon).toHaveAttribute('src', '/brand/kids.png')
  })
})

describe('Header responsive navigation', () => {
  const FIRST_THREE = ['Ana Sayfa', 'Diziler', 'Filmler']
  const NEXT_TWO = ['Oyunlar', 'Yeni ve Popüler']
  const LAST_TWO = ["Benim Netflix'im", 'Dile Göre Göz Atın']

  // Links and menu buttons that are visible in the navigation bar itself, in order
  const inlineLabels = () =>
    Array.from(
      screen.getByRole('navigation', { name: 'Ana gezinme' }).querySelectorAll('a, button'),
    ).map((element) => element.textContent?.trim())

  it('should show every link inline on a very wide screen', () => {
    // Given / When
    installViewport(1600)
    renderHeader()

    // Then
    expect(inlineLabels()).toEqual(NAV_LINKS)
    expect(screen.queryByRole('button', { name: 'Daha Fazla' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Göz at' })).not.toBeInTheDocument()
  })

  it('should move the last two links into a more menu on a wide screen', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(1400)
    renderHeader()
    expect(inlineLabels()).toEqual([...FIRST_THREE, ...NEXT_TWO, 'Daha Fazla'])
    const more = screen.getByRole('button', { name: 'Daha Fazla' })
    expect(more).toHaveAttribute('aria-expanded', 'false')

    // When
    await user.click(more)

    // Then
    expect(more).toHaveAttribute('aria-expanded', 'true')
    for (const label of LAST_TWO) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
  })

  it('should keep three links inline and four in the more menu on a medium screen', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(1200)
    renderHeader()
    expect(inlineLabels()).toEqual([...FIRST_THREE, 'Daha Fazla'])
    expect(screen.queryByRole('link', { name: 'Oyunlar' })).not.toBeInTheDocument()

    // When
    await user.click(screen.getByRole('button', { name: 'Daha Fazla' }))

    // Then
    for (const label of [...NEXT_TWO, ...LAST_TWO]) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
  })

  it('should collapse everything into a single browse menu on a narrow screen', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(800)
    renderHeader()
    expect(inlineLabels()).toEqual(['Göz at'])
    const browse = screen.getByRole('button', { name: 'Göz at' })
    expect(browse).toHaveAttribute('aria-expanded', 'false')

    // When
    await user.click(browse)

    // Then
    expect(browse).toHaveAttribute('aria-expanded', 'true')
    for (const label of NAV_LINKS) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).toHaveAttribute('aria-current', 'page')
  })

  it('should close the browse menu on escape', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(800)
    renderHeader()
    await user.click(screen.getByRole('button', { name: 'Göz at' }))

    // When
    await user.keyboard('{Escape}')

    // Then
    expect(screen.queryByRole('link', { name: 'Diziler' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Göz at' })).toHaveFocus()
  })

  it('should navigate and close the menu when a link inside it is chosen', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(800)
    renderHeader()
    await user.click(screen.getByRole('button', { name: 'Göz at' }))

    // When
    await user.click(screen.getByRole('link', { name: 'Filmler' }))

    // Then
    expect(screen.getByTestId('path')).toHaveTextContent('/movies')
    expect(screen.queryByRole('link', { name: 'Filmler' })).not.toBeInTheDocument()
  })

  it('should follow the screen width while the page is resized', () => {
    // Given
    installViewport(1600)
    renderHeader()
    expect(inlineLabels()).toEqual(NAV_LINKS)

    // When / Then
    setViewportWidth(1400)
    expect(inlineLabels()).toEqual([...FIRST_THREE, ...NEXT_TWO, 'Daha Fazla'])
    setViewportWidth(1200)
    expect(inlineLabels()).toEqual([...FIRST_THREE, 'Daha Fazla'])
    setViewportWidth(800)
    expect(inlineLabels()).toEqual(['Göz at'])
    setViewportWidth(1600)
    expect(inlineLabels()).toEqual(NAV_LINKS)
  })

  it('should never wrap a label onto two lines', () => {
    // Given / When
    installViewport(1600)
    renderHeader()

    // Then
    for (const label of NAV_LINKS) {
      expect(screen.getByRole('link', { name: label })).toHaveClass('whitespace-nowrap')
    }
  })
})
