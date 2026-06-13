import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { TeamLogo } from '../ui/TeamLogo'
import type { MatchEvent } from '../../data/mockEvents'

const sportLabels: Record<MatchEvent['sport'], string> = {
  football: 'home.sports.football',
  basketball: 'home.sports.basketball',
  tennis: 'home.sports.tennis',
  esport: 'home.sports.esport',
}

interface EventCardProps {
  event: MatchEvent
}

export function EventCard({ event }: EventCardProps) {
  const { t, i18n } = useTranslation()
  const formattedDate = new Date(event.startTime).toLocaleString(i18n.language, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <Link to={`/event/${event.id}`}>
      <Card className="flex h-full flex-col gap-3 p-4 transition-shadow hover:shadow-md hover:shadow-cookie-brown/10">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="brown">{t(sportLabels[event.sport])}</Badge>
          <span className="text-xs text-cookie-dark/60">{event.competition}</span>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <TeamLogo name={event.teamHome} className="h-7 w-7 text-[10px]" />
            <p className="font-display text-lg font-semibold leading-tight">{event.teamHome}</p>
          </div>
          <p className="pl-9 text-sm text-cookie-dark/40">vs</p>
          <div className="flex items-center gap-2">
            <TeamLogo name={event.teamAway} className="h-7 w-7 text-[10px]" />
            <p className="font-display text-lg font-semibold leading-tight">{event.teamAway}</p>
          </div>
        </div>

        <p className="text-sm text-cookie-dark/60">{formattedDate}</p>

        <div className="mt-auto flex gap-2">
          <OddsChip label="1" value={event.odds.home} />
          {event.odds.draw !== undefined && <OddsChip label="X" value={event.odds.draw} />}
          <OddsChip label="2" value={event.odds.away} />
        </div>
      </Card>
    </Link>
  )
}

function OddsChip({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-1 flex-col items-center rounded-lg bg-cookie-cream py-1.5">
      <span className="text-[10px] uppercase tracking-wide text-cookie-dark/50">{label}</span>
      <span className="text-sm font-semibold">{value.toFixed(2)}</span>
    </div>
  )
}
