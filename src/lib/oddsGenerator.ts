import type { MatchOdds } from '../data/mockEvents'

function hashSeed(seed: string): number {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (Math.imul(31, hash) + seed.charCodeAt(i)) | 0
  }
  return hash >>> 0
}

function mulberry32(seed: number) {
  let a = seed
  return function random() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

function range(random: () => number, min: number, max: number): number {
  return round2(min + random() * (max - min))
}

/**
 * Generates stable "cookie" odds for a match based on its id, so the same
 * event always shows the same odds across reloads without needing a real
 * odds feed.
 */
export function generateOdds(seed: string, withDraw: boolean): MatchOdds {
  const random = mulberry32(hashSeed(seed))

  if (withDraw) {
    return {
      home: range(random, 1.4, 4.5),
      draw: range(random, 2.8, 4.2),
      away: range(random, 1.4, 5.5),
    }
  }

  return {
    home: range(random, 1.3, 3.2),
    away: range(random, 1.3, 3.2),
  }
}
