import { useCallback, useRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface SpotlightPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  spotlightColor?: string
  borderSpotlightColor?: string
  hoverLift?: boolean
}

/**
 * Interactive cursor-tracking spotlight surface with specular top edge
 * and perimeter border illumination for tactile Linear / Raycast depth.
 */
export function SpotlightPanel({
  children,
  className,
  spotlightColor = 'rgba(0, 56, 255, 0.14)',
  borderSpotlightColor = 'rgba(117, 184, 255, 0.36)',
  hoverLift = false,
  ...rest
}: SpotlightPanelProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        'atelier-panel group/spot relative overflow-hidden rounded-[4px] border border-hairline bg-surface transition-[border-color,transform,box-shadow] duration-200 hover:border-strong',
        hoverLift && 'hover:-translate-y-0.5',
        className
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[4px] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          padding: '1px',
          background: `radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), ${borderSpotlightColor}, transparent 65%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div className="relative z-10 flex h-full w-full flex-col">{children}</div>
    </div>
  )
}
