import { BookOpen, Sparkles } from 'lucide-react'
import { AshenPress } from '@/shaders/ashen-press/AshenPress'
import '@/shaders/threeui.css'

/**
 * Interactive stage host for ThreeUI's AshenPress 3D shelf component.
 * Renders the exact configured `<div className="shader-frame"><AshenPress /></div>`.
 */
export function AshenPressShowcase() {
  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <AshenPress />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface/90 px-3.5 py-2.5 text-[11px] text-secondary">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5 text-[#5227FF]" />
          Hover volumes to inspect spines, click to pull out & reveal torn-paper plates, drag to orbit, or switch modes inside the shelf controls.
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
          <Sparkles className="h-3 w-3 text-[#5227FF]" /> Three.js r181 + GLSL + CanvasTexture
        </span>
      </div>
    </div>
  )
}

export default AshenPressShowcase
