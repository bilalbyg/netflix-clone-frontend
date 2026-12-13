import { useEffect, useId, useRef, useState } from 'react'

const PLACEHOLDER = 'İçerik, kişi, tür'

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className="size-6 sm:size-7"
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
    <div className="size-8 shrink-0 sm:relative sm:size-9">
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className={`z-50 flex items-center overflow-hidden rounded-full border transition-all duration-300 ease-out sm:absolute sm:top-0 sm:right-0 ${
          open
            ? 'w-44 border-white bg-black sm:w-72 lg:w-[clamp(18rem,30vw,34rem)] max-sm:absolute max-sm:inset-x-3 max-sm:top-1/2 max-sm:w-auto max-sm:-translate-y-1/2'
            : 'w-8 border-transparent bg-transparent sm:w-9'
        }`}
      >
      <button
        type="button"
        aria-label="Ara"
        aria-expanded={open}
        aria-controls={inputId}
        // Keeps focus in the field so a click on the icon does not trigger the blur handler first.
        onMouseDown={(event) => event.preventDefault()}
        onClick={handleButtonClick}
        className="grid size-8 shrink-0 place-items-center text-white transition hover:text-neutral-300 sm:size-9"
      >
        <SearchIcon />
      </button>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        aria-label={PLACEHOLDER}
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        placeholder={PLACEHOLDER}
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
