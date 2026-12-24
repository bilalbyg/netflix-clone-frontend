import { useTranslation } from 'react-i18next'

// Each language is named in itself, so these are not translated.
const LANGUAGES = [
  { code: 'tr', name: 'Türkçe' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
]

// TODO temporary: remove this popup and its test once a permanent language picker exists.
export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div
      role="group"
      aria-label="Language"
      className="fixed right-4 bottom-4 z-50 flex gap-1 rounded-lg border border-neutral-700 bg-neutral-900/95 p-1 text-xs shadow-xl"
    >
      {LANGUAGES.map(({ code, name }) => (
        <button
          key={code}
          type="button"
          aria-label={name}
          aria-pressed={i18n.language === code}
          onClick={() => void i18n.changeLanguage(code)}
          className="rounded px-2 py-1 font-semibold text-neutral-300 uppercase hover:text-white aria-pressed:bg-red-600 aria-pressed:text-white"
        >
          {code}
        </button>
      ))}
    </div>
  )
}
