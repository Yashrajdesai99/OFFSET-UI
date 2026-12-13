import { useState } from 'react'
import { Moon, RotateCcw, Sun } from 'lucide-react'
import { LogoCluster } from './LogoCluster'

export function LogoClusterShowcase() {
  const [darkStage, setDarkStage] = useState(false)
  const [replayKey, setReplayKey] = useState(0)

  return (
    <div
      data-theme={darkStage ? 'dark' : undefined}
      className={`flex w-full flex-col items-center rounded-xl border p-6 transition-colors duration-200 ${
        darkStage
          ? 'border-white/10 bg-[#0d0d10] text-zinc-100'
          : 'border-[#e6e6e6] bg-[#f8fafc] text-[#171717]'
      }`}
    >
      <div className="flex w-full max-w-[420px] items-center justify-center py-4">
        <LogoCluster key={replayKey} />
      </div>

      {/* Controls & Surface Switcher */}
      <div
        className={`mt-4 flex flex-wrap items-center justify-center gap-2 border-t pt-3 ${
          darkStage ? 'border-white/10' : 'border-black/10'
        }`}
      >
        <span
          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${
            darkStage
              ? 'border-white/10 bg-white/5 text-zinc-300'
              : 'border-black/10 bg-white text-zinc-700'
          }`}
        >
          7 Orbiting Logos · 48s Orbit
        </span>

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            darkStage
              ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
              : 'border-black/10 bg-white text-zinc-800 shadow-2xs hover:bg-zinc-100'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay Bounce
        </button>

        <button
          type="button"
          onClick={() => setDarkStage((d) => !d)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            darkStage
              ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
              : 'border-black/10 bg-white text-zinc-800 shadow-2xs hover:bg-zinc-100'
          }`}
        >
          {darkStage ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          Stage: {darkStage ? 'Dark' : 'Light'}
        </button>
      </div>
    </div>
  )
}
