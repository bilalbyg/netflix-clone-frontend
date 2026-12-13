import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchBox } from './SearchBox'

describe('SearchBox', () => {
  it('should show only the search button while it is closed', () => {
    // Given / When
    render(<SearchBox />)

    // Then
    expect(screen.getByRole('button', { name: 'Ara' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
  })

  it('should open the search field and focus it when the button is clicked', async () => {
    // Given
    const user = userEvent.setup()
    render(<SearchBox />)

    // When
    await user.click(screen.getByRole('button', { name: 'Ara' }))

    // Then
    const input = screen.getByRole('searchbox', { name: 'İçerik, kişi, tür' })
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('placeholder', 'İçerik, kişi, tür')
    expect(screen.getByRole('button', { name: 'Ara' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('should close on escape', async () => {
    // Given
    const user = userEvent.setup()
    render(<SearchBox />)
    await user.click(screen.getByRole('button', { name: 'Ara' }))

    // When
    await user.keyboard('{Escape}')

    // Then
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
  })

  it('should close when it loses focus while empty', async () => {
    // Given
    const user = userEvent.setup()
    render(
      <>
        <SearchBox />
        <button type="button">Başka</button>
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Ara' }))

    // When
    await user.click(screen.getByRole('button', { name: 'Başka' }))

    // Then
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
  })

  it('should stay open when it loses focus with text typed', async () => {
    // Given
    const user = userEvent.setup()
    render(
      <>
        <SearchBox />
        <button type="button">Başka</button>
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Ara' }))
    await user.keyboard('matrix')

    // When
    await user.click(screen.getByRole('button', { name: 'Başka' }))

    // Then
    expect(screen.getByRole('searchbox')).toHaveValue('matrix')
  })

  it('should clear the text and close on escape so the next search starts empty', async () => {
    // Given
    const user = userEvent.setup()
    render(<SearchBox />)
    await user.click(screen.getByRole('button', { name: 'Ara' }))
    await user.keyboard('matrix{Escape}')

    // When
    await user.click(screen.getByRole('button', { name: 'Ara' }))

    // Then
    expect(screen.getByRole('searchbox')).toHaveValue('')
  })

  it('should float above its neighbours and keep its slot size so they are not pushed', async () => {
    // Given
    const user = userEvent.setup()
    render(<SearchBox />)
    const form = screen.getByRole('search')
    const slot = form.parentElement as HTMLElement
    const slotClassesWhenClosed = slot.className

    // When
    await user.click(screen.getByRole('button', { name: 'Ara' }))

    // Then: the slot reserves the space of the icon only, the field is layered on top of it
    expect(slot.className).toBe(slotClassesWhenClosed)
    expect(slot).toHaveClass('sm:relative', 'size-8')
    expect(form).toHaveClass('sm:absolute', 'sm:right-0', 'z-50')
    expect(form).toHaveClass('bg-black')
  })
})
