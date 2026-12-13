import { CuratedResource } from '../types/registry'

/**
 * Renders an authentic miniature visual UI thumbnail for each curated site
 * so the BestSaaSWebDesigns-style masonry grid feels like a true visual gallery.
 */
export function CuratedVisualThumbnail({ resource, index }: { resource: CuratedResource; index: number }) {
  const accent = resource.accent
  const variant = index % 4

  // Specific iconic visual thumbnails for flagship domains
  if (resource.domain.includes('footer.design')) {
    return (
      <div className="flex h-full w-full flex-col justify-end bg-zinc-950 p-5 text-white">
        <div className="rounded-xl border border-white/10 bg-zinc-900/90 p-4">
          <div className="grid grid-cols-4 gap-3 text-[9px] text-zinc-400">
            <div>
              <p className="font-bold text-white">Footer</p>
              <div className="mt-2 h-1.5 w-10 rounded bg-white/15" />
            </div>
            {['Product', 'Company', 'Legal'].map((col) => (
              <div key={col} className="space-y-1.5">
                <p className="font-medium text-zinc-200">{col}</p>
                <div className="h-1 w-10 rounded bg-white/15" />
                <div className="h-1 w-8 rounded bg-white/10" />
                <div className="h-1 w-9 rounded bg-white/10" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[8px] text-zinc-500">
            <span>© 2026 Studio</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-zinc-300">All systems operational</span>
          </div>
        </div>
      </div>
    )
  }

  if (resource.domain.includes('cta.gallery')) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-fuchsia-950/50 p-6">
        <div className="w-full rounded-2xl border border-white/15 bg-white/5 p-5 text-center backdrop-blur">
          <span className="rounded-full bg-pink-500/20 px-2.5 py-0.5 text-[9px] font-semibold text-pink-300">
            READY TO SHIP
          </span>
          <div className="mx-auto mt-2.5 h-3 w-36 rounded bg-white/85" />
          <div className="mx-auto mt-1.5 h-2 w-24 rounded bg-white/30" />
          <div className="mt-4 flex justify-center gap-2">
            <span className="rounded-full bg-white px-3.5 py-1 text-[10px] font-semibold text-zinc-950">
              Start free
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] text-white">
              Book demo
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (resource.category === 'Icons & Logos') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-5">
        <div className="flex items-center justify-between text-[10px] text-zinc-400">
          <span className="font-mono">{resource.name}</span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-zinc-200">SVG</span>
        </div>
        <div className="grid grid-cols-4 gap-2.5 my-auto">
          {[
            'M12 3l9 16H3L12 3z',
            'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z',
            'M4 4h16v16H4z',
            'M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z',
            'M12 2v20M2 12h20',
            'M5 12h14M12 5l7 7-7 7',
            'M4 7h16M4 12h16M4 17h10',
            'M12 3c5 4 7 8 7 11a7 7 0 1 1-14 0c0-3 2-7 7-11z',
          ].map((d, i) => (
            <div
              key={i}
              className="flex aspect-square items-center justify-center rounded-xl border border-white/10 bg-zinc-900"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke={i % 2 === 0 ? accent : '#e4e4e7'} strokeWidth="1.8">
                <path d={d} />
              </svg>
            </div>
          ))}
        </div>
        <div className="h-1.5 w-20 rounded bg-white/10" />
      </div>
    )
  }

  if (resource.category === 'AI UI & Agents') {
    return (
      <div
        className="flex h-full w-full flex-col justify-between p-5"
        style={{ background: `radial-gradient(circle at 80% 15%, ${accent}38, #09090b 70%)` }}
      >
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full" style={{ background: `conic-gradient(${accent}, #06b6d4, ${accent})` }} />
          <span className="font-mono text-[10px] text-zinc-300">{resource.domain}</span>
        </div>

        <div className="space-y-2 my-auto">
          <div className="ml-auto w-3/4 rounded-xl rounded-br-xs bg-white/10 px-3 py-2 text-[10px] text-zinc-200">
            Generate a 60fps pricing bento grid
          </div>
          <div className="w-4/5 rounded-xl rounded-bl-xs border border-white/15 bg-zinc-900/90 px-3 py-2 text-[10px] text-zinc-300">
            <div className="mb-1 flex items-center gap-1.5 text-[9px]" style={{ color: accent }}>
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
              Agent Reasoning · 14ms
            </div>
            Built responsive grid with hover spotlight tokens.
          </div>
        </div>

        <div className="flex items-center justify-between rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-[10px] text-zinc-400">
          <span>Type a prompt...</span>
          <span className="rounded-full px-2 py-0.5 text-[9px] font-medium text-white" style={{ backgroundColor: accent }}>
            Run
          </span>
        </div>
      </div>
    )
  }

  if (resource.category === 'Motion & 60fps') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-950 p-5"
        style={{ background: `radial-gradient(circle at 30% 20%, ${accent}30, #09090b 65%)` }}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[9px] text-zinc-300">
            60 FPS · MOTION
          </span>
          <span className="font-mono text-[9px] text-zinc-400">cubic-bezier(0.22,1,0.36,1)</span>
        </div>

        <div className="my-auto flex items-center justify-center">
          <div className="relative flex h-24 w-44 items-center justify-center rounded-2xl border border-white/15 bg-zinc-900/80 shadow-2xl">
            <div
              className="absolute -inset-px rounded-2xl opacity-50 blur-sm"
              style={{ background: `linear-gradient(120deg, ${accent}, transparent, #38bdf8)` }}
            />
            <div className="relative flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-white">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
              {resource.name}
            </div>
          </div>
        </div>

        <div className="flex items-end gap-1 h-5">
          {[35, 60, 90, 50, 80, 100, 65, 45, 75, 55, 85, 40].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm opacity-75"
              style={{ height: `${h}%`, backgroundColor: i % 3 === 0 ? accent : '#3f3f46' }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (resource.category === 'Prompts & Tools') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0b0b10] p-5 font-mono">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-[10px] text-zinc-500">{resource.domain}</span>
        </div>
        <div className="my-auto rounded-xl border border-white/10 bg-zinc-900/90 p-3.5 text-[10px] leading-relaxed text-zinc-300">
          <span style={{ color: accent }}>&gt; prompt:</span> Build a precision SaaS hero with
          hairline 1px borders, tight -0.03em tracking, and smooth spring tabs.
        </div>
        <div className="flex items-center justify-between text-[10px] text-zinc-500">
          <span>{resource.name}</span>
          <span className="rounded bg-white/10 px-2 py-0.5 text-zinc-200">Copy</span>
        </div>
      </div>
    )
  }

  // UI Libraries & SaaS Landing visual wireframes
  if (variant === 0) {
    return (
      <div
        className="flex h-full w-full flex-col justify-between p-5"
        style={{ background: `linear-gradient(155deg, ${accent}18, #ffffff 45%, #f4f4f5 100%)` }}
      >
        <div className="flex items-center justify-between">
          <span className="h-2.5 w-16 rounded-full bg-zinc-900/80" />
          <div className="flex gap-1.5">
            <span className="h-2 w-8 rounded-full bg-zinc-300" />
            <span className="h-2 w-8 rounded-full bg-zinc-300" />
          </div>
        </div>
        <div className="my-auto space-y-2 text-center">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[9px] font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {resource.badge || resource.category}
          </span>
          <p className="font-display text-base font-bold text-zinc-950">{resource.name}</p>
          <div className="mx-auto h-2 w-40 rounded bg-zinc-300" />
          <div className="mx-auto mt-2 grid max-w-[200px] grid-cols-3 gap-1.5 pt-2">
            <div className="h-10 rounded-lg border border-zinc-200 bg-white shadow-xs" />
            <div className="h-10 rounded-lg border border-zinc-200 bg-white shadow-xs" />
            <div className="h-10 rounded-lg border border-zinc-200 bg-white shadow-xs" />
          </div>
        </div>
        <div className="h-1.5 w-24 rounded bg-zinc-300" />
      </div>
    )
  }

  if (variant === 1) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-tight">{resource.name}</span>
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
        </div>
        <div className="my-auto grid grid-cols-2 gap-2">
          <div className="col-span-2 rounded-xl border border-white/10 bg-zinc-900 p-3">
            <div className="h-2 w-20 rounded bg-white/70" />
            <div className="mt-1.5 h-1.5 w-32 rounded bg-white/25" />
          </div>
          <div className="h-16 rounded-xl border border-white/10 bg-zinc-900 p-2.5">
            <div className="h-4 w-4 rounded-md" style={{ backgroundColor: `${accent}55` }} />
            <div className="mt-2 h-1.5 w-14 rounded bg-white/40" />
          </div>
          <div className="h-16 rounded-xl border border-white/10 bg-zinc-900 p-2.5">
            <div className="h-4 w-4 rounded-md bg-white/15" />
            <div className="mt-2 h-1.5 w-12 rounded bg-white/40" />
          </div>
        </div>
        <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
          <span>{resource.highlights[0]}</span>
          <span>{resource.domain}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex h-full w-full flex-col justify-between p-5"
      style={{ background: `radial-gradient(circle at 20% 80%, ${accent}25, #ffffff 70%)` }}
    >
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-lg text-[10px] font-bold text-white flex items-center justify-center" style={{ backgroundColor: accent }}>
          {resource.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-xs font-bold text-zinc-950">{resource.name}</p>
          <p className="text-[10px] text-zinc-500">{resource.category}</p>
        </div>
      </div>
      <div className="my-auto rounded-xl border border-zinc-200/80 bg-white/90 p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-24 rounded bg-zinc-900" />
          <div className="h-4 w-12 rounded-full" style={{ backgroundColor: `${accent}25` }} />
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-zinc-200" />
          <div className="h-1.5 w-4/5 rounded bg-zinc-200" />
        </div>
      </div>
      <div className="flex gap-1.5">
        {resource.highlights.slice(0, 2).map((h) => (
          <span key={h} className="rounded-full bg-zinc-900/5 px-2 py-0.5 text-[9px] font-medium text-zinc-700">
            {h}
          </span>
        ))}
      </div>
    </div>
  )
}
