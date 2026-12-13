import { MousePointer2, Sparkles } from 'lucide-react'
import { GetStartedButton } from '@/shaders/get-started-button/GetStartedButton'
import '@/shaders/threeui.css'

/**
 * Interactive stage host for ThreeUI's GetStartedButton WebGL 2 component.
 * Renders the exact configured `<div className="shader-frame"><GetStartedButton /></div>`.
 */
export function GetStartedButtonShowcase() {
  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <GetStartedButton />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface/90 px-3.5 py-2.5 text-[11px] text-secondary">
        <span className="inline-flex items-center gap-1.5">
          <MousePointer2 className="h-3.5 w-3.5 text-[#5227FF]" />
          Move your pointer across the liquid-chrome surface to draw fading WebGL2 light scratches and tilt the crystal knob.
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
          <Sparkles className="h-3 w-3 text-[#5227FF]" /> WebGL 2 FBO + Embedded Geist Mono
        </span>
      </div>
    </div>
  )
}

export default GetStartedButtonShowcase
