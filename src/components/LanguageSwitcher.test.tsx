import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { i18n } from '../i18n/i18n'
import LanguageSwitcher from './LanguageSwitcher'

describe('LanguageSwitcher', () => {
  it('should switch the language and mark the chosen one', async () => {
    // Given
    const user = userEvent.setup()
    render(<LanguageSwitcher />)
    expect(screen.getByRole('button', { name: 'Türkçe' })).toHaveAttribute('aria-pressed', 'true')

    // When
    await user.click(screen.getByRole('button', { name: 'Français' }))

    // Then
    expect(i18n.language).toBe('fr')
    expect(screen.getByRole('button', { name: 'Français' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Türkçe' })).toHaveAttribute('aria-pressed', 'false')
  })
})
