import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../../api/schema'

type FeaturedContentResponse = components['schemas']['FeaturedContentResponse']

async function fetchFeaturedContent(language: string): Promise<FeaturedContentResponse> {
  const response = await fetch('/api/v1/catalog/featured', { headers: { 'Accept-Language': language } })
  if (!response.ok) {
    throw new Error(`Featured content request failed with status ${response.status}`)
  }
  return response.json()
}

export function useFeaturedContent() {
  const { language } = useTranslation().i18n
  return useQuery({
    queryKey: ['catalog', 'featured', language],
    queryFn: () => fetchFeaturedContent(language),
    // Keep the old texts on screen until the new language arrives.
    placeholderData: keepPreviousData,
  })
}
