import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../../test/server'
import { FeaturedBanner } from './FeaturedBanner'

function renderBanner() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <FeaturedBanner />
    </QueryClientProvider>,
  )
}

describe('FeaturedBanner', () => {
  it('should show the title, details and actions of the featured series', async () => {
    // Given the default catalog mock
    // When
    renderBanner()

    // Then
    expect(await screen.findByRole('heading', { level: 2, name: 'Caminandes' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Dizi',
      'Animasyon',
      '2013',
      '1 Sezon',
      '7+',
    ])
    expect(screen.getByRole('button', { name: 'Oynat' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Daha Fazla Bilgi' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Blender Foundation' })).toBeInTheDocument()
  })

  it('should tell the user when the featured content cannot be loaded', async () => {
    // Given
    server.use(http.get('*/api/v1/catalog/featured', () => new HttpResponse(null, { status: 500 })))

    // When
    renderBanner()

    // Then
    expect(await screen.findByRole('alert')).toHaveTextContent('Öne çıkan içerik yüklenemedi')
  })
})
