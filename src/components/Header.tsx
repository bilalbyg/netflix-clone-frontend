// The logo lives in public/brand/logo.svg. Replace that file to change the brand.
export const LOGO_SRC = '/brand/logo.svg'

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8 md:px-14 md:py-6">
        <h1 className="flex items-center">
          <img
            src={LOGO_SRC}
            alt="Netflix Clone"
            width={370}
            height={100}
            className="h-5 w-auto sm:h-7 md:h-9 lg:h-11"
          />
        </h1>

        <button
          type="button"
          className="rounded bg-red-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700 sm:px-4 sm:text-base"
        >
          Giriş Yap
        </button>
      </div>
    </header>
  )
}
