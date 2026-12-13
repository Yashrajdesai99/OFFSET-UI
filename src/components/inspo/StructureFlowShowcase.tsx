import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { StructureFlowCollection } from '@/shaders/structure-flow/StructureFlowCollection'
import { STRUCTURE_FLOW_DEFAULTS } from '@/shaders/structure-flow/structureFlowRenderer'
import '@/shaders/threeui.css'

/**
 * Interactive stage host for ThreeUI's StructureFlowCollection component.
 * Defaults to the exact configured props (`variant="structure-flow"`, `speed={1.00}`,
 * `pointSize={0.080}`, `opacity={0.40}`, `maskStart={0.20}`, `maskSolid={0.50}`).
 */
export function StructureFlowShowcase() {
  const [speed, setSpeed] = useState(STRUCTURE_FLOW_DEFAULTS.speed)
  const [pointSize, setPointSize] = useState(STRUCTURE_FLOW_DEFAULTS.pointSize)
  const [opacity, setOpacity] = useState(STRUCTURE_FLOW_DEFAULTS.opacity)
  const [maskStart, setMaskStart] = useState(STRUCTURE_FLOW_DEFAULTS.maskStart)
  const [maskSolid, setMaskSolid] = useState(STRUCTURE_FLOW_DEFAULTS.maskSolid)
  const [showControls, setShowControls] = useState(true)

  const handleReset = () => {
    setSpeed(STRUCTURE_FLOW_DEFAULTS.speed)
    setPointSize(STRUCTURE_FLOW_DEFAULTS.pointSize)
    setOpacity(STRUCTURE_FLOW_DEFAULTS.opacity)
    setMaskStart(STRUCTURE_FLOW_DEFAULTS.maskStart)
    setMaskSolid(STRUCTURE_FLOW_DEFAULTS.maskSolid)
  }

  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <StructureFlowCollection
          variant="structure-flow"
          speed={speed}
          pointSize={pointSize}
          opacity={opacity}
          maskStart={maskStart}
          maskSolid={maskSolid}
        />
      </div>

      <div className="rounded-xl border border-hairline bg-surface/90 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              <SlidersHorizontal className="h-3 w-3 text-[#5227FF]" />
              Variant: structure-flow (15,000 additive particles)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowControls((v) => !v)}
              className="rounded-lg border border-hairline px-2.5 py-1 text-[11px] text-secondary hover:text-primary"
            >
              {showControls ? 'Hide Props' : 'Tune Props'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-hairline px-2.5 py-1 text-[11px] text-secondary hover:text-primary"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        {showControls && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-hairline pt-3 sm:grid-cols-2 lg:grid-cols-5">
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Speed</span>
                <span className="text-primary">{speed.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={4}
                step={0.05}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Point Size</span>
                <span className="text-primary">{pointSize.toFixed(3)}</span>
              </span>
              <input
                type="range"
                min={0.02}
                max={0.25}
                step={0.005}
                value={pointSize}
                onChange={(e) => setPointSize(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Opacity</span>
                <span className="text-primary">{opacity.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0.05}
                max={1.0}
                step={0.05}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Mask Start</span>
                <span className="text-primary">{maskStart.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={0.45}
                step={0.02}
                value={maskStart}
                onChange={(e) => setMaskStart(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Mask Solid</span>
                <span className="text-primary">{maskSolid.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0.2}
                max={1.0}
                step={0.05}
                value={maskSolid}
                onChange={(e) => setMaskSolid(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
          </div>
        )}
      </div>
    </div>
  )
}

export default StructureFlowShowcase
