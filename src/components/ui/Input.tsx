import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Input({ label, id, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-cookie-dark">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'rounded-lg border border-cookie-tan/50 bg-white px-3 py-2 text-cookie-dark placeholder:text-cookie-dark/40 focus:outline-none focus:ring-2 focus:ring-cookie-gold/60',
          className,
        )}
        {...props}
      />
    </div>
  )
}
