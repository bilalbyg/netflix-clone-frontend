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

// Default API mocks shared by all tests. Feature tests add their own with server.use(...).
export const handlers: RequestHandler[] = [
  http.get('*/api/v1/catalog/featured', () => HttpResponse.json(featured)),
]
