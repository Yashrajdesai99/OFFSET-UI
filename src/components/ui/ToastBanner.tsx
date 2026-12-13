import { AnimatePresence, motion } from 'motion/react'
import { Check, Sparkles } from 'lucide-react'

export interface ToastNotice {
  id: number
  title: string
  detail?: string
}

export function ToastBanner({ notice }: { notice: ToastNotice | null }) {
  return (
    <div className="pointer-events-none fixed right-5 bottom-5 z-[110] flex flex-col items-end gap-2">
      <AnimatePresence mode="wait">
        {notice && (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="macos-glass pointer-events-auto flex items-center gap-3 rounded-[4px] border border-strong px-4 py-2.5 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.85)]"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <div className="pr-1 text-left">
              <p className="text-xs font-medium text-primary">{notice.title}</p>
              {notice.detail && (
                <p className="max-w-[260px] truncate font-mono text-[10px] text-secondary">
                  {notice.detail}
                </p>
              )}
            </div>
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
