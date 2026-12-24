import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../../api/schema'

export type HomeRow = components['schemas']['HomeRowResponse']
export type HomeRowItem = HomeRow['items'][number]

async function fetchHomeRows(language: string): Promise<HomeRow[]> {
  const response = await fetch('/api/v1/catalog/rows', { headers: { 'Accept-Language': language } })
  if (!response.ok) {
    throw new Error(`Home rows request failed with status ${response.status}`)
  }
  return response.json()
}

export function useHomeRows() {
  const { language } = useTranslation().i18n
  return useQuery({
    queryKey: ['catalog', 'rows', language],
    queryFn: () => fetchHomeRows(language),
    // Keep the old texts on screen until the new language arrives.
    placeholderData: keepPreviousData,
  })
}
