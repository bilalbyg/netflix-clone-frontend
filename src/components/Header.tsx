import { useState } from 'react'
import { Link, NavLink } from 'react-router'

// The logo lives in public/brand/logo.svg. Replace that file to change the brand.
export const LOGO_SRC = '/brand/logo.svg'

// The pages behind these routes do not exist yet. NavLink already highlights the active one from the url.
const NAV_LINKS = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Diziler', href: '/series' },
  { label: 'Filmler', href: '/movies' },
  { label: 'Oyunlar', href: '/games' },
  { label: 'Yeni ve Popüler', href: '/new' },
  { label: "Benim Netflix'im", href: '/my-list' },
  { label: 'Dile Göre Göz Atın', href: '/browse-by-language' },
]

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="size-6 sm:size-7">
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="M16 16l5.5 5.5" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className="size-6 sm:size-7">
      <path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" />
      <path d="M10 21a2 2 0 0 0 4 0" />
    </svg>
  )
}

function CaretIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 6" fill="currentColor" className={`w-2.5 ${className}`}>
      <path d="M0 0h10L5 6z" />
    </svg>
  )
}

function Avatar() {
  return (
    <span aria-hidden="true" className="grid size-8 place-items-center rounded bg-emerald-400 sm:size-10">
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" className="size-6">
        <path d="M8 9v2M16 9v2" />
        <path d="M7 15c1.5 2 3.2 3 5 3s3.5-1 5-3" />
      </svg>
    </span>
  )
}

export function Header() {
  const [browseOpen, setBrowseOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-black">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4 lg:px-[4%] lg:py-5">
        <div className="flex items-center gap-4 lg:gap-8">
          <h1 className="flex shrink-0 items-center">
            <Link to="/">
              <img
                src={LOGO_SRC}
                alt="Netflix Clone"
                width={370}
                height={100}
                className="h-4 w-auto sm:h-5 lg:h-6"
              />
            </Link>
          </h1>

          <button
            type="button"
            aria-expanded={browseOpen}
            aria-controls="main-navigation"
            onClick={() => setBrowseOpen((open) => !open)}
            className="flex items-center gap-2 text-sm font-medium text-white lg:hidden"
          >
            Gözat
            <CaretIcon className={browseOpen ? 'rotate-180' : ''} />
          </button>

          <nav
            id="main-navigation"
            aria-label="Ana gezinme"
            className={`${browseOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col bg-black/95 py-2 lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:bg-transparent lg:py-0`}
          >
            {NAV_LINKS.map(({ label, href }) => (
              <NavLink
                key={href}
                to={href}
                end={href === '/'}
                onClick={() => setBrowseOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 text-[15px] transition-colors lg:rounded-full lg:py-2 lg:text-base ${
                    isActive
                      ? 'font-semibold text-white lg:bg-neutral-700'
                      : 'text-neutral-300 hover:text-neutral-100'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 text-white sm:gap-5">
          <button type="button" aria-label="Ara" className="transition hover:text-neutral-300">
            <SearchIcon />
          </button>
          <button type="button" aria-label="Bildirimler" className="transition hover:text-neutral-300">
            <BellIcon />
          </button>
          <Link to="/kids" className="hidden items-center gap-2 text-sm sm:flex">
            <span aria-hidden="true" className="size-6 rounded-sm bg-gradient-to-br from-fuchsia-500 via-violet-500 to-sky-400" />
            Çocuk
          </Link>
          <button
            type="button"
            aria-label="Hesap menüsü"
            aria-haspopup="menu"
            className="flex items-center gap-2"
          >
            <Avatar />
            <CaretIcon />
          </button>
        </div>
      </div>
    </header>
  )
}
