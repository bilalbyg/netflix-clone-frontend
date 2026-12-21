import { useQuery } from '@tanstack/react-query'
import type { components } from '../../api/schema'

export type HomeRow = components['schemas']['HomeRowResponse']
export type HomeRowItem = HomeRow['items'][number]

async function fetchHomeRows(): Promise<HomeRow[]> {
  const response = await fetch('/api/v1/catalog/rows')
  if (!response.ok) {
    throw new Error(`Home rows request failed with status ${response.status}`)
  }
  return response.json()
}

export function useHomeRows() {
  return useQuery({ queryKey: ['catalog', 'rows'], queryFn: fetchHomeRows })
}
