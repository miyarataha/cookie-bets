import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CookieIcon } from '../ui/CookieIcon'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { Button } from '../ui/Button'
import { useUserStore } from '../../store/useUserStore'
import { cn } from '../../lib/cn'

export function Navbar() {
  const { t } = useTranslation()
  const { isAuthenticated, balance, logout } = useUserStore()

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'transition-colors hover:text-cookie-brown',
      isActive ? 'text-cookie-brown' : 'text-cookie-dark/70',
    )

  return (
    <header className="sticky top-0 z-20 border-b border-cookie-tan/30 bg-cookie-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <CookieIcon className="h-8 w-8" />
          <span className="font-display text-xl font-semibold text-cookie-brown">
            {t('common.appName')}
          </span>
        </Link>

        <nav className="order-3 flex w-full items-center justify-center gap-5 text-sm font-medium sm:order-none sm:w-auto">
          <NavLink to="/" className={navLinkClass}>
            {t('common.nav.home')}
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/profile" className={navLinkClass}>
              {t('common.nav.profile')}
            </NavLink>
          )}
          <NavLink to="/design-system" className={navLinkClass}>
            {t('common.nav.designSystem')}
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-1.5 rounded-full bg-cookie-tan/20 px-3 py-1.5 text-sm font-semibold text-cookie-dark">
                <CookieIcon className="h-4 w-4" />
                {balance.toLocaleString()}
              </div>
              <Button variant="ghost" size="sm" onClick={logout}>
                {t('common.nav.logout')}
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  {t('common.nav.login')}
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  {t('common.nav.register')}
                </Button>
              </Link>
            </>
          )}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}
