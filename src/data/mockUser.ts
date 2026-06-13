export type BetStatus = 'won' | 'lost' | 'pending'

export interface BetHistoryItem {
  id: string
  eventLabel: string
  market: string
  odds: number
  stake: number
  potentialWin: number
  status: BetStatus
  date: string
}

export type TransactionType = 'deposit' | 'bet' | 'win'

export interface TransactionItem {
  id: string
  type: TransactionType
  amount: number
  date: string
  description: string
}
