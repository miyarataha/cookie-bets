import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { CookieIcon } from '../ui/CookieIcon'
import { useBetSlipStore } from '../../store/useBetSlipStore'
import { useUserStore } from '../../store/useUserStore'

export function BetSlip() {
  const { t } = useTranslation()
  const { selection, stake, setStake, clearSelection } = useBetSlipStore()
  const { isAuthenticated, balance, placeBet } = useUserStore()
  const betStatus = useUserStore((state) => state.betStatus)
  const betError = useUserStore((state) => state.betError)
  const [confirmation, setConfirmation] = useState(false)

  const potentialWin = selection ? Math.round(stake * selection.odds * 100) / 100 : 0
  const insufficientBalance = isAuthenticated && stake > balance
  const isPlacing = betStatus === 'loading'

  const handlePlaceBet = async () => {
    if (!selection || stake <= 0 || insufficientBalance) return
    const success = await placeBet({
      eventLabel: selection.eventLabel,
      market: t(`betting.${selection.marketKey}`),
      odds: selection.odds,
      stake,
      potentialWin,
    })
    if (success) {
      clearSelection()
      setConfirmation(true)
      setTimeout(() => setConfirmation(false), 2500)
    }
  }

  return (
    <Card className="p-4">
      <h3 className="font-display text-lg font-semibold text-cookie-brown">
        {t('betting.betSlip.title')}
      </h3>

      {!selection ? (
        <p className="mt-3 text-sm text-cookie-dark/60">{t('betting.betSlip.empty')}</p>
      ) : (
        <div className="mt-3 space-y-3">
          <div className="flex items-start justify-between gap-2 rounded-lg bg-cookie-cream p-3">
            <div>
              <p className="text-sm font-medium">{selection.eventLabel}</p>
              <p className="text-xs text-cookie-dark/60">{t(`betting.${selection.marketKey}`)}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold">{selection.odds.toFixed(2)}</span>
              <button
                type="button"
                onClick={clearSelection}
                aria-label={t('betting.betSlip.remove')}
                className="cursor-pointer text-cookie-dark/40 hover:text-loss"
              >
                ✕
              </button>
            </div>
          </div>

          <Input
            type="number"
            min={1}
            label={t('betting.betSlip.stake')}
            value={stake || ''}
            onChange={(e) => setStake(Number(e.target.value))}
          />

          <div className="flex items-center justify-between text-sm font-medium">
            <span>{t('betting.betSlip.potentialWinnings')}</span>
            <span className="flex items-center gap-1 font-display text-base text-cookie-brown">
              <CookieIcon className="h-4 w-4" />
              {potentialWin.toLocaleString()}
            </span>
          </div>

          {isAuthenticated ? (
            <>
              {insufficientBalance && (
                <p className="text-xs text-loss">{t('betting.betSlip.insufficientBalance')}</p>
              )}
              {betError && !insufficientBalance && (
                <p className="text-xs text-loss">{t('betting.betSlip.betError')}</p>
              )}
              <Button
                className="w-full"
                disabled={stake <= 0 || insufficientBalance || isPlacing}
                onClick={handlePlaceBet}
              >
                {isPlacing ? t('auth.loading') : t('betting.betSlip.placeBet')}
              </Button>
            </>
          ) : (
            <Link to="/login" className="block">
              <Button className="w-full" variant="secondary">
                {t('betting.betSlip.loginRequired')}
              </Button>
            </Link>
          )}
        </div>
      )}

      {confirmation && (
        <p className="mt-3 rounded-lg bg-win/10 px-3 py-2 text-sm font-medium text-win">
          {t('betting.betSlip.betPlaced')}
        </p>
      )}
    </Card>
  )
}
