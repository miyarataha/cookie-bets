import { cn } from '../../lib/cn'

interface TeamLogoProps {
  name: string
  className?: string
}

const palette = [
  '#7B4B2A', // cookie-brown
  '#E0A92F', // cookie-gold
  '#3F8F5C', // win
  '#C0463C', // loss
  '#4A6FA5', // steel blue
  '#8456A8', // plum
  '#2F8C8C', // teal
  '#B5563C', // rust
]

function getInitials(name: string): string {
  const words = name.replace(/\./g, '').trim().split(/\s+/).filter(Boolean)
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase()
  }
  return (words[0][0] + words[1][0]).toUpperCase()
}

function getColor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % palette.length
  }
  return palette[Math.abs(hash) % palette.length]
}

export function TeamLogo({ name, className }: TeamLogoProps) {
  return (
    <span
      className={cn(
        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-semibold text-cookie-cream',
        className,
      )}
      style={{ backgroundColor: getColor(name) }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  )
}
