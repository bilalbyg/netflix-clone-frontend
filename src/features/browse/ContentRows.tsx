import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ContentCard } from './ContentCard'
import { ContinueWatchingCard } from './ContinueWatchingCard'
import { EpisodeCard } from './EpisodeCard'
import { TopTenCard } from './TopTenCard'
import { useHomeRows, type HomeRow } from './useHomeRows'

const CARDS = {
  STANDARD: ContentCard,
  TOP_TEN: TopTenCard,
  CONTINUE_WATCHING: ContinueWatchingCard,
  EPISODE: EpisodeCard,
}

// TODO mobile: the arrows only appear on hover, so they are invisible on touch screens.
function ContentRow({ row }: { row: HomeRow }) {
  const { t } = useTranslation()
  const headingId = useId()
  const Card = CARDS[row.layout]
  const list = useRef<HTMLUListElement>(null)
  const [canScroll, setCanScroll] = useState({ back: false, forward: false })

  const updateCanScroll = useCallback(() => {
    if (!list.current) return
    const { scrollLeft, clientWidth, scrollWidth } = list.current
    // One pixel of slack: zoomed browsers report fractional scroll positions.
    setCanScroll({ back: scrollLeft > 1, forward: scrollLeft + clientWidth < scrollWidth - 1 })
  }, [])

  useEffect(() => {
    updateCanScroll()
    window.addEventListener('resize', updateCanScroll)
    return () => window.removeEventListener('resize', updateCanScroll)
  }, [row.items, updateCanScroll])

  const scrollByPage = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth, behavior: 'smooth' })

  return (
    <section aria-labelledby={headingId} className="group relative mt-10">
      <h2 id={headingId} className="mb-4 text-2xl font-bold">
        {row.title}
      </h2>
      <div className="relative">
        <ul ref={list} onScroll={updateCanScroll} className="flex snap-x gap-3 overflow-x-auto [scrollbar-width:none]">
          {row.items.map((item, index) => (
            <Card key={item.id} item={item} index={index} />
          ))}
        </ul>
        {([-1, 1] as const)
          .filter((direction) => (direction === 1 ? canScroll.forward : canScroll.back))
          .map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={t(direction === 1 ? 'browse.ContentRows.next' : 'browse.ContentRows.previous', { title: row.title })}
            onClick={() => scrollByPage(direction)}
            className={`absolute inset-y-0 my-auto h-16 w-9 rounded bg-black/70 text-3xl opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100 ${
              direction === 1 ? 'right-0' : 'left-0'
            }`}
          >
            {direction === 1 ? '›' : '‹'}
          </button>
        ))}
      </div>
    </section>
  )
}

export function ContentRows() {
  const { t } = useTranslation()
  const { data, isError } = useHomeRows()

  if (isError) {
    return (
      <p role="alert" className="mt-10 text-neutral-400">
        {t('browse.ContentRows.loadError')}
      </p>
    )
  }
  return data?.map((row) => <ContentRow key={row.id} row={row} />)
}
