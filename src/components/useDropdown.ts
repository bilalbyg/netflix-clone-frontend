import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

/**
 * Shared behaviour of the header dropdowns: open state, closing on escape or an outside
 * click, focus on the first item when opened, and arrow key navigation between items.
 * itemSelector tells which elements inside the root are the items.
 */
export function useDropdown(itemSelector: string) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const items = () => Array.from(rootRef.current?.querySelectorAll<HTMLElement>(itemSelector) ?? [])

  useEffect(() => {
    if (!open) return
    items()[0]?.focus()

    function closeOnOutsideClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', closeOnOutsideClick)
    return () => document.removeEventListener('mousedown', closeOnOutsideClick)
    // items() reads the selector from the closure, which never changes for a given hook call
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function onKeyDown(event: KeyboardEvent) {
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

  return {
    open,
    rootRef,
    toggleRef,
    onKeyDown,
    toggle: () => setOpen((value) => !value),
    close: () => setOpen(false),
  }
}
