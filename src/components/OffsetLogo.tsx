import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../lib/utils'

interface OffsetLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showSubtitle?: boolean
  variant?: 'default' | 'hero'
  className?: string
}

const SIZE_CONFIG = {
  sm: {
    icon: 18,
    textClass: 'text-sm',
    badgeClass: 'text-[9px] px-1 py-[1px]',
    gapClass: 'gap-2',
    subtitleClass: 'mt-0.5 text-[8.5px]',
  },
  md: {
    icon: 22,
    textClass: 'text-[17px]',
    badgeClass: 'text-[9.5px] px-1.5 py-[1.5px]',
    gapClass: 'gap-2.5',
    subtitleClass: 'mt-1 text-[9.5px]',
  },
  lg: {
    icon: 26,
    textClass: 'text-[22px]',
    badgeClass: 'text-[10.5px] px-1.5 py-[2px]',
    gapClass: 'gap-3',
    subtitleClass: 'mt-1 text-[10px]',
  },
} as const

export function OffsetLogo({
  size = 'md',
  showSubtitle = false,
  variant = 'default',
  className,
}: OffsetLogoProps) {
  const prefersReducedMotion = useReducedMotion()
  const cfg = SIZE_CONFIG[size]
  const isHero = variant === 'hero'

  return (
    <span className={cn('group inline-flex flex-col text-left select-none', className)}>
      <span className={cn('inline-flex items-center', cfg.gapClass)}>
        {/* Animated Offset Geometric Mark */}
        <motion.svg
          width={cfg.icon}
          height={cfg.icon}
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0 overflow-visible"
          initial={false}
          whileHover={prefersReducedMotion ? undefined : 'hover'}
        >
          {/* Back Offset Frame (Electric Cobalt) */}
          <motion.rect
            x="8"
            y="8"
            width="15"
            height="15"
            rx="2"
            stroke="#0038FF"
            strokeWidth="1.75"
            fill="#0038FF"
            fillOpacity="0.16"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: [8, 9.5, 8],
                    y: [8, 9.5, 8],
                  }
            }
            variants={{
              hover: {
                x: 10.5,
                y: 10.5,
                fillOpacity: 0.28,
                transition: { type: 'spring', stiffness: 420, damping: 24 },
              },
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Front Primary Frame */}
          <motion.rect
            x="4"
            y="4"
            width="15"
            height="15"
            rx="2"
            stroke={isHero ? '#F2F2F2' : 'currentColor'}
            strokeWidth="1.85"
            fill={isHero ? 'rgba(0, 0, 0, 0.55)' : 'var(--bg-canvas, #000000)'}
            fillOpacity="0.85"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: [4, 2.75, 4],
                    y: [4, 2.75, 4],
                  }
            }
            variants={{
              hover: {
                x: 2,
                y: 2,
                transition: { type: 'spring', stiffness: 420, damping: 24 },
              },
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Optical Core Node */}
          <motion.circle
            cx="11.5"
            cy="11.5"
            r="2.1"
            fill="#75B8FF"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1, 1.22, 1],
                    opacity: [0.85, 1, 0.85],
                  }
            }
            variants={{
              hover: {
                scale: 1.35,
                fill: '#FFFFFF',
                transition: { type: 'spring', stiffness: 460, damping: 22 },
              },
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '11.5px 11.5px' }}
          />
        </motion.svg>

        {/* Wordmark Lockup */}
        <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
          <span
            className={cn(
              'font-bold leading-none tracking-[-0.03em] transition-colors',
              cfg.textClass,
              isHero ? 'text-[#F2F2F2]' : 'text-primary'
            )}
            style={{ fontFamily: '"Encode Sans", sans-serif' }}
          >
            OFFSET
          </span>
          <motion.span
            className={cn(
              'rounded-[2px] border font-mono font-semibold leading-none tracking-[0.12em]',
              cfg.badgeClass,
              isHero
                ? 'border-[#0038FF]/60 bg-[#0038FF]/20 text-[#75B8FF]'
                : 'border-[#0038FF]/40 bg-[#0038FF]/12 text-[#0038FF] dark:border-[#0038FF]/60 dark:bg-[#0038FF]/20 dark:text-[#75B8FF]'
            )}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    borderColor: [
                      'rgba(0, 56, 255, 0.45)',
                      'rgba(117, 184, 255, 0.75)',
                      'rgba(0, 56, 255, 0.45)',
                    ],
                  }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            UI
          </motion.span>
        </span>
      </span>

      {showSubtitle && (
        <span
          className={cn(
            'whitespace-nowrap font-mono tracking-[0.15em]',
            cfg.subtitleClass,
            isHero ? 'text-[#8F999A]' : 'text-muted'
          )}
        >
          [ LIVING UI MATRIX ]
        </span>
      )}
    </span>
  )
}
