import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { i18n } from '../../i18n/i18n'
import { server } from '../../test/server'
import { ContentRows } from './ContentRows'
import { FeaturedBanner } from './FeaturedBanner'

// Answers like the backend: the texts follow the Accept-Language header.
const language = (request: Request) => request.headers.get('Accept-Language')

describe('catalog content language', () => {
  it('should ask for the chosen language and load the content again when it changes', async () => {
    // Given
    server.use(
      http.get('*/api/v1/catalog/featured', ({ request }) =>
        HttpResponse.json({
          id: '1', type: 'MOVIE', title: 'Sintel', description: '-', genre: `genre-${language(request)}`,
          releaseYear: 2010, maturityRating: '13+', attribution: 'Blender', attributionUrl: '#',
        }),
      ),
      http.get('*/api/v1/catalog/rows', ({ request }) =>
        HttpResponse.json([{ id: 'r', title: `row-${language(request)}`, layout: 'STANDARD', items: [] }]),
      ),
    )
    render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <FeaturedBanner />
        <ContentRows />
      </QueryClientProvider>,
    )
    expect(await screen.findByText('genre-tr')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'row-tr' })).toBeInTheDocument()

    // When
    await act(() => i18n.changeLanguage('fr'))

    // Then
    expect(await screen.findByText('genre-fr')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'row-fr' })).toBeInTheDocument()
  })
})
