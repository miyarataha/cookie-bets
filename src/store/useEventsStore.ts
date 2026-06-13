import { create } from 'zustand'
import { mockEvents, type MatchEvent } from '../data/mockEvents'
import { fetchUpcomingEvents } from '../api/theSportsDb'

const CACHE_KEY = 'cookie-bets-live-events'
const CACHE_TTL_MS = 15 * 60 * 1000
const DAYS_AHEAD = 3

type EventsStatus = 'idle' | 'loading' | 'success' | 'error'

interface EventsState {
  events: MatchEvent[]
  status: EventsStatus
  fetchEvents: () => Promise<void>
}

interface CachePayload {
  fetchedAt: number
  events: MatchEvent[]
}

function readCache(): MatchEvent[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const payload = JSON.parse(raw) as CachePayload
    if (Date.now() - payload.fetchedAt > CACHE_TTL_MS) return null
    return payload.events
  } catch {
    return null
  }
}

function writeCache(events: MatchEvent[]) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), events } satisfies CachePayload))
  } catch {
    // sessionStorage unavailable (e.g. private browsing) — skip caching
  }
}

// Tennis and esport aren't reliably available on the free API, so those
// sections keep their cookie-themed demo matches.
const mockExtras = mockEvents.filter((event) => event.sport === 'tennis' || event.sport === 'esport')

export const useEventsStore = create<EventsState>((set, get) => ({
  events: [],
  status: 'idle',
  fetchEvents: async () => {
    if (get().status === 'loading' || get().status === 'success') return

    const cached = readCache()
    if (cached) {
      set({ events: cached, status: 'success' })
      return
    }

    set({ status: 'loading' })
    try {
      const [football, basketball] = await Promise.all([
        fetchUpcomingEvents('Soccer', DAYS_AHEAD),
        fetchUpcomingEvents('Basketball', DAYS_AHEAD),
      ])
      const liveEvents = [...football, ...basketball]
      const events = liveEvents.length > 0 ? [...liveEvents, ...mockExtras] : mockEvents

      if (liveEvents.length > 0) writeCache(events)
      set({ events, status: 'success' })
    } catch {
      set({ events: mockEvents, status: 'error' })
    }
  },
}))
