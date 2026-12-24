import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { i18n } from '../i18n/i18n'
import { Footer } from './Footer'
import { Header } from './Header'

beforeEach(async () => {
  await i18n.changeLanguage('fr')
})

describe('translated components', () => {
  it('should show the header, search box and profile menu in French', async () => {
    // Given
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    // When
    await user.click(screen.getByRole('button', { name: 'Menu du compte' }))

    // Then
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Accueil' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Rechercher' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Jeunesse' })).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'Gérer les profils' })).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: "Centre d'aide" })).toBeInTheDocument()
  })

  it('should show the footer in French', () => {
    // Given / When
    render(<Footer />)

    // Then
    expect(screen.getByRole('link', { name: 'Nous contacter' })).toBeInTheDocument()
    expect(screen.getByText("Netflix Clone, projet d'apprentissage")).toBeInTheDocument()
  })
})
