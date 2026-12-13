import { cn } from '../../lib/utils'

export function PreviewLoadingSkeleton({
  label = 'Initializing preview...',
  compact = false,
  className = '',
}: {
  label?: string
  compact?: boolean
  className?: string
}) {
  if (compact) {
    return (
      <div
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-2.5 p-4',
          className
        )}
      >
        <div className="rb-shimmer h-10 w-36 rounded-xl bg-elevated/80 border border-hairline" />
        <div className="rb-shimmer h-2.5 w-24 rounded-full bg-elevated/60" />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex min-h-[300px] w-full flex-col items-center justify-center gap-4 p-6',
        className
      )}
    >
      <div className="rb-shimmer h-16 w-64 rounded-2xl border border-hairline bg-elevated/80" />
      <div className="flex items-center gap-2">
        <div className="rb-shimmer h-3 w-28 rounded-full bg-elevated/60" />
        <div className="rb-shimmer h-3 w-16 rounded-full bg-elevated/60" />
      </div>
      <span className="font-mono text-[11px] text-muted">{label}</span>
    </div>
  )
}
