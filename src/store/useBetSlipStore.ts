import { create } from 'zustand'

export type MarketKey = 'home' | 'draw' | 'away'

export interface BetSlipSelection {
  eventId: string
  eventLabel: string
  marketKey: MarketKey
  odds: number
}

interface BetSlipState {
  selection: BetSlipSelection | null
  stake: number
  toggleSelection: (selection: BetSlipSelection) => void
  clearSelection: () => void
  setStake: (stake: number) => void
}

export const useBetSlipStore = create<BetSlipState>((set) => ({
  selection: null,
  stake: 0,
  toggleSelection: (selection) =>
    set((state) => {
      const isSame =
        state.selection?.eventId === selection.eventId &&
        state.selection?.marketKey === selection.marketKey
      return { selection: isSame ? null : selection, stake: isSame ? 0 : state.stake }
    }),
  clearSelection: () => set({ selection: null, stake: 0 }),
  setStake: (stake) => set({ stake }),
}))
