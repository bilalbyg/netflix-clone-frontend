import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../../test/server'
import { ContentRows } from './ContentRows'

function renderRows() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <ContentRows />
    </QueryClientProvider>,
  )
}

// jsdom has no layout, so the sizes of the scrolling list are faked.
function fakeListWidths(visible: number, total: number) {
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(visible)
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(total)
}

async function findRow() {
  const row = await screen.findByRole('region', { name: 'Sıradaki Önerimiz' })
  return {
    list: within(row).getByRole('list'),
    previous: () => within(row).queryByRole('button', { name: /önceki/ }),
    next: () => within(row).queryByRole('button', { name: /sonraki/ }),
  }
}

describe('ContentRows', () => {
  afterEach(() => vi.restoreAllMocks())

  it('should offer only the next button at the start of a row', async () => {
    // Given
    fakeListWidths(500, 1500)

    // When
    renderRows()
    const row = await findRow()

    // Then
    expect(row.previous()).not.toBeInTheDocument()
    expect(row.next()).toBeInTheDocument()
  })

  it('should offer both buttons in the middle and only the previous button at the end', async () => {
    // Given
    fakeListWidths(500, 1500)
    renderRows()
    const row = await findRow()

    // When
    fireEvent.scroll(row.list, { target: { scrollLeft: 500 } })

    // Then
    expect(row.previous()).toBeInTheDocument()
    expect(row.next()).toBeInTheDocument()

    // When
    fireEvent.scroll(row.list, { target: { scrollLeft: 1000 } })

    // Then
    expect(row.previous()).toBeInTheDocument()
    expect(row.next()).not.toBeInTheDocument()
  })

  it('should offer no buttons when every card already fits', async () => {
    // Given
    fakeListWidths(500, 500)

    // When
    renderRows()
    const row = await findRow()

    // Then
    expect(row.previous()).not.toBeInTheDocument()
    expect(row.next()).not.toBeInTheDocument()
  })

  it('should show each row with its titles and badges', async () => {
    // Given the default catalog mock
    // When
    renderRows()

    // Then
    const row = await screen.findByRole('region', { name: 'Sıradaki Önerimiz' })
    const [first, second] = within(row).getAllByRole('listitem')
    expect(first).toHaveTextContent('Neon Dedektif')
    expect(within(first).getByRole('img', { name: 'Top 10' })).toBeInTheDocument()
    expect(within(first).getByText('Yeni Eklendi')).toBeInTheDocument()
    expect(second).toHaveTextContent('Yeni Sezon')
    expect(second).toHaveTextContent('Çok Yakında')
    expect(within(second).queryByRole('img', { name: 'Top 10' })).not.toBeInTheDocument()
  })

  it('should tell the user when the rows cannot be loaded', async () => {
    // Given
    server.use(http.get('*/api/v1/catalog/rows', () => new HttpResponse(null, { status: 500 })))

    // When
    renderRows()

    // Then
    expect(await screen.findByRole('alert')).toHaveTextContent('Listeler yüklenemedi')
  })

  it('should number the cards of a top 10 row and announce a last chance title', async () => {
    // Given the default catalog mock
    // When
    renderRows()

    // Then
    const row = await screen.findByRole('region', { name: 'Bugünün Top 10 Dizi Listesi' })
    const [first, second] = within(row).getAllByRole('listitem')
    expect(within(first).getByText('1')).toBeInTheDocument()
    expect(first).toHaveTextContent('Kasaba')
    expect(within(second).getByText('2')).toBeInTheDocument()
    expect(within(second).getByText('İzlemek İçin Son Şans')).toBeInTheDocument()
    // The number already says it is in the top 10.
    expect(within(row).queryByRole('img', { name: 'Top 10' })).not.toBeInTheDocument()
  })

  it('should show how far a title was watched in the continue watching row', async () => {
    // Given the default catalog mock
    // When
    renderRows()

    // Then
    const row = await screen.findByRole('region', { name: 'İzlemeye Devam Et' })
    expect(within(row).getByRole('progressbar', { name: 'Bahçeli Ev' })).toHaveAttribute('aria-valuenow', '40')
  })

  it('should describe the episode under an episode card', async () => {
    // Given the default catalog mock
    // When
    renderRows()

    // Then
    const row = await screen.findByRole('region', { name: 'İlk Bölümden Saranlar' })
    const [first, second] = within(row).getAllByRole('listitem')
    expect(first).toHaveTextContent('1 sa. 7 dk.')
    expect(first).toHaveTextContent('Pilot Bölüm')
    expect(first).toHaveTextContent('Gizem • 16+')
    expect(second).toHaveTextContent('22 dk.')
    expect(within(second).getByText('Yeni Bölüm')).toBeInTheDocument()
    expect(within(second).getByText('Şimdi İzle')).toBeInTheDocument()
  })
})
