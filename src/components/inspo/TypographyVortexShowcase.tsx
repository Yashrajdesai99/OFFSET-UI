import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import {
  TypographyVortexCanvas,
  TYPOGRAPHY_VORTEX_DEFAULTS,
} from '@/shaders/typography-vortex/TypographyVortexCanvas'
import '@/shaders/threeui.css'

const DEFAULTS = {
  mode: 'dark' as 'dark' | 'light',
  speed: 1.0,
  ringGrowth: 1.21,
  opacity: 1.0,
  dissolveRadius: 1.0,
  particleAmount: 1.0,
  suctionDuration: 920,
  phrase: TYPOGRAPHY_VORTEX_DEFAULTS.phrase as string,
}

/**
 * Interactive stage host for ThreeUI's TypographyVortexCanvas component.
 * Defaults to the exact configured props (`mode="dark"`, `speed={1.00}`,
 * `ringGrowth={1.21}`, `opacity={1.00}`, `dissolveRadius={1.00}`,
 * `particleAmount={1.00}`, `suctionDuration={920}`).
 */
export function TypographyVortexShowcase() {
  const [mode, setMode] = useState<'dark' | 'light'>(DEFAULTS.mode)
  const [speed, setSpeed] = useState(DEFAULTS.speed)
  const [ringGrowth, setRingGrowth] = useState(DEFAULTS.ringGrowth)
  const [opacity, setOpacity] = useState(DEFAULTS.opacity)
  const [dissolveRadius, setDissolveRadius] = useState(DEFAULTS.dissolveRadius)
  const [particleAmount, setParticleAmount] = useState(DEFAULTS.particleAmount)
  const [suctionDuration, setSuctionDuration] = useState(DEFAULTS.suctionDuration)
  const [phrase, setPhrase] = useState(DEFAULTS.phrase)
  const [showControls, setShowControls] = useState(true)

  const handleReset = () => {
    setMode(DEFAULTS.mode)
    setSpeed(DEFAULTS.speed)
    setRingGrowth(DEFAULTS.ringGrowth)
    setOpacity(DEFAULTS.opacity)
    setDissolveRadius(DEFAULTS.dissolveRadius)
    setParticleAmount(DEFAULTS.particleAmount)
    setSuctionDuration(DEFAULTS.suctionDuration)
    setPhrase(DEFAULTS.phrase)
  }

  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <TypographyVortexCanvas
          mode={mode}
          phrase={phrase}
          speed={speed}
          ringGrowth={ringGrowth}
          opacity={opacity}
          dissolveRadius={dissolveRadius}
          particleAmount={particleAmount}
          suctionDuration={suctionDuration}
        />
      </div>

      <div className="rounded-xl border border-hairline bg-surface/90 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              <SlidersHorizontal className="h-3 w-3 text-[#5227FF]" />
              Surface
            </span>
            <div className="flex overflow-hidden rounded-lg border border-hairline">
              {(['dark', 'light'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-2.5 py-1 text-[11px] capitalize transition-colors ${
                    mode === m
                      ? 'bg-[#5227FF] font-semibold text-white'
                      : 'bg-canvas/50 text-secondary hover:text-primary'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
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
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-hairline pt-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Speed</span>
                <span className="text-primary">{speed.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={2.5}
                step={0.05}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Ring Growth</span>
                <span className="text-primary">{ringGrowth.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0.8}
                max={1.6}
                step={0.01}
                value={ringGrowth}
                onChange={(e) => setRingGrowth(Number(e.target.value))}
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
                min={0.2}
                max={1.0}
                step={0.05}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Dissolve Radius</span>
                <span className="text-primary">{dissolveRadius.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0.3}
                max={2.0}
                step={0.05}
                value={dissolveRadius}
                onChange={(e) => setDissolveRadius(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Particle Amount</span>
                <span className="text-primary">{particleAmount.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={2.0}
                step={0.05}
                value={particleAmount}
                onChange={(e) => setParticleAmount(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px]">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Suction Duration</span>
                <span className="text-primary">{suctionDuration}ms</span>
              </span>
              <input
                type="range"
                min={300}
                max={1600}
                step={20}
                value={suctionDuration}
                onChange={(e) => setSuctionDuration(Number(e.target.value))}
                className="w-full accent-[#5227FF]"
              />
            </label>
            <label className="space-y-1 text-[11px] sm:col-span-2">
              <span className="flex items-center justify-between font-mono text-secondary">
                <span>Phrase</span>
              </span>
              <input
                type="text"
                maxLength={60}
                value={phrase}
                onChange={(e) => setPhrase(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-primary focus:border-[#5227FF] focus:outline-none"
              />
            </label>
          </div>
        )}
      </div>
    </div>
  )
}

export default TypographyVortexShowcase
