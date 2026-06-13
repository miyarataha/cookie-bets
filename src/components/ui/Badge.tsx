import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type BadgeVariant = 'neutral' | 'gold' | 'win' | 'loss' | 'brown'

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-cookie-tan/20 text-cookie-dark',
  gold: 'bg-cookie-gold/20 text-cookie-dark',
  win: 'bg-win/10 text-win',
  loss: 'bg-loss/10 text-loss',
  brown: 'bg-cookie-brown text-cookie-cream',
}

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
}

export function Badge({ variant = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
