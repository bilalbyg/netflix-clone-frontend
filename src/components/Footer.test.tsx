import { render, screen, within } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('should offer the social accounts and the help links', () => {
    // Given / When
    render(<Footer />)

    // Then
    const footer = screen.getByRole('contentinfo')
    for (const name of ['Facebook', 'Instagram', 'X', 'YouTube', 'Yardım Merkezi', 'Gizlilik', 'Bize Ulaşın']) {
      expect(within(footer).getByRole('link', { name })).toBeInTheDocument()
    }
  })
})
