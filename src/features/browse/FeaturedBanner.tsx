import { useTranslation } from 'react-i18next'
import { useFeaturedContent } from './useFeaturedContent'

// TODO mobile: title, padding and buttons do not scale down, so the overlay is clipped on narrow screens
// and the credit overlaps the buttons. See docs/architecture.md.
const FRAME = 'mx-auto aspect-video w-full max-w-[1524px] rounded-2xl md:aspect-[1524/698]'

export function FeaturedBanner() {
  const { t } = useTranslation()
  const { data, isError } = useFeaturedContent()

  if (isError) {
    return (
      <p role="alert" className={`${FRAME} flex items-center justify-center bg-neutral-900 text-neutral-400`}>
        {t('browse.FeaturedBanner.loadError')}
      </p>
    )
  }
  if (!data) {
    return <div className={`${FRAME} bg-neutral-900`} />
  }

  const details = [
    data.type === 'SERIES' ? t('browse.FeaturedBanner.series') : t('browse.FeaturedBanner.movie'),
    data.genre,
    String(data.releaseYear),
    ...(data.seasonCount ? [t('browse.FeaturedBanner.seasons', { count: data.seasonCount })] : []),
    data.maturityRating,
  ]

  return (
    <section aria-label={t('browse.FeaturedBanner.label')} className={`${FRAME} relative overflow-hidden bg-neutral-900 shadow-2xl`}>
      {data.imageUrl && <img src={data.imageUrl} alt="" className="absolute inset-0 size-full object-cover" />}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      <div className="absolute bottom-0 left-0 p-8">
        <h2 lang="en" className="text-6xl font-black uppercase tracking-tight drop-shadow-lg">{data.title}</h2>
        <ul className="mt-4 flex flex-wrap text-sm font-semibold [&>li+li]:before:mx-2 [&>li+li]:before:content-['•']">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2 font-semibold text-black transition hover:bg-neutral-300"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
              <path d="M6 4l15 8-15 8z" />
            </svg>
            {t('browse.FeaturedBanner.play')}
          </button>
          <button
            type="button"
            className="rounded-full bg-neutral-500/50 px-5 py-2 font-semibold text-white backdrop-blur transition hover:bg-neutral-500/30"
          >
            {t('browse.FeaturedBanner.moreInfo')}
          </button>
        </div>
      </div>

      <a
        href={data.attributionUrl}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-8 right-8 rounded bg-black/50 px-2 py-1 text-xs text-neutral-200 underline"
      >
        {data.attribution}
      </a>
    </section>
  )
}
