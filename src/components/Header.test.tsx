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
  // Observed on the design reference while narrowing the window step by step:
  // [screen width, links that stay inline]. Whatever does not fit moves into "Daha Fazla",
  // and when not even one link fits everything collapses into the "Göz at" menu.
  const STEPS: Array<[number, number]> = [
    [1401, 7],
    [1359, 6],
    [1321, 5],
    [1126, 4],
    [985, 3],
    [915, 3],
    [870, 2],
    [798, 1],
    [712, 0],
  ]

  // Links and menu buttons that are visible in the navigation bar itself, in order
  const inlineLabels = () =>
    Array.from(
      screen.getByRole('navigation', { name: 'Ana gezinme' }).querySelectorAll('a, button'),
    ).map((element) => element.textContent?.trim())

  const expectedFor = (inline: number) => {
    if (inline === NAV_LINKS.length) return NAV_LINKS
    if (inline === 0) return ['Göz at']
    return [...NAV_LINKS.slice(0, inline), 'Daha Fazla']
  }

  it.each(STEPS)('should show the right entries at %i px wide (%i links inline)', (width, inline) => {
    // Given / When
    installViewport(width)
    renderHeader()

    // Then
    expect(inlineLabels()).toEqual(expectedFor(inline))
  })

  it.each(STEPS.filter(([, inline]) => inline < NAV_LINKS.length))(
    'should list exactly the links that did not fit in the menu at %i px wide',
    async (width, inline) => {
      // Given
      const user = userEvent.setup()
      installViewport(width)
      renderHeader()
      const trigger = screen.getByRole('button', { name: inline === 0 ? 'Göz at' : 'Daha Fazla' })
      expect(trigger).toHaveAttribute('aria-expanded', 'false')

      // When
      await user.click(trigger)

      // Then
      expect(trigger).toHaveAttribute('aria-expanded', 'true')
      const panel = document.getElementById(trigger.getAttribute('aria-controls') as string)
      const inMenu = within(panel as HTMLElement)
        .getAllByRole('link')
        .map((link) => link.textContent)
      expect(inMenu).toEqual(NAV_LINKS.slice(inline))
    },
  )

  it('should highlight the current page inside the browse menu', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(712)
    renderHeader()

    // When
    await user.click(screen.getByRole('button', { name: 'Göz at' }))

    // Then
    expect(screen.getByRole('link', { name: 'Ana Sayfa' })).toHaveAttribute('aria-current', 'page')
  })

  it('should show the browse menu as a grey pill and the more menu as plain text', () => {
    // Given / When
    installViewport(712)
    const { unmount } = renderHeader()

    // Then
    expect(screen.getByRole('button', { name: 'Göz at' })).toHaveClass('bg-neutral-700')
    unmount()

    // Given / When
    installViewport(1126)
    renderHeader()

    // Then
    expect(screen.getByRole('button', { name: 'Daha Fazla' })).not.toHaveClass('bg-neutral-700')
  })

  it('should close the browse menu on escape', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(712)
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
    installViewport(712)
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
    installViewport(1401)
    renderHeader()
    expect(inlineLabels()).toEqual(expectedFor(7))

    // When / Then: narrowing walks through every step and widening walks back
    for (const [width, inline] of STEPS.slice(1)) {
      setViewportWidth(width)
      expect(inlineLabels()).toEqual(expectedFor(inline))
    }
    for (const [width, inline] of [...STEPS].reverse()) {
      setViewportWidth(width)
      expect(inlineLabels()).toEqual(expectedFor(inline))
    }
  })

  it('should never wrap a label onto two lines', () => {
    // Given / When
    installViewport(1401)
    renderHeader()

    // Then
    for (const label of NAV_LINKS) {
      expect(screen.getByRole('link', { name: label })).toHaveClass('whitespace-nowrap')
    }
  })

  it('should keep every size fixed instead of scaling with the screen width', async () => {
    // Given
    const user = userEvent.setup()
    installViewport(712)
    renderHeader()

    // When: the search field is opened too, because it has its own classes
    await user.click(screen.getByRole('button', { name: 'Ara' }))

    // Then: no class of the header, search box or profile menu depends on a breakpoint
    const responsive = Array.from(document.querySelectorAll('header, header *'))
      .map((element) => element.getAttribute('class') ?? '')
      .filter((classes) => /(^|\s)(max-)?(sm|md|lg|xl|2xl):/.test(classes))
    expect(responsive).toEqual([])
  })
})
