# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

"Cookie Bets" — a fictional sports-betting demo app using a virtual currency ("cookies") with no real-world value, for entertainment purposes only. React 19 + TypeScript + Vite 8, styled with Tailwind CSS v4, state via Zustand, i18n via react-i18next (French is the fallback/default language, English also supported).

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — type-check (`tsc -b`) then production build via Vite
- `npm run lint` — run ESLint (flat config: `eslint.config.js`)
- `npm run preview` — preview the production build

There is no test framework configured in this repo.

## Architecture

### Routing & layout
`src/App.tsx` defines all routes with `react-router-dom`, all nested under `Layout` (`src/components/layout/Layout.tsx`), which wraps every page with `Navbar` + `Outlet` + `Footer`. Pages live in `src/pages/`: `Home`, `EventDetail`, `Profile`, `Login`, `Register`, `DesignSystem`.

`/design-system` is a living style guide page showcasing the UI primitives — check it when adding/changing shared components.

### State (Zustand stores in `src/store/`)
- `useEventsStore` — owns the list of betting events shown on `Home`/`EventDetail`. `fetchEvents()`:
  1. Checks `sessionStorage` for a cached payload (`CACHE_KEY = 'cookie-bets-live-events'`, 15 min TTL).
  2. Otherwise fetches live upcoming football + basketball events from TheSportsDB free API (`src/api/theSportsDb.ts`, next 3 days) and appends tennis/esport entries from `mockEvents` (`mockExtras`), since those sports aren't reliably available on the free API.
  3. On fetch failure, falls back entirely to `mockEvents`.
  4. Live results are cached to `sessionStorage`; mock fallback is not.
- `useBetSlipStore` — holds at most one active bet `selection` (event/market/odds) and the stake. `toggleSelection` deselects if the same selection is clicked again.
- `useUserStore` — mock auth/wallet state, fully in-memory (resets on reload). `login()` accepts an optional username; `placeBet()` deducts stake from `balance` and prepends entries to `betHistory`/`transactions`.

### Data & odds
- `src/data/mockEvents.ts` defines the core types (`Sport`, `MatchOdds`, `MatchEvent`) and the static fallback/demo fixtures.
- `src/data/mockUser.ts` defines the mock user, bet history, and transactions.
- `src/lib/oddsGenerator.ts` — `generateOdds(seed, withDraw)` deterministically derives odds from an event id using a `mulberry32` PRNG, so live events get stable "cookie" odds across reloads without a real odds feed.

### Styling & design tokens
Tailwind v4 via `@tailwindcss/vite`. Theme tokens (colors, fonts) are defined in the `@theme` block of `src/index.css`: `cookie-dark`, `cookie-brown`, `cookie-tan`, `cookie-cream`, `cookie-gold`, `win`, `loss`, plus `font-display` (Fraunces) and `font-sans` (Inter). Use these tokens rather than ad-hoc colors. `cn()` (`src/lib/cn.ts`, a thin `clsx` wrapper) is the standard way to merge conditional class names.

UI primitives live in `src/components/ui/` (Card, Badge, Button, Input, CookieIcon, TeamLogo, LanguageSwitcher). Betting-specific components live in `src/components/betting/` (EventCard, OddsButton, BetSlip). `TeamLogo` generates a deterministic colored initials badge per team name (no real logo assets are used, since teams are fictional).

### i18n
`src/i18n/config.ts` configures `react-i18next` with `fr` as `fallbackLng` and `en` as the other supported language. Translation strings live in `src/i18n/locales/{en,fr}.json`, namespaced by area (`common`, `home`, `betting`, etc.). Any new user-facing string must be added to both locale files.
