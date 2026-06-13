import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-cookie-tan/30 bg-white shadow-sm shadow-cookie-brown/5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
