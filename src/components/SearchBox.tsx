import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className="size-7"
    >
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="M16 16l5.5 5.5" />
    </svg>
  )
}

/**
 * A search button that grows into a search field towards the left.
 * It is anchored at the right edge, so only its width animates.
 * The search itself is not wired yet: the search page comes in v4.
 */
export function SearchBox() {
  const { t } = useTranslation()
  const placeholder = t('components.SearchBox.placeholder')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  function close() {
    setOpen(false)
    setQuery('')
  }

  function handleButtonClick() {
    if (!open) setOpen(true)
    else if (query === '') close()
    else inputRef.current?.focus()
  }

  return (
    // The slot keeps the size of the icon. The form is layered on top of it (absolute, z-50)
    // and anchored at the right edge, so growing never pushes the neighbouring buttons.
    // On phones it is not anchored to the slot but spans the whole header while open.
    <div className="relative size-9 shrink-0">
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className={`z-50 flex items-center overflow-hidden rounded-full border transition-all duration-300 ease-out absolute top-0 right-0 ${
          open
            ? 'w-72 border-white bg-black'
            : 'w-9 border-transparent bg-transparent'
        }`}
      >
      <button
        type="button"
        aria-label={t('components.SearchBox.button')}
        aria-expanded={open}
        aria-controls={inputId}
        // Keeps focus in the field so a click on the icon does not trigger the blur handler first.
        onMouseDown={(event) => event.preventDefault()}
        onClick={handleButtonClick}
        className="grid size-9 shrink-0 place-items-center text-white transition hover:text-neutral-300"
      >
        <SearchIcon />
      </button>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        aria-label={placeholder}
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        placeholder={placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onBlur={() => {
          if (query === '') setOpen(false)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') close()
        }}
        className={`min-w-0 flex-1 bg-transparent pr-4 text-base text-white outline-none transition-opacity duration-300 placeholder:text-neutral-400 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      </form>
    </div>
  )
}
