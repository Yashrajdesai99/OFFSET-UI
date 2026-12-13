import { useState } from 'react'
import { CheckCircle2, Loader2, Moon, RotateCcw, Sun } from 'lucide-react'
import { Loading, Skeleton } from './SkeletonClean'

export function SkeletonCleanShowcase() {
  const [isLoading, setIsLoading] = useState(true)
  const [darkStage, setDarkStage] = useState(true)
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
      {/* Realistic Card Layout preserving exact row heights via `line` */}
      <div
        className={`w-full max-w-[460px] rounded-2xl border p-5 transition-colors ${
          darkStage
            ? 'border-white/10 bg-[#141418] shadow-xl'
            : 'border-black/10 bg-white shadow-sm'
        }`}
      >
        {isLoading ? (
          <Loading key={replayKey} label="Loading profile activity" className="space-y-4">
            <div className="flex items-center gap-3.5">
              <Skeleton width={44} height={44} radius="50%" />
              <div className="min-w-0 flex-1 space-y-1">
                <Skeleton width={140} height={12} line="20px" />
                <Skeleton width={210} height={10} line="18px" />
              </div>
              <Skeleton width={74} height={30} radius={999} />
            </div>

            <div className="space-y-1.5 pt-1">
              <Skeleton width="100%" height={11} line="20px" />
              <Skeleton width="86%" height={11} line="20px" />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <Skeleton width="100%" height={68} radius={10} />
              <Skeleton width="100%" height={68} radius={10} />
              <Skeleton width="100%" height={68} radius={10} />
            </div>
          </Loading>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-semibold text-indigo-400">
                MK
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="h-[20px] text-sm font-semibold leading-[20px]">Maren Kroll</div>
                <div
                  className={`h-[18px] text-xs leading-[18px] ${
                    darkStage ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  Design Systems · 14 active runs
                </div>
              </div>
              <span className="inline-flex h-[30px] items-center rounded-full bg-emerald-500/15 px-3 text-xs font-medium text-emerald-500">
                Synced
              </span>
            </div>

            <div className="space-y-1.5 pt-1 text-xs">
              <p className="h-[20px] leading-[20px]">
                Every skeleton line reserves exact `1lh` height so zero layout shift occurs.
              </p>
              <p
                className={`h-[20px] leading-[20px] ${
                  darkStage ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                Sheen sweeps in lockstep across all cells every 1.6s.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Latency', val: '18ms' },
                { label: 'Uptime', val: '99.98%' },
                { label: 'Builds', val: '1,240' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`flex h-[68px] flex-col justify-center rounded-[10px] border px-3 ${
                    darkStage
                      ? 'border-white/10 bg-white/5'
                      : 'border-black/10 bg-zinc-50'
                  }`}
                >
                  <span
                    className={`text-[10px] uppercase tracking-wider ${
                      darkStage ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    {stat.label}
                  </span>
                  <span className="mt-0.5 font-mono text-sm font-semibold">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div
        className={`mt-4 flex flex-wrap items-center justify-center gap-2 border-t pt-3 ${
          darkStage ? 'border-white/10' : 'border-black/10'
        }`}
      >
        <button
          type="button"
          onClick={() => setIsLoading((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            isLoading
              ? 'border-amber-400/40 bg-amber-500/15 text-amber-300'
              : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-400'
          }`}
        >
          {isLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5" />
          )}
          State: {isLoading ? 'Loading (aria-busy)' : 'Loaded Content'}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsLoading(true)
            setReplayKey((k) => k + 1)
          }}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            darkStage
              ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
              : 'border-black/10 bg-white text-zinc-800 shadow-2xs hover:bg-zinc-100'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay 150ms Fade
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
