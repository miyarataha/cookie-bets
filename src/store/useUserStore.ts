import { create } from 'zustand'
import { supabase } from '../lib/supabaseClient'
import type { BetHistoryItem, TransactionItem } from '../data/mockUser'
import type { BetRow, ProfileRow, TransactionRow } from '../lib/database.types'

interface PlaceBetInput {
  eventLabel: string
  market: string
  odds: number
  stake: number
  potentialWin: number
}

type AsyncStatus = 'idle' | 'loading' | 'error'

interface UserState {
  isAuthenticated: boolean
  initialized: boolean
  username: string
  balance: number
  betHistory: BetHistoryItem[]
  transactions: TransactionItem[]
  status: AsyncStatus
  error: string | null
  confirmationRequired: boolean
  betStatus: AsyncStatus
  betError: string | null
  initAuth: () => Promise<void>
  register: (username: string, email: string, password: string) => Promise<boolean>
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
  loadProfile: () => Promise<void>
  placeBet: (bet: PlaceBetInput) => Promise<boolean>
}

const mapBet = (row: BetRow): BetHistoryItem => ({
  id: row.id,
  eventLabel: row.event_label,
  market: row.market,
  odds: Number(row.odds),
  stake: Number(row.stake),
  potentialWin: Number(row.potential_win),
  status: row.status,
  date: row.created_at,
})

const mapTransaction = (row: TransactionRow): TransactionItem => ({
  id: row.id,
  type: row.type,
  amount: Number(row.amount),
  date: row.created_at,
  description: row.description,
})

const loggedOutState = {
  isAuthenticated: false,
  username: '',
  balance: 0,
  betHistory: [] as BetHistoryItem[],
  transactions: [] as TransactionItem[],
}

export const useUserStore = create<UserState>((set, get) => ({
  ...loggedOutState,
  initialized: false,
  status: 'idle',
  error: null,
  confirmationRequired: false,
  betStatus: 'idle',
  betError: null,

  initAuth: async () => {
    const { data } = await supabase.auth.getSession()
    if (data.session) {
      await get().loadProfile()
    }
    set({ initialized: true })

    supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        void get().loadProfile()
      } else {
        set({ ...loggedOutState })
      }
    })
  },

  loadProfile: async () => {
    const { data: userData } = await supabase.auth.getUser()
    const user = userData.user
    if (!user) {
      set({ ...loggedOutState })
      return
    }

    const [{ data: profile }, { data: bets }, { data: transactions }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('bets').select('*').order('created_at', { ascending: false }),
      supabase.from('transactions').select('*').order('created_at', { ascending: false }),
    ])

    const profileRow = profile as ProfileRow | null
    set({
      isAuthenticated: true,
      username: profileRow?.username ?? '',
      balance: profileRow?.balance ?? 0,
      betHistory: ((bets as BetRow[] | null) ?? []).map(mapBet),
      transactions: ((transactions as TransactionRow[] | null) ?? []).map(mapTransaction),
    })
  },

  register: async (username, email, password) => {
    set({ status: 'loading', error: null, confirmationRequired: false })
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } },
    })

    if (error) {
      set({ status: 'error', error: error.message })
      return false
    }

    if (data.session) {
      await get().loadProfile()
      set({ status: 'idle' })
      return true
    }

    // No session returned: email confirmation is required before login.
    set({ status: 'idle', confirmationRequired: true })
    return false
  },

  login: async (email, password) => {
    set({ status: 'loading', error: null })
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      set({ status: 'error', error: error.message })
      return false
    }

    await get().loadProfile()
    set({ status: 'idle' })
    return true
  },

  logout: async () => {
    await supabase.auth.signOut()
    set({ ...loggedOutState })
  },

  placeBet: async (bet) => {
    set({ betStatus: 'loading', betError: null })

    const { data, error } = await supabase
      .rpc('place_bet', {
        p_event_label: bet.eventLabel,
        p_market: bet.market,
        p_odds: bet.odds,
        p_stake: bet.stake,
        p_potential_win: bet.potentialWin,
      })
      .single()

    if (error) {
      set({ betStatus: 'error', betError: error.message })
      return false
    }

    const newBet = mapBet(data as BetRow)
    const newTransaction: TransactionItem = {
      id: `tx-${newBet.id}`,
      type: 'bet',
      amount: -bet.stake,
      date: newBet.date,
      description: `${bet.eventLabel} — ${bet.market}`,
    }

    set((state) => ({
      betStatus: 'idle',
      balance: state.balance - bet.stake,
      betHistory: [newBet, ...state.betHistory],
      transactions: [newTransaction, ...state.transactions],
    }))

    return true
  },
}))
