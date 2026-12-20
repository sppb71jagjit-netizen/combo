import { cn } from '@/lib/utils'

export function ComboMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn('size-10', className)} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="12" fill="#1E40AF" />
      <path d="M11 19 24 13l13 6-13 6-13-6Z" fill="#3B5FD0" />
      <path d="M11 19v13l13 6V25L11 19Z" fill="#ffffff" />
      <path d="M37 19v13l-13 6V25l13-6Z" fill="#DBE4FB" />
      <path d="M17.5 16 30.5 22v4" stroke="#1E40AF" strokeWidth="1.6" fill="none" />
      <path d="M27 21.5 21 31h4.2l-2.2 8 7.5-10.5h-4.3L28.6 21.5Z" fill="#F97316" stroke="#ffffff" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}

export function ComboLogo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <ComboMark />
      <span className="flex flex-col leading-none">
        <span className={cn('font-heading text-xl font-extrabold tracking-tight', light ? 'text-primary-foreground' : 'text-primary')}>
          COMBO <span className="text-accent">APP</span>
        </span>
        <span className={cn('text-[11px] font-medium', light ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
          by ComboKart
        </span>
      </span>
    </span>
  )
}
