import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import {
  LiquidMetalButton,
  type LiquidMetalButtonVariant,
} from '@/shaders/liquid-metal-button/LiquidMetalButton'
import '@/shaders/threeui.css'

const VARIANTS: Array<{ id: LiquidMetalButtonVariant; label: string }> = [
  { id: 'play', label: 'Play Circle' },
  { id: 'circle', label: 'Circle (+)' },
  { id: 'pill', label: 'Pill' },
]

const DEFAULTS = {
  variant: 'play' as LiquidMetalButtonVariant,
  rendering: 'colored' as 'colored' | 'monotone',
  diameter: 88,
  strokeWidth: 3.0,
  text: 'Play',
}

/**
 * Interactive stage host for ThreeUI's LiquidMetalButton WebGL 2 component.
 * Defaults to the exact configured Play Circle usage (`variant="play"`,
 * `rendering="colored"`, `diameter={88}`, `strokeWidth={3.0}`, `text="Play"`).
 */
export function LiquidMetalButtonShowcase() {
  const [variant, setVariant] = useState<LiquidMetalButtonVariant>(DEFAULTS.variant)
  const [rendering, setRendering] = useState<'colored' | 'monotone'>(DEFAULTS.rendering)
  const [diameter, setDiameter] = useState(DEFAULTS.diameter)
  const [strokeWidth, setStrokeWidth] = useState(DEFAULTS.strokeWidth)
  const [text, setText] = useState(DEFAULTS.text)
  const [clicks, setClicks] = useState(0)
  const [showControls, setShowControls] = useState(true)

  const handleReset = () => {
    setVariant(DEFAULTS.variant)
    setRendering(DEFAULTS.rendering)
    setDiameter(DEFAULTS.diameter)
    setStrokeWidth(DEFAULTS.strokeWidth)
    setText(DEFAULTS.text)
    setClicks(0)
  }

  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <LiquidMetalButton
          variant={variant}
          rendering={rendering}
          diameter={diameter}
          strokeWidth={strokeWidth}
          text={text}
          onClick={() => setClicks((c) => c + 1)}
        />
      </div>

      <div className="rounded-xl border border-hairline bg-surface/90 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 pr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              <SlidersHorizontal className="h-3 w-3 text-[#5227FF]" />
              Variant
            </span>
            {VARIANTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setVariant(item.id)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  variant === item.id
                    ? 'border-[#5227FF] bg-[#5227FF]/15 text-primary'
                    : 'border-hairline bg-canvas/50 text-secondary hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
            {clicks > 0 && (
              <span className="rounded-full bg-[#5227FF]/15 px-2 py-0.5 font-mono text-[10px] text-primary">
                Activated {clicks}×
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-lg border border-hairline">
              {(['colored', 'monotone'] as const).map((finish) => (
                <button
                  key={finish}
                  type="button"
                  onClick={() => setRendering(finish)}
                  className={`px-2.5 py-1 text-[11px] capitalize transition-colors ${
                    rendering === finish
                      ? 'bg-[#5227FF] font-semibold text-white'
                      : 'bg-canvas/50 text-secondary hover:text-primary'
                  }`}
                >
                  {finish}
                </button>
              ))}
            </div>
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
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-hairline pt-3 sm:grid-cols-3">
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Diameter</span>
                <span className="text-primary">{diameter}px</span>
              </span>
              <input
                type="range"
                min={72}
                max={160}
                step={2}
                value={diameter}
                onChange={(e) => setDiameter(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Stroke Width</span>
                <span className="text-primary">{strokeWidth.toFixed(1)}px</span>
              </span>
              <input
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Label / ARIA Text</span>
              </span>
              <input
                type="text"
                maxLength={24}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-primary focus:border-[#5227FF] focus:outline-none"
              />
            </label>
          </div>
        )}
      </div>
    </div>
  )
}

export default LiquidMetalButtonShowcase
