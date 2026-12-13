import { BookMarked, Sparkles } from 'lucide-react'
import { BookshelfScene } from '@/shaders/bookshelf/BookshelfScene'
import '@/shaders/threeui.css'

/**
 * Interactive stage host for ThreeUI's BookshelfScene Three.js r165 3D collection.
 * Renders the exact configured `<div className="shader-frame"><BookshelfScene /></div>`.
 */
export function BookshelfShowcase() {
  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <BookshelfScene />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface/90 px-3.5 py-2.5 text-[11px] text-secondary">
        <span className="inline-flex items-center gap-1.5">
          <BookMarked className="h-3.5 w-3.5 text-[#5227FF]" />
          Click any of the 7 volumes to pull out, inspect, open covers, and turn pages directly in 3D, or drag to orbit the shelf.
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
          <Sparkles className="h-3 w-3 text-[#5227FF]" /> Three.js r165 + RoomEnvironment
        </span>
      </div>
    </div>
  )
}

export default BookshelfShowcase
