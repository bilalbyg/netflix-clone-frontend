import { useQuery } from '@tanstack/react-query'
import type { components } from '../../api/schema'

type FeaturedContentResponse = components['schemas']['FeaturedContentResponse']

async function fetchFeaturedContent(): Promise<FeaturedContentResponse> {
  const response = await fetch('/api/v1/catalog/featured')
  if (!response.ok) {
    throw new Error(`Featured content request failed with status ${response.status}`)
  }
  return response.json()
}

export function useFeaturedContent() {
  return useQuery({ queryKey: ['catalog', 'featured'], queryFn: fetchFeaturedContent })
}
