import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import type { ReactNode } from 'react'
import { i18n } from '../../i18n/i18n'
import { server } from '../../test/server'
import { CardArtwork } from './CardArtwork'
import { ContentRows } from './ContentRows'
import { EpisodeCard } from './EpisodeCard'
import { FeaturedBanner } from './FeaturedBanner'
import type { HomeRowItem } from './useHomeRows'

const ITEM: HomeRowItem = { id: '1', type: 'SERIES', title: 'Kasaba', top10: false, genre: 'Gerilim', maturityRating: '18+' }

function renderWithClient(children: ReactNode) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={client}>{children}</QueryClientProvider>)
}

beforeEach(async () => {
  await i18n.changeLanguage('fr')
})

describe('translated browse components', () => {
  afterEach(() => vi.restoreAllMocks())

  it('should show the banner texts in French and count the seasons', async () => {
    // Given / When
    renderWithClient(<FeaturedBanner />)

    // Then
    expect(await screen.findByRole('region', { name: 'À la une' })).toBeInTheDocument()
    expect(screen.getByText('Série')).toBeInTheDocument()
    expect(screen.getByText('1 saison')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Lecture' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: "Plus d'infos" })).toBeInTheDocument()
  })

  it('should keep an apostrophe in a row title readable in the arrow label', async () => {
    // Given
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(500)
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(1500)
    server.use(
      http.get('*/api/v1/catalog/rows', () =>
        HttpResponse.json([{ id: 'r', title: "Netflix'te Yeni", layout: 'STANDARD', items: [ITEM] }]),
      ),
    )

    // When
    renderWithClient(<ContentRows />)

    // Then
    expect(await screen.findByRole('button', { name: "Netflix'te Yeni : suivant" })).toBeInTheDocument()
  })

  it('should translate the card badges', () => {
    // Given / When
    render(<CardArtwork item={{ ...ITEM, badge: 'NEW_EPISODE' }} index={0} />)

    // Then
    expect(screen.getByText('Nouvel épisode')).toBeInTheDocument()
    expect(screen.getByText('Regarder')).toBeInTheDocument()
  })

  it('should format the episode duration in the chosen language', () => {
    // Given / When
    render(<EpisodeCard item={{ ...ITEM, durationMinutes: 75 }} index={0} />)

    // Then
    expect(screen.getByText('1 h 15 min')).toBeInTheDocument()
  })
})
