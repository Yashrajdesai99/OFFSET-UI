import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import {
  WovenCloth,
  WOVEN_CLOTH_VARIANTS,
  type WovenClothVariant,
} from '@/shaders/woven-cloth/WovenCloth'
import '@/shaders/threeui.css'

const VARIANT_LABELS: Record<WovenClothVariant, string> = {
  'woven-cloth': 'Woven Cloth',
  iridescent: 'Iridescent Silk',
  atelier: 'Atelier Flag',
  washi: 'Washi Noren',
}

const DEFAULTS = {
  variant: 'woven-cloth' as WovenClothVariant,
  hue: 0,
  saturation: 1.0,
  brightness: 1.0,
}

/**
 * Interactive stage host for ThreeUI's WovenCloth Three.js r160 Verlet cloth component.
 * Defaults to the exact configured props (`hue={0}`, `saturation={1.00}`, `brightness={1.00}`).
 */
export function WovenClothShowcase() {
  const [variant, setVariant] = useState<WovenClothVariant>(DEFAULTS.variant)
  const [hue, setHue] = useState(DEFAULTS.hue)
  const [saturation, setSaturation] = useState(DEFAULTS.saturation)
  const [brightness, setBrightness] = useState(DEFAULTS.brightness)
  const [showControls, setShowControls] = useState(true)

  const handleReset = () => {
    setVariant(DEFAULTS.variant)
    setHue(DEFAULTS.hue)
    setSaturation(DEFAULTS.saturation)
    setBrightness(DEFAULTS.brightness)
  }

  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <WovenCloth
          variant={variant}
          hue={hue}
          saturation={saturation}
          brightness={brightness}
        />
      </div>

      <div className="rounded-xl border border-hairline bg-surface/90 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 pr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              <SlidersHorizontal className="h-3 w-3 text-[#5227FF]" />
              Textile
            </span>
            {WOVEN_CLOTH_VARIANTS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setVariant(id)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  variant === id
                    ? 'border-[#5227FF] bg-[#5227FF]/15 text-primary'
                    : 'border-hairline bg-canvas/50 text-secondary hover:text-primary'
                }`}
              >
                {VARIANT_LABELS[id]}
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
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        {showControls && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-hairline pt-3 sm:grid-cols-3">
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Hue</span>
                <span className="text-primary">{hue}deg</span>
              </span>
              <input
                type="range"
                min={-180}
                max={180}
                step={5}
                value={hue}
                onChange={(e) => setHue(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Saturation</span>
                <span className="text-primary">{saturation.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={2}
                step={0.05}
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Brightness</span>
                <span className="text-primary">{brightness.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0.35}
                max={1.65}
                step={0.05}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
          </div>
        )}
      </div>
    </div>
  )
}

export default WovenClothShowcase
