export interface FeaturedContent {
  title: string
  description: string
  attribution: string
  attributionUrl: string
}

interface HeroBannerProps {
  content: FeaturedContent
}

export function HeroBanner({ content }: HeroBannerProps) {
  return (
    <section
      aria-label="Öne çıkan içerik"
      className="relative flex min-h-[70vh] items-end overflow-hidden bg-gradient-to-br from-red-950 via-neutral-900 to-neutral-950"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(229,9,20,0.25),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral-950 to-transparent"
      />

      <div className="relative z-10 max-w-2xl px-6 pb-20 md:px-14">
        <h2 className="text-5xl font-extrabold tracking-tight drop-shadow-lg md:text-7xl">
          {content.title}
        </h2>
        <p className="mt-4 text-lg text-neutral-200 drop-shadow md:text-xl">{content.description}</p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="rounded bg-white px-7 py-2.5 text-lg font-semibold text-black transition hover:bg-neutral-300"
          >
            Oynat
          </button>
          <button
            type="button"
            className="rounded bg-neutral-500/60 px-7 py-2.5 text-lg font-semibold text-white backdrop-blur transition hover:bg-neutral-500/40"
          >
            Daha fazla bilgi
          </button>
        </div>

        <p className="mt-8 text-xs text-neutral-400">
          <a href={content.attributionUrl} target="_blank" rel="noreferrer" className="underline">
            {content.attribution}
          </a>
        </p>
      </div>
    </section>
  )
}
