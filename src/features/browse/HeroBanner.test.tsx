import { render, screen } from '@testing-library/react'
import { HeroBanner } from './HeroBanner'

const featured = {
  title: 'Big Buck Bunny',
  description: 'A giant rabbit takes revenge on three bullying rodents.',
  attribution: '(c) copyright Blender Foundation | www.blender.org',
  attributionUrl: 'https://peach.blender.org/',
}

describe('HeroBanner', () => {
  it('should show the title and the description of the featured content', () => {
    // Given / When
    render(<HeroBanner content={featured} />)

    // Then
    expect(screen.getByRole('heading', { level: 2, name: 'Big Buck Bunny' })).toBeInTheDocument()
    expect(screen.getByText(featured.description)).toBeInTheDocument()
  })

  it('should offer play and more info actions', () => {
    // Given / When
    render(<HeroBanner content={featured} />)

    // Then
    expect(screen.getByRole('button', { name: 'Oynat' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Daha fazla bilgi' })).toBeInTheDocument()
  })

  it('should credit the creator with a link as the CC BY license requires', () => {
    // Given / When
    render(<HeroBanner content={featured} />)

    // Then
    const credit = screen.getByRole('link', { name: featured.attribution })
    expect(credit).toHaveAttribute('href', 'https://peach.blender.org/')
  })
})
