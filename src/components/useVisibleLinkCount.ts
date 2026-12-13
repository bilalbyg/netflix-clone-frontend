import { useEffect, useState } from 'react'

// How many navigation links stay inline from a given screen width upwards, widest first.
// Below the last step not even the first link fits, so everything moves into one browse menu.
// The steps come from the design reference, which hands links over to "Daha Fazla" one by
// one: 7 links from 1380 px, 6 from 1340, 5 from 1180, 4 from 1005, 3 from 905, 2 from 808,
// 1 from 725. Labels keep their size and never wrap; the surplus moves into a menu instead.
const STEPS = [
  { minWidth: 1380, count: 7 },
  { minWidth: 1340, count: 6 },
  { minWidth: 1180, count: 5 },
  { minWidth: 1005, count: 4 },
  { minWidth: 905, count: 3 },
  { minWidth: 808, count: 2 },
  { minWidth: 725, count: 1 },
].map((step) => ({ ...step, query: `(min-width: ${step.minWidth}px)` }))

function countFor(total: number) {
  // Without matchMedia (tests, very old browsers) show everything inline
  if (typeof window === 'undefined' || !window.matchMedia) return total
  const step = STEPS.find(({ query }) => window.matchMedia(query).matches)
  return Math.min(step ? step.count : 0, total)
}

export function useVisibleLinkCount(total: number) {
  const [count, setCount] = useState(() => countFor(total))

  useEffect(() => {
    if (!window.matchMedia) return
    const update = () => setCount(countFor(total))
    const lists = STEPS.map(({ query }) => window.matchMedia(query))
    lists.forEach((list) => list.addEventListener('change', update))
    update()
    return () => lists.forEach((list) => list.removeEventListener('change', update))
  }, [total])

  return count
}
