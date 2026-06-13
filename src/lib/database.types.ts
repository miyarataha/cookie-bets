import type { BetStatus, TransactionType } from '../data/mockUser'

export interface ProfileRow {
  id: string
  username: string
  balance: number
  created_at: string
  updated_at: string
}

export interface BetRow {
  id: string
  user_id: string
  event_label: string
  market: string
  odds: number
  stake: number
  potential_win: number
  status: BetStatus
  created_at: string
}

export interface TransactionRow {
  id: string
  user_id: string
  type: TransactionType
  amount: number
  description: string
  created_at: string
}
