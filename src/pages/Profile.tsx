import { Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { CookieIcon } from '../components/ui/CookieIcon'
import { useUserStore } from '../store/useUserStore'
import type { BetStatus } from '../data/mockUser'

const statusVariant: Record<BetStatus, 'win' | 'loss' | 'gold'> = {
  won: 'win',
  lost: 'loss',
  pending: 'gold',
}

export function Profile() {
  const { t, i18n } = useTranslation()
  const { isAuthenticated, username, balance, betHistory, transactions } = useUserStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(i18n.language, { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <Card className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h1 className="font-display text-2xl font-semibold text-cookie-brown">{t('profile.title')}</h1>
          <p className="text-sm text-cookie-dark/60">{username}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-cookie-gold/15 px-4 py-2">
          <CookieIcon className="h-6 w-6" />
          <span className="font-display text-xl font-semibold">{balance.toLocaleString()}</span>
          <span className="text-sm text-cookie-dark/60">{t('common.cookies')}</span>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-cookie-brown">{t('profile.betHistory')}</h2>
        <div className="mt-4 space-y-2">
          {betHistory.map((bet) => (
            <div
              key={bet.id}
              className="flex flex-col gap-2 rounded-lg bg-cookie-cream p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium">{bet.eventLabel}</p>
                <p className="text-xs text-cookie-dark/60">
                  {bet.market} · {t('profile.odds')} {bet.odds.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="text-right text-sm">
                  <p>
                    {t('profile.stake')}: {bet.stake} {t('common.cookies')}
                  </p>
                  <p className="text-cookie-dark/60">{formatDate(bet.date)}</p>
                </div>
                <Badge variant={statusVariant[bet.status]}>{t(`profile.status.${bet.status}`)}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-cookie-brown">
          {t('profile.transactionHistory')}
        </h2>
        <div className="mt-4 space-y-2">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between rounded-lg bg-cookie-cream p-3">
              <div>
                <p className="text-sm font-medium">{tx.description}</p>
                <p className="text-xs text-cookie-dark/60">{formatDate(tx.date)}</p>
              </div>
              <span
                className={`font-display text-base font-semibold ${tx.amount >= 0 ? 'text-win' : 'text-loss'}`}
              >
                {tx.amount >= 0 ? '+' : ''}
                {tx.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
