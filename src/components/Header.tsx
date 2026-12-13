import { Link, NavLink } from 'react-router'
import { KIDS_ICON_SRC, ProfileImage } from './icons'
import { NavDropdown } from './NavDropdown'
import { ProfileMenu } from './ProfileMenu'
import { SearchBox } from './SearchBox'
import { useVisibleLinkCount } from './useVisibleLinkCount'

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

function BellIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className="size-6 sm:size-7">
      <path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" />
      <path d="M10 21a2 2 0 0 0 4 0" />
    </svg>
  )
}

export function Header() {
  const visibleCount = useVisibleLinkCount(NAV_LINKS.length)
  const inlineLinks = NAV_LINKS.slice(0, visibleCount)
  const overflowLinks = NAV_LINKS.slice(visibleCount)
  // With nothing inline the single menu stands in for the whole navigation
  const collapsedCompletely = visibleCount === 0

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-black">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4 lg:px-[4%] lg:py-5">
        <div className="flex min-w-0 items-center gap-4 lg:gap-8">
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

          <nav aria-label="Ana gezinme" className="flex items-center gap-1">
            {inlineLinks.map(({ label, href }) => (
              <NavLink
                key={href}
                to={href}
                end={href === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-4 py-2 text-base transition-colors ${
                    isActive
                      ? 'bg-neutral-700 font-semibold text-white'
                      : 'text-neutral-300 hover:text-neutral-100'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            {overflowLinks.length > 0 && (
              <NavDropdown
                label={collapsedCompletely ? 'Göz at' : 'Daha Fazla'}
                links={overflowLinks}
                pill={collapsedCompletely}
              />
            )}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-3 text-white sm:gap-5">
          <SearchBox />
          <button type="button" aria-label="Bildirimler" className="transition hover:text-neutral-300">
            <BellIcon />
          </button>
          <Link to="/kids" className="hidden items-center gap-2 text-sm sm:flex">
            <ProfileImage src={KIDS_ICON_SRC} className="size-6" />
            Çocuk
          </Link>
          <ProfileMenu />
        </div>
      </div>
    </header>
  )
}
