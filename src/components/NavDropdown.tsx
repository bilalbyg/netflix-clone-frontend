import { useId } from 'react'
import { NavLink } from 'react-router'
import { CaretIcon } from './icons'
import { useDropdown } from './useDropdown'

export interface NavItemData {
  label: string
  href: string
}

interface NavDropdownProps {
  label: string
  links: NavItemData[]
  /** Grey pill look used when it replaces the whole navigation, plain text look otherwise */
  pill?: boolean
}

export function NavDropdown({ label, links, pill = false }: NavDropdownProps) {
  const { open, rootRef, toggleRef, onKeyDown, toggle, close } = useDropdown('a')
  const panelId = useId()

  return (
    <div ref={rootRef} onKeyDown={onKeyDown} className="relative">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={toggle}
        className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-base transition-colors ${
          pill
            ? 'bg-neutral-700 px-5 font-semibold text-white'
            : 'text-neutral-300 hover:text-neutral-100'
        }`}
      >
        {label}
        <CaretIcon className={open ? 'rotate-180' : ''} />
      </button>

      {open && (
        <div
          id={panelId}
          className="animate-menu-in absolute left-0 top-full z-40 mt-2 max-h-[70vh] min-w-56 overflow-y-auto rounded-lg border border-white/10 bg-neutral-900/95 p-2 shadow-2xl backdrop-blur"
        >
          {links.map(({ label: text, href }) => (
            <NavLink
              key={href}
              to={href}
              end={href === '/'}
              onClick={close}
              className={({ isActive }) =>
                `block whitespace-nowrap rounded-md px-4 py-3 text-base outline-none transition-colors focus-visible:bg-white/10 ${
                  isActive
                    ? 'bg-neutral-700 font-semibold text-white'
                    : 'text-neutral-200 hover:bg-white/10'
                }`
              }
            >
              {text}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}
