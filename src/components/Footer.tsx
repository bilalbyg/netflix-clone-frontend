import { useTranslation } from 'react-i18next'

const SOCIAL_LINKS = [
  { name: 'Facebook', path: 'M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v7h4v-7h3l1-4h-4V9z' },
  {
    name: 'Instagram',
    path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm5 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.5-3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z',
  },
  { name: 'X', path: 'M3 3h5l4.5 6L18 3h3l-7 8 7 10h-5l-4.8-6.5L6 21H3l7-8.5z' },
  {
    name: 'YouTube',
    path: 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm6 3v6l5-3z',
  },
]

const LINKS = [
  'components.Footer.audioDescription',
  'common.helpCenter',
  'components.Footer.giftCards',
  'components.Footer.mediaCenter',
  'components.Footer.investorRelations',
  'components.Footer.jobs',
  'components.Footer.terms',
  'components.Footer.privacy',
  'components.Footer.legalNotices',
  'components.Footer.cookiePreferences',
  'components.Footer.corporateInformation',
  'components.Footer.contactUs',
] as const

// The pages and accounts behind these links do not exist yet.
export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="mx-auto max-w-5xl px-6 py-16 text-neutral-400">
      <ul className="flex gap-4">
        {SOCIAL_LINKS.map(({ name, path }) => (
          <li key={name}>
            <a href="#" aria-label={name} className="block text-white hover:text-neutral-300">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className="size-6">
                <path d={path} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      <ul className="mt-5 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
        {LINKS.map((key) => (
          <li key={key}>
            <a href="#" className="hover:underline">
              {t(key)}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs">{t('components.Footer.tagline')}</p>
    </footer>
  )
}
