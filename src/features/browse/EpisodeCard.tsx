import { useTranslation } from 'react-i18next'
import { CardArtwork } from './CardArtwork'
import { CARD_WIDTH } from './cardSize'
import type { HomeRowItem } from './useHomeRows'

export function EpisodeCard({ item, index }: { item: HomeRowItem; index: number }) {
  const { t } = useTranslation()
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    return hours > 0
      ? t('browse.EpisodeCard.hoursMinutes', { hours, minutes: minutes % 60 })
      : t('browse.EpisodeCard.minutes', { minutes })
  }
  return (
    <li className={CARD_WIDTH}>
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <CardArtwork item={item} index={index} />
        {item.durationMinutes && (
          <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 text-xs font-bold">
            {formatDuration(item.durationMinutes)}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm font-bold">{item.episodeTitle}</p>
      <p className="text-xs text-neutral-400">
        {item.genre} • {item.maturityRating}
      </p>
    </li>
  )
}
