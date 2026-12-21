import { CardArtwork } from './CardArtwork'
import { CARD_WIDTH } from './cardSize'
import type { HomeRowItem } from './useHomeRows'

export function ContinueWatchingCard({ item, index }: { item: HomeRowItem; index: number }) {
  const percent = item.progressPercent ?? 0

  return (
    <li className={CARD_WIDTH}>
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <CardArtwork item={item} index={index} />
      </div>
      <div
        role="progressbar"
        aria-label={item.title}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mx-auto mt-2 h-0.5 w-3/5 bg-neutral-600"
      >
        <div className="h-full bg-red-600" style={{ width: `${percent}%` }} />
      </div>
    </li>
  )
}
