import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type Sport } from '../data/mockEvents'
import { useEventsStore } from '../store/useEventsStore'
import { EventCard } from '../components/betting/EventCard'
import { Button } from '../components/ui/Button'

const SPORT_FILTERS: { key: Sport | 'all'; labelKey: string }[] = [
  { key: 'all', labelKey: 'home.sports.all' },
  { key: 'football', labelKey: 'home.sports.football' },
  { key: 'basketball', labelKey: 'home.sports.basketball' },
  { key: 'tennis', labelKey: 'home.sports.tennis' },
  { key: 'esport', labelKey: 'home.sports.esport' },
]

export function Home() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<Sport | 'all'>('all')
  const { events, status, fetchEvents } = useEventsStore()

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  const filteredEvents = useMemo(
    () => (filter === 'all' ? events : events.filter((event) => event.sport === filter)),
    [filter, events],
  )

  return (
    <div>
      <section className="bg-cookie-brown px-4 py-16 text-center text-cookie-cream sm:px-6">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">{t('home.heroTitle')}</h1>
        <p className="mx-auto mt-4 max-w-xl text-cookie-cream/80">{t('home.heroSubtitle')}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {SPORT_FILTERS.map((sport) => (
            <Button
              key={sport.key}
              variant={filter === sport.key ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setFilter(sport.key)}
            >
              {t(sport.labelKey)}
            </Button>
          ))}
        </div>

        <h2 className="mt-8 text-2xl font-semibold text-cookie-brown">{t('home.upcoming')}</h2>

        {status === 'error' && <p className="mt-2 text-sm text-loss">{t('home.liveError')}</p>}

        {status === 'loading' && events.length === 0 ? (
          <p className="mt-4 text-cookie-dark/60">{t('home.loading')}</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
