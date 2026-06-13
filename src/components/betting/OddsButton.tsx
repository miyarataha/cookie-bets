import { cn } from '../../lib/cn'

interface OddsButtonProps {
  label: string
  odds: number
  selected?: boolean
  onClick?: () => void
}

export function OddsButton({ label, odds, selected, onClick }: OddsButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-1 flex-col items-center gap-1 rounded-xl border px-3 py-3 transition-colors cursor-pointer',
        selected
          ? 'border-cookie-gold bg-cookie-gold/15 ring-2 ring-cookie-gold/40'
          : 'border-cookie-tan/40 bg-white hover:border-cookie-brown/40 hover:bg-cookie-tan/10',
      )}
    >
      <span className="text-xs uppercase tracking-wide text-cookie-dark/60">{label}</span>
      <span className="font-display text-xl font-semibold text-cookie-dark">{odds.toFixed(2)}</span>
    </button>
  )
}
