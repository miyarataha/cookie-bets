interface CookieIconProps {
  className?: string
}

export function CookieIcon({ className }: CookieIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#C9956A" />
      <circle cx="20" cy="22" r="4" fill="#3B2418" />
      <circle cx="38" cy="18" r="3.5" fill="#3B2418" />
      <circle cx="46" cy="32" r="4" fill="#3B2418" />
      <circle cx="34" cy="40" r="3.5" fill="#3B2418" />
      <circle cx="20" cy="42" r="3" fill="#3B2418" />
      <circle cx="44" cy="46" r="3" fill="#3B2418" />
    </svg>
  )
}
