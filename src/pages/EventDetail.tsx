import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { type MatchEvent } from '../data/mockEvents'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { TeamLogo } from '../components/ui/TeamLogo'
import { OddsButton } from '../components/betting/OddsButton'
import { BetSlip } from '../components/betting/BetSlip'
import { useBetSlipStore, type MarketKey } from '../store/useBetSlipStore'
import { useEventsStore } from '../store/useEventsStore'

const sportLabels: Record<MatchEvent['sport'], string> = {
  football: 'home.sports.football',
  basketball: 'home.sports.basketball',
  tennis: 'home.sports.tennis',
  esport: 'home.sports.esport',
}

export function EventDetail() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { events, status, fetchEvents } = useEventsStore()
  const { selection, toggleSelection } = useBetSlipStore()

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  const event = events.find((e) => e.id === id)

  if (!event) {
    if (status === 'success' || status === 'error') {
      return <Navigate to="/" replace />
    }
    return <div className="mx-auto max-w-6xl px-4 py-16 text-center text-cookie-dark/60">{t('betting.loading')}</div>
  }

  const eventLabel = `${event.teamHome} vs ${event.teamAway}`
  const rawDate = new Date(event.startTime).toLocaleString(i18n.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  })
  const formattedDate = rawDate.charAt(0).toUpperCase() + rawDate.slice(1)

  const isSelected = (marketKey: MarketKey) =>
    selection?.eventId === event.id && selection?.marketKey === marketKey

  const select = (marketKey: MarketKey, odds: number) =>
    toggleSelection({ eventId: event.id, eventLabel, marketKey, odds })

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-cookie-brown hover:underline">
        <ArrowLeft className="h-4 w-4" />
        {t('betting.back')}
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="brown">{t(sportLabels[event.sport])}</Badge>
              <span className="text-sm text-cookie-dark/60">{event.competition}</span>
            </div>
            <div className="mt-4 flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-3">
                <TeamLogo name={event.teamHome} className="h-12 w-12 text-base" />
                <p className="font-display text-2xl font-semibold sm:text-3xl">{event.teamHome}</p>
              </div>
              <p className="text-sm text-cookie-dark/40">vs</p>
              <div className="flex items-center gap-3">
                <TeamLogo name={event.teamAway} className="h-12 w-12 text-base" />
                <p className="font-display text-2xl font-semibold sm:text-3xl">{event.teamAway}</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-cookie-dark/60">{formattedDate}</p>
          </Card>

          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold text-cookie-brown">
              {t('betting.mainMarket')}
            </h2>
            <div className="mt-4 flex gap-3">
              <OddsButton
                label={t('betting.home')}
                odds={event.odds.home}
                selected={isSelected('home')}
                onClick={() => select('home', event.odds.home)}
              />
              {event.odds.draw !== undefined && (
                <OddsButton
                  label={t('betting.draw')}
                  odds={event.odds.draw}
                  selected={isSelected('draw')}
                  onClick={() => select('draw', event.odds.draw!)}
                />
              )}
              <OddsButton
                label={t('betting.away')}
                odds={event.odds.away}
                selected={isSelected('away')}
                onClick={() => select('away', event.odds.away)}
              />
            </div>
          </Card>
        </div>

        <div>
          <BetSlip />
        </div>
      </div>
    </div>
  )
}
