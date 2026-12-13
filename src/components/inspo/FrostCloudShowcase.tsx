import { useState } from 'react'
import { Eye, EyeOff, Palette, Sparkles } from 'lucide-react'
import { FrostCloud } from './FrostCloud'
import { GlowCloud } from './GlowCloud'

export function FrostCloudShowcase({
  variant = 'frost',
}: {
  variant?: 'frost' | 'glow'
} = {}) {
  const [color, setColor] = useState<'blue' | 'orange'>(variant === 'glow' ? 'orange' : 'blue')
  const [background, setBackground] = useState(true)
  const [followPointer, setFollowPointer] = useState(true)

  const Cloud = variant === 'glow' ? GlowCloud : FrostCloud

  return (
    <div className="flex w-full flex-col items-center rounded-xl border border-white/10 bg-[#0d0d10] p-4 sm:p-6">
      <div className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 shadow-xl">
        <Cloud
          color={color}
          background={background}
          followPointer={followPointer}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-3">
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-zinc-300">
          Move pointer · Click to squish &amp; wink
        </span>

        <button
          type="button"
          onClick={() => setColor((c) => (c === 'blue' ? 'orange' : 'blue'))}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            color === 'orange'
              ? 'border-orange-400/40 bg-orange-500/15 text-orange-300'
              : 'border-sky-400/40 bg-sky-500/15 text-sky-300'
          }`}
        >
          <Palette className="h-3.5 w-3.5" />
          Sky: {color === 'blue' ? 'Blue' : 'Orange'}
        </button>

        <button
          type="button"
          onClick={() => setBackground((b) => !b)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            background
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Background: {background ? 'On' : 'Off'}
        </button>

        <button
          type="button"
          onClick={() => setFollowPointer((f) => !f)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            followPointer
              ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
          }`}
        >
          {followPointer ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          Follow Pointer: {followPointer ? 'On' : 'Off'}
        </button>
      </div>
    </div>
  )
}
