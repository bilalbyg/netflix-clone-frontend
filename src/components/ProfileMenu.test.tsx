import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { ProfileMenu } from './ProfileMenu'

const ITEMS = [
  'Profil 1',
  'Çocuk',
  'Profil Yönetimi',
  'Profili Aktar',
  'Hesap',
  'Yardım Merkezi',
  'Netflix oturumunu kapat',
]

function CurrentPath() {
  return <output data-testid="path">{useLocation().pathname}</output>
}

function renderMenu() {
  return render(
    <MemoryRouter>
      <ProfileMenu />
      <button type="button">Dışarısı</button>
      <CurrentPath />
    </MemoryRouter>,
  )
}

describe('ProfileMenu', () => {
  it('should be closed at first', () => {
    // Given / When
    renderMenu()

    // Then
    const toggle = screen.getByRole('button', { name: 'Hesap menüsü' })
    expect(toggle).toHaveAttribute('aria-haspopup', 'menu')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should list profiles, links and sign out in order when opened', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()

    // When
    await user.click(screen.getByRole('button', { name: 'Hesap menüsü' }))

    // Then
    const menu = screen.getByRole('menu')
    const labels = within(menu).getAllByRole('menuitem').map((item) => item.textContent)
    expect(labels).toEqual(ITEMS)
    expect(screen.getByRole('button', { name: 'Hesap menüsü' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('should close when the toggle is clicked again', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()
    const toggle = screen.getByRole('button', { name: 'Hesap menüsü' })
    await user.click(toggle)

    // When
    await user.click(toggle)

    // Then
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should close on escape and return focus to the toggle', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()
    await user.click(screen.getByRole('button', { name: 'Hesap menüsü' }))

    // When
    await user.keyboard('{Escape}')

    // Then
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hesap menüsü' })).toHaveFocus()
  })

  it('should close when something outside is clicked', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()
    await user.click(screen.getByRole('button', { name: 'Hesap menüsü' }))

    // When
    await user.click(screen.getByRole('button', { name: 'Dışarısı' }))

    // Then
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should navigate and close when an item is chosen', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()
    await user.click(screen.getByRole('button', { name: 'Hesap menüsü' }))

    // When
    await user.click(screen.getByRole('menuitem', { name: 'Hesap' }))

    // Then
    expect(screen.getByTestId('path')).toHaveTextContent('/account')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should move focus between items with the arrow keys', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()
    await user.click(screen.getByRole('button', { name: 'Hesap menüsü' }))
    const first = screen.getByRole('menuitem', { name: 'Profil 1' })
    expect(first).toHaveFocus()

    // When
    await user.keyboard('{ArrowDown}')

    // Then
    expect(screen.getByRole('menuitem', { name: 'Çocuk' })).toHaveFocus()

    // When
    await user.keyboard('{ArrowUp}{ArrowUp}')

    // Then: wraps around to the last item
    expect(screen.getByRole('menuitem', { name: 'Netflix oturumunu kapat' })).toHaveFocus()
  })

  it('should show the avatar image on the toggle', () => {
    // Given / When
    renderMenu()

    // Then
    const avatar = screen.getByRole('button', { name: 'Hesap menüsü' }).querySelector('img')
    expect(avatar).toHaveAttribute('src', '/brand/avatar.png')
  })

  it('should show the kids icon image on the kids item', async () => {
    // Given
    const user = userEvent.setup()
    renderMenu()

    // When
    await user.click(screen.getByRole('button', { name: 'Hesap menüsü' }))

    // Then
    const icon = screen.getByRole('menuitem', { name: 'Çocuk' }).querySelector('img')
    expect(icon).toHaveAttribute('src', '/brand/kids.png')
  })
})
