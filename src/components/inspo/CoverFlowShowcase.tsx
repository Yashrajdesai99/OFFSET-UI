import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { CoverFlow, type CoverFlowItem } from './CoverFlow'

const COVER_ITEMS: CoverFlowItem[] = [
  {
    id: 'solstice',
    title: 'Solaris 01',
    subtitle: 'Ambient Synthesis · 2026',
    cover: (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#f59e0b] via-[#ea580c] to-[#7c2d12] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest opacity-80">
          <span>Edition I</span>
          <span>44.1 kHz</span>
        </div>
        <div className="mx-auto h-28 w-28 rounded-full border border-white/40 bg-gradient-to-tr from-white/10 to-amber-200/70 shadow-[0_0_40px_rgba(254,215,170,0.45)]" />
        <div>
          <div className="text-lg font-bold tracking-tight">SOLARIS</div>
          <div className="text-[11px] opacity-80">Analog Resonance Study</div>
        </div>
      </div>
    ),
  },
  {
    id: 'cobalt',
    title: 'Azure Depth',
    subtitle: 'Spatial Interface · Vol. 2',
    cover: (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#0f172a] via-[#1e3a8a] to-[#0284c7] p-6 text-white">
        <span className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
          Field Study
        </span>
        <div className="mx-auto grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }).map((_, idx) => (
            <span
              key={idx}
              className="h-7 w-7 rounded-lg border border-white/25 bg-white/10 backdrop-blur-xs"
            />
          ))}
        </div>
        <div>
          <div className="text-lg font-bold tracking-tight">AZURE DEPTH</div>
          <div className="text-[11px] text-sky-200/80">Refraction Systems</div>
        </div>
      </div>
    ),
  },
  {
    id: 'monolith',
    title: 'Swiss Monolith',
    subtitle: 'Editorial Grid · Zurich',
    cover: (
      <div className="flex h-full w-full flex-col justify-between bg-[#141416] p-6 text-[#fafafa]">
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>NO. 03</span>
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
        </div>
        <div className="text-3xl font-extrabold leading-none tracking-tighter">
          MONO
          <br />
          LITH
        </div>
        <div className="h-1.5 w-full bg-gradient-to-r from-rose-500 via-rose-400 to-transparent" />
      </div>
    ),
  },
  {
    id: 'prism',
    title: 'Iridescent Core',
    subtitle: 'WebGL Shader Series · Active',
    cover: (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09090b] p-6 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-85"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(169,157,249,0.55), transparent 52%), radial-gradient(circle at 75% 70%, rgba(63,213,174,0.5), transparent 55%)',
          }}
        />
        <span className="relative z-10 font-mono text-[10px] tracking-widest text-zinc-300">
          SHADER // 04
        </span>
        <div className="relative z-10 mx-auto h-24 w-24 rotate-45 rounded-2xl border border-white/40 bg-white/10 shadow-2xl backdrop-blur-md" />
        <div className="relative z-10">
          <div className="text-lg font-bold tracking-tight">PRISM CORE</div>
          <div className="text-[11px] text-zinc-300">Sub-Pixel Field</div>
        </div>
      </div>
    ),
  },
  {
    id: 'meadow',
    title: 'Verdant Pulse',
    subtitle: 'Botanical Acoustics · LP',
    cover: (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#064e3b] via-[#047857] to-[#10b981] p-6 text-white">
        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-200">
          Organic Loop
        </span>
        <div className="mx-auto flex items-end gap-1.5 h-20">
          {[36, 62, 48, 76, 54, 68, 40].map((h, idx) => (
            <span
              key={idx}
              className="w-2.5 rounded-full bg-white/85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div>
          <div className="text-lg font-bold tracking-tight">VERDANT</div>
          <div className="text-[11px] text-emerald-100/80">Harmonic Suite</div>
        </div>
      </div>
    ),
  },
  {
    id: 'magenta',
    title: 'Velvet Horizon',
    subtitle: 'Synthwave Print · 2026',
    cover: (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-tr from-[#4c0519] via-[#be123c] to-[#f472b6] p-6 text-white">
        <span className="font-mono text-[10px] tracking-widest text-pink-200">ARCHIVE 06</span>
        <div className="mx-auto h-24 w-24 rounded-full border-4 border-white/40 bg-white/15" />
        <div>
          <div className="text-lg font-bold tracking-tight">VELVET</div>
          <div className="text-[11px] text-pink-100/80">Midnight Cut</div>
        </div>
      </div>
    ),
  },
  {
    id: 'obsidian',
    title: 'Obsidian Wave',
    subtitle: 'Minimalist System · 07',
    cover: (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#27272a] to-[#09090b] p-6 text-zinc-100">
        <span className="font-mono text-[10px] tracking-widest text-zinc-400">SYSTEM // 07</span>
        <div className="space-y-2">
          <div className="h-2 w-full rounded-full bg-white/25" />
          <div className="h-2 w-4/5 rounded-full bg-white/15" />
          <div className="h-2 w-3/5 rounded-full bg-white/10" />
        </div>
        <div>
          <div className="text-lg font-bold tracking-tight">OBSIDIAN</div>
          <div className="text-[11px] text-zinc-400">Spring Kinematics</div>
        </div>
      </div>
    ),
  },
]

export function CoverFlowShowcase() {
  const [activeIndex, setActiveIndex] = useState(3)
  const [reflection, setReflection] = useState(true)
  const [sound, setSound] = useState(false)
  const [angle, setAngle] = useState(50)
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null)

  return (
    <div
      data-theme="dark"
      className="flex w-full flex-col items-center rounded-xl border border-white/10 bg-[#0d0d10] p-4 sm:p-6"
    >
      <div className="w-full py-2">
        <CoverFlow
          items={COVER_ITEMS}
          index={activeIndex}
          onIndexChange={(idx) => setActiveIndex(idx)}
          onSelect={(item) => setSelectedTitle(item.title ?? String(item.id))}
          itemWidth={250}
          itemHeight={250}
          angle={angle}
          reflection={reflection}
          sound={sound}
          aria-label="3D Cover Flow Showcase"
        />
      </div>

      {/* Live Controls & Telemetry */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-3">
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-zinc-300">
          Front: {COVER_ITEMS[activeIndex]?.title} ({activeIndex + 1}/{COVER_ITEMS.length})
        </span>

        {selectedTitle && (
          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-[10px] text-indigo-300">
            Selected: {selectedTitle}
          </span>
        )}

        <button
          type="button"
          onClick={() => setReflection((v) => !v)}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            reflection
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
          }`}
        >
          Reflection: {reflection ? 'On' : 'Off'}
        </button>

        <button
          type="button"
          onClick={() => setSound((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            sound
              ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
          }`}
        >
          {sound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          Audio Tick: {sound ? 'On' : 'Off'}
        </button>

        <button
          type="button"
          onClick={() => setAngle((a) => (a === 50 ? 65 : a === 65 ? 35 : 50))}
          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300 transition hover:text-white cursor-pointer"
        >
          Angle: {angle}°
        </button>
      </div>
    </div>
  )
}
