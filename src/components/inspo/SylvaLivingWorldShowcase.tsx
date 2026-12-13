import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import {
  SylvaLivingWorldScene,
  SYLVA_LIVING_WORLD_VARIANTS,
  type SylvaLivingWorldVariant,
} from '@/shaders/sylva-living-world/SylvaLivingWorldScene'
import '@/shaders/threeui.css'

const VARIANT_LABELS: Record<SylvaLivingWorldVariant, string> = {
  'living-green': 'Living Green',
  'sakura-sunset': 'Sakura Sunset',
  'maple-autumn': 'Maple Autumn',
  'sequoia-mist': 'Sequoia Mist',
}

/**
 * Interactive stage host for ThreeUI's SylvaLivingWorldScene component.
 * Defaults to the exact configured `variant="living-green"` inside `.shader-frame`.
 */
export function SylvaLivingWorldShowcase() {
  const [variant, setVariant] = useState<SylvaLivingWorldVariant>('living-green')

  return (
    <div className="w-full space-y-3">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <SylvaLivingWorldScene variant={variant} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface/90 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 pr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            <SlidersHorizontal className="h-3 w-3 text-[#5227FF]" />
            Season / Biome
          </span>
          {SYLVA_LIVING_WORLD_VARIANTS.map((id) => (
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

        <button
          type="button"
          onClick={() => setVariant('living-green')}
          className="inline-flex items-center gap-1 rounded-lg border border-hairline px-2.5 py-1 text-[11px] text-secondary hover:text-primary"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>
    </div>
  )
}

export default SylvaLivingWorldShowcase
