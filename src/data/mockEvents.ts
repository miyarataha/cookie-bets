export type Sport = 'football' | 'basketball' | 'tennis' | 'esport'

export interface MatchOdds {
  home: number
  draw?: number
  away: number
}

export interface MatchEvent {
  id: string
  sport: Sport
  competition: string
  startTime: string
  teamHome: string
  teamAway: string
  odds: MatchOdds
}

export const mockEvents: MatchEvent[] = [
  {
    id: 'fb-1',
    sport: 'football',
    competition: 'Ligue Cookie 1',
    startTime: '2026-06-13T19:00:00',
    teamHome: 'FC Solaris',
    teamAway: 'Atlas United',
    odds: { home: 1.85, draw: 3.4, away: 4.2 },
  },
  {
    id: 'fb-2',
    sport: 'football',
    competition: 'Ligue Cookie 1',
    startTime: '2026-06-13T21:00:00',
    teamHome: 'Iron Wolves',
    teamAway: 'Crimson Hawks',
    odds: { home: 2.1, draw: 3.1, away: 3.3 },
  },
  {
    id: 'fb-3',
    sport: 'football',
    competition: 'Coupe Gourmande',
    startTime: '2026-06-14T17:30:00',
    teamHome: 'Marina Bay FC',
    teamAway: 'Northfield Town',
    odds: { home: 1.55, draw: 3.9, away: 5.5 },
  },
  {
    id: 'bb-1',
    sport: 'basketball',
    competition: 'Cookie Pro League',
    startTime: '2026-06-13T20:00:00',
    teamHome: 'Golden Bears',
    teamAway: 'Riverside Knights',
    odds: { home: 1.65, away: 2.25 },
  },
  {
    id: 'bb-2',
    sport: 'basketball',
    competition: 'Cookie Pro League',
    startTime: '2026-06-14T18:00:00',
    teamHome: 'Desert Hawks',
    teamAway: 'Lakeside Titans',
    odds: { home: 2.4, away: 1.55 },
  },
  {
    id: 'tn-1',
    sport: 'tennis',
    competition: 'Open de la Galette',
    startTime: '2026-06-13T13:00:00',
    teamHome: 'L. Bianchi',
    teamAway: 'M. Novak',
    odds: { home: 1.9, away: 1.9 },
  },
  {
    id: 'tn-2',
    sport: 'tennis',
    competition: 'Open de la Galette',
    startTime: '2026-06-14T15:30:00',
    teamHome: 'A. Petrova',
    teamAway: 'S. Laurent',
    odds: { home: 1.4, away: 2.9 },
  },
  {
    id: 'es-1',
    sport: 'esport',
    competition: 'Cookie Masters',
    startTime: '2026-06-13T22:00:00',
    teamHome: 'Team Vortex',
    teamAway: 'Nova Esports',
    odds: { home: 1.75, away: 2.05 },
  },
]
