import { useEffect, useState } from 'react'

// How many navigation links fit inline at each screen width, widest first.
// Narrower than the last query nothing fits, so everything moves into one browse menu.
// Labels keep their size and never wrap: the surplus moves into a menu instead.
const TIERS = [
  { query: '(min-width: 1500px)', count: Number.POSITIVE_INFINITY },
  { query: '(min-width: 1300px)', count: 5 },
  { query: '(min-width: 1100px)', count: 3 },
]

function countFor(total: number) {
  // Without matchMedia (tests, very old browsers) show everything inline
  if (typeof window === 'undefined' || !window.matchMedia) return total
  const tier = TIERS.find(({ query }) => window.matchMedia(query).matches)
  return Math.min(tier ? tier.count : 0, total)
}

export function useVisibleLinkCount(total: number) {
  const [count, setCount] = useState(() => countFor(total))

  useEffect(() => {
    if (!window.matchMedia) return
    const update = () => setCount(countFor(total))
    const lists = TIERS.map(({ query }) => window.matchMedia(query))
    lists.forEach((list) => list.addEventListener('change', update))
    update()
    return () => lists.forEach((list) => list.removeEventListener('change', update))
  }, [total])

  return count
}
