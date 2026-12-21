import { http, HttpResponse, type RequestHandler } from 'msw'
import type { components } from '../api/schema'

const featured: components['schemas']['FeaturedContentResponse'] = {
  id: '1',
  type: 'SERIES',
  title: 'Caminandes',
  description: 'Bir lamanın hikâyesi.',
  genre: 'Animasyon',
  releaseYear: 2013,
  maturityRating: '7+',
  seasonCount: 1,
  imageUrl: '/catalog/caminandes.png',
  attribution: 'Blender Foundation',
  attributionUrl: 'https://www.caminandes.com',
}

const rows: components['schemas']['HomeRowResponse'][] = [
  {
    id: 'row-1',
    title: 'Sıradaki Önerimiz',
    layout: 'STANDARD',
    items: [
      { id: 'a', genre: 'Komedi', maturityRating: '13+', type: 'MOVIE', title: 'Neon Dedektif', top10: true, badge: 'NEW' },
      { id: 'b', genre: 'Komedi', maturityRating: '13+', type: 'SERIES', title: 'Ece Lizbon’da', top10: false, badge: 'NEW_SEASON_SOON' },
    ],
  },
  {
    id: 'row-2',
    title: 'Bugünün Top 10 Dizi Listesi',
    layout: 'TOP_TEN',
    items: [
      { id: 'c', genre: 'Komedi', maturityRating: '13+', type: 'SERIES', title: 'Kasaba', top10: true },
      { id: 'd', genre: 'Komedi', maturityRating: '13+', type: 'SERIES', title: 'Siyah Kıyı', top10: false, badge: 'LAST_CHANCE' },
    ],
  },
  {
    id: 'row-3',
    title: 'İzlemeye Devam Et',
    layout: 'CONTINUE_WATCHING',
    items: [{ id: 'e', genre: 'Drama', maturityRating: '13+', type: 'SERIES', title: 'Bahçeli Ev', top10: false, progressPercent: 40 }],
  },
  {
    id: 'row-4',
    title: 'İlk Bölümden Saranlar',
    layout: 'EPISODE',
    items: [
      { id: 'f', genre: 'Gizem', maturityRating: '16+', type: 'SERIES', title: 'Kilitli Köşk', top10: false, episodeTitle: 'Pilot Bölüm', durationMinutes: 67 },
      { id: 'g', genre: 'Komedi', maturityRating: '7+', type: 'SERIES', title: 'Kahve Molası', top10: false, badge: 'NEW_EPISODE', episodeTitle: 'İlk Gün', durationMinutes: 22 },
    ],
  },
]

// Default API mocks shared by all tests. Feature tests add their own with server.use(...).
export const handlers: RequestHandler[] = [
  http.get('*/api/v1/catalog/featured', () => HttpResponse.json(featured)),
  http.get('*/api/v1/catalog/rows', () => HttpResponse.json(rows)),
]
