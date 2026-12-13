import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import {
  SparkBadge,
  SPARK_BADGE_DEFAULTS,
  type SparkBadgeVariant,
} from '@/shaders/spark-badge/SparkBadge'
import '@/shaders/threeui.css'

const VARIANTS: Array<{ id: SparkBadgeVariant; label: string }> = [
  { id: 'badge', label: 'Badge' },
  { id: 'browser', label: 'Browser' },
  { id: 'iphone', label: 'iPhone' },
  { id: 'studio-display', label: 'Studio Display' },
]

interface ControlSpec {
  key: keyof typeof SPARK_BADGE_DEFAULTS
  label: string
  min: number
  max: number
  step: number
}

const CONTROL_SPECS: ControlSpec[] = [
  { key: 'speed', label: 'Speed', min: 0, max: 2, step: 0.05 },
  { key: 'particleAmount', label: 'Particle Amount', min: 0.35, max: 1.4, step: 0.05 },
  { key: 'rainAmount', label: 'Rain Amount', min: 0, max: 1.5, step: 0.05 },
  { key: 'turbulence', label: 'Turbulence', min: 0, max: 2, step: 0.05 },
  { key: 'spread', label: 'Spread', min: 0.5, max: 1.75, step: 0.05 },
]

/**
 * Interactive stage host for ThreeUI's SparkBadge Canvas 2D component.
 * Mounts the exact configured default (`variant="badge"`, all controls at 1.00)
 * and forwards live uniform changes via `<SparkBadge />` postMessage controls.
 */
export function SparkBadgeShowcase() {
  const [variant, setVariant] = useState<SparkBadgeVariant>('badge')
  const [controls, setControls] = useState({ ...SPARK_BADGE_DEFAULTS })
  const [showControls, setShowControls] = useState(true)

  const handleReset = () => {
    setVariant('badge')
    setControls({ ...SPARK_BADGE_DEFAULTS })
  }

  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <SparkBadge
          variant={variant}
          speed={controls.speed}
          particleAmount={controls.particleAmount}
          rainAmount={controls.rainAmount}
          turbulence={controls.turbulence}
          spread={controls.spread}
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
              <RotateCcw className="h-3 w-3" /> Reset 1.00
            </button>
          </div>
        </div>

        {showControls && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-hairline pt-3 sm:grid-cols-2 lg:grid-cols-5">
            {CONTROL_SPECS.map((spec) => (
              <label key={spec.key} className="space-y-1 text-[11px]">
                <span className="flex items-center justify-between font-mono text-secondary">
                  <span>{spec.label}</span>
                  <span className="text-primary">{controls[spec.key].toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={spec.min}
                  max={spec.max}
                  step={spec.step}
                  value={controls[spec.key]}
                  onChange={(e) =>
                    setControls((prev) => ({
                      ...prev,
                      [spec.key]: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#5227FF]"
                />
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SparkBadgeShowcase
