import { useTranslation } from 'react-i18next'
import type { HomeRowItem } from './useHomeRows'

// Shown behind titles that have no artwork yet.
const PLACEHOLDERS = [
  'from-rose-800 to-slate-900',
  'from-sky-700 to-indigo-950',
  'from-emerald-700 to-neutral-900',
  'from-amber-600 to-red-950',
  'from-violet-700 to-slate-950',
  'from-teal-600 to-blue-950',
]

type CardArtworkProps = { item: HomeRowItem; index: number; showTop10?: boolean }

/** Picture, title and badges of a card. It fills its parent, which must be positioned. */
export function CardArtwork({ item, index, showTop10 = true }: CardArtworkProps) {
  const { t } = useTranslation()

  return (
    <>
      {item.imageUrl ? (
        <img src={item.imageUrl} alt="" className="size-full object-cover" />
      ) : (
        <div aria-hidden="true" className={`size-full bg-gradient-to-br ${PLACEHOLDERS[index % PLACEHOLDERS.length]}`} />
      )}
      <p className="absolute inset-x-3 top-1/2 -translate-y-1/2 text-center text-xl font-extrabold drop-shadow-lg">
        {item.title}
      </p>
      {showTop10 && item.top10 && (
        <span
          role="img"
          aria-label="Top 10"
          className="absolute left-0 top-0 rounded-br bg-red-600 px-1 text-center text-[10px] font-black leading-tight"
        >
          TOP
          <br />
          10
        </span>
      )}
      {item.badge && (
        <p className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center whitespace-nowrap text-xs font-bold">
          {item.badge === 'NEW' ? (
            <span className="rounded-t bg-red-600 px-2 py-0.5">{t('browse.CardArtwork.new')}</span>
          ) : item.badge === 'LAST_CHANCE' ? (
            <span className="rounded-t bg-red-600 px-2 py-0.5">{t('browse.CardArtwork.lastChance')}</span>
          ) : item.badge === 'NEW_EPISODE' ? (
            <>
              <span className="rounded-tl bg-red-600 px-2 py-0.5">{t('browse.CardArtwork.newEpisode')}</span>
              <span className="rounded-tr bg-white px-2 py-0.5 text-black">{t('browse.CardArtwork.watchNow')}</span>
            </>
          ) : (
            <>
              <span className="rounded-tl bg-red-600 px-2 py-0.5">{t('browse.CardArtwork.newSeason')}</span>
              <span className="rounded-tr bg-white px-2 py-0.5 text-black">{t('browse.CardArtwork.comingSoon')}</span>
            </>
          )}
        </p>
      )}
    </>
  )
}
