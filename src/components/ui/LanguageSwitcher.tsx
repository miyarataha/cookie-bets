import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/cn'

const LANGUAGES = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
] as const

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div className="flex items-center gap-1 rounded-full border border-cookie-tan/40 p-1">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => i18n.changeLanguage(lang.code)}
          className={cn(
            'rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer',
            i18n.language?.startsWith(lang.code)
              ? 'bg-cookie-brown text-cookie-cream'
              : 'text-cookie-dark hover:bg-cookie-tan/20',
          )}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
