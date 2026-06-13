import type { MatchEvent, Sport } from '../data/mockEvents'
import { generateOdds } from '../lib/oddsGenerator'

const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3'

const SPORT_MAP: Record<string, Sport> = {
  Soccer: 'football',
  Basketball: 'basketball',
}

interface TheSportsDbEvent {
  idEvent: string
  strLeague: string
  strHomeTeam: string
  strAwayTeam: string
  strTimestamp: string
  strSport: string
  strStatus: string
}

interface EventsDayResponse {
  events: TheSportsDbEvent[] | null
}

function toDateString(date: Date): string {
  return date.toISOString().slice(0, 10)
}

async function fetchEventsByDay(date: string, sport: string): Promise<TheSportsDbEvent[]> {
  const res = await fetch(`${BASE_URL}/eventsday.php?d=${date}&s=${encodeURIComponent(sport)}`)
  if (!res.ok) {
    throw new Error(`TheSportsDB request failed: ${res.status}`)
  }
  const data = (await res.json()) as EventsDayResponse
  return data.events ?? []
}

function toMatchEvent(event: TheSportsDbEvent): MatchEvent {
  const sport = SPORT_MAP[event.strSport] ?? 'football'
  return {
    id: `live-${event.idEvent}`,
    sport,
    competition: event.strLeague,
    teamHome: event.strHomeTeam,
    teamAway: event.strAwayTeam,
    startTime: `${event.strTimestamp}Z`,
    odds: generateOdds(event.idEvent, sport === 'football'),
  }
}

/**
 * Fetches upcoming (not started) matches for a sport over the next `days`
 * days from TheSportsDB free API.
 */
export async function fetchUpcomingEvents(sport: string, days: number): Promise<MatchEvent[]> {
  const today = new Date()
  const dates = Array.from({ length: days }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() + i)
    return toDateString(date)
  })

  const results = await Promise.all(dates.map((date) => fetchEventsByDay(date, sport)))

  return results
    .flat()
    .filter((event) => event.strStatus === 'NS' || event.strStatus === '')
    .map(toMatchEvent)
}
