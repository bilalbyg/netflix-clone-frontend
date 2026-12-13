import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { CaretIcon, HelpIcon, PencilIcon, PersonIcon, TransferIcon } from './icons'

const ITEM_CLASS =
  'flex w-full items-center gap-4 px-4 py-3 text-left text-base text-white outline-none transition-colors hover:bg-white/10 focus-visible:bg-white/10'

function ProfileTile({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" className="size-6">
        <path d="M8 9v2M16 9v2" />
        <path d="M7 15c1.500 2 3.200 3 5 3s3.500-1 5-3" />
      </svg>
    </span>
  )
}

function MenuLink({ to, onChoose, children }: { to: string; onChoose: () => void; children: ReactNode }) {
  return (
    <Link to={to} role="menuitem" onClick={onChoose} className={ITEM_CLASS}>
      {children}
    </Link>
  )
}

/**
 * Account menu with the profiles and account links. The profile names are
 * placeholders until profiles exist in the backend (step 4).
 */
export function ProfileMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  const items = () =>
    Array.from(rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

  useEffect(() => {
    if (!open) return
    items()[0]?.focus()

    function closeOnOutsideClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', closeOnOutsideClick)
    return () => document.removeEventListener('mousedown', closeOnOutsideClick)
  }, [open])

  function handleKeyDown(event: KeyboardEvent) {
    if (!open) return
    if (event.key === 'Escape') {
      setOpen(false)
      toggleRef.current?.focus()
      return
    }
    const all = items()
    const index = all.indexOf(document.activeElement as HTMLElement)
    const move = (next: number) => {
      event.preventDefault()
      all[(next + all.length) % all.length]?.focus()
    }
    if (event.key === 'ArrowDown') move(index + 1)
    else if (event.key === 'ArrowUp') move(index - 1)
    else if (event.key === 'Home') move(0)
    else if (event.key === 'End') move(all.length - 1)
  }

  const close = () => setOpen(false)

  return (
    <div ref={rootRef} onKeyDown={handleKeyDown} className="relative">
      <button
        ref={toggleRef}
        type="button"
        aria-label="Hesap menüsü"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 text-white"
      >
        <ProfileTile className="size-8 bg-emerald-400 sm:size-10" />
        <CaretIcon className={open ? 'rotate-180' : ''} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Profiller ve hesap"
          className="animate-menu-in absolute right-0 top-full z-50 mt-3 w-72 overflow-hidden rounded-md border border-white/10 bg-neutral-900/95 py-2 shadow-2xl backdrop-blur sm:w-80"
        >
          <MenuLink to="/profiles/1" onChoose={close}>
            <ProfileTile className="bg-sky-500" />
            Profil 1
          </MenuLink>
          <MenuLink to="/kids" onChoose={close}>
            <span aria-hidden="true" className="size-9 shrink-0 rounded bg-gradient-to-br from-fuchsia-500 via-violet-500 to-sky-400" />
            Çocuk
          </MenuLink>
          <MenuLink to="/profiles/manage" onChoose={close}>
            <PencilIcon />
            Profil Yönetimi
          </MenuLink>
          <MenuLink to="/profiles/transfer" onChoose={close}>
            <TransferIcon />
            Profili Aktar
          </MenuLink>
          <MenuLink to="/account" onChoose={close}>
            <PersonIcon />
            Hesap
          </MenuLink>
          <MenuLink to="/help" onChoose={close}>
            <HelpIcon />
            Yardım Merkezi
          </MenuLink>

          <div role="separator" className="my-2 border-t border-white/15" />

          {/* Sign out is wired together with identity (backend step 3). */}
          <button type="button" role="menuitem" onClick={close} className={ITEM_CLASS}>
            Netflix oturumunu kapat
          </button>
        </div>
      )}
    </div>
  )
}
