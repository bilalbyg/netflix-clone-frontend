import type { ReactNode } from 'react'

// Image files live in public/brand. Replace them to change the artwork.
export const KIDS_ICON_SRC = '/brand/kids.png'
export const AVATAR_SRC = '/brand/avatar.png'

export function ProfileImage({ src, className }: { src: string; className: string }) {
  return <img src={src} alt="" width={64} height={64} className={`shrink-0 rounded ${className}`} />
}

export function CaretIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 6" fill="currentColor" className={`w-2.5 transition-transform duration-200 ${className}`}>
      <path d="M0 0h10L5 6z" />
    </svg>
  )
}

function Outline({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7 shrink-0 text-neutral-300"
    >
      {children}
    </svg>
  )
}

export const PencilIcon = () => (
  <Outline>
    <path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z" />
    <path d="M14.5 6l3.5 3.5" />
  </Outline>
)

export const TransferIcon = () => (
  <Outline>
    <rect x="4" y="4" width="16" height="16" rx="4" />
    <path d="M9 10v.5M15 10v.5M9 14.5c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
  </Outline>
)

export const PersonIcon = () => (
  <Outline>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c.5-4 3.5-6 7-6s6.500 2 7 6z" />
  </Outline>
)

export const HelpIcon = () => (
  <Outline>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .900-1 1.700M12 17v.01" />
  </Outline>
)
