import { useTranslation } from 'react-i18next'
import { CookieIcon } from '../ui/CookieIcon'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-cookie-tan/30 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-cookie-dark/70 sm:px-6">
        <div className="flex items-center gap-2 font-display text-base font-semibold text-cookie-brown">
          <CookieIcon className="h-5 w-5" />
          {t('common.appName')}
        </div>
        <p className="mt-2 max-w-2xl">{t('common.footer.virtualNotice')}</p>
        <p className="mt-1 text-xs">
          © {new Date().getFullYear()} {t('common.appName')} — {t('common.footer.rights')}
        </p>
      </div>
    </footer>
  )
}
