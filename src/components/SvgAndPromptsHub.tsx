import { useState } from 'react'
import { Check, Code2, Copy, Download, Heart, Search, Sparkles } from 'lucide-react'
import { ICON_ASSETS, PROMPT_TEMPLATES } from '../data/iconsAndPrompts'
import { cn, copyToClipboard } from '../lib/utils'

/* SVG & Brand Logo Directory (SVGL + NeatIcons exact layout) */
export function SvgStudioView({ embedded }: { embedded?: boolean }) {
  const [cat, setCat] = useState<'All' | 'Brand' | 'AI' | 'Motion' | 'UI'>('All')
  const [search, setSearch] = useState('')
  const [size, setSize] = useState(36)
  const [color, setColor] = useState('#09090b')
  const [favorites, setFavorites] = useState<string[]>(['icon-kinetix', 'icon-orbit-ai'])
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const filtered = ICON_ASSETS.filter(
    (item) =>
      (cat === 'All' || item.category === cat) &&
      (!search.trim() ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())))
  )

  const toggleFav = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const handleCopySvg = async (id: string, svg: string, asTsx: boolean) => {
    const payload = asTsx
      ? `export function CustomIcon() {\n  return (\n    ${svg.replace('<svg ', `<svg width={${size}} height={${size}} className="shrink-0" `)}\n  )\n}`
      : svg.replace('currentColor', color)
    await copyToClipboard(payload)
    setCopiedKey(`${id}-${asTsx ? 'tsx' : 'svg'}`)
    setTimeout(() => setCopiedKey(null), 1500)
  }

  const handleDownloadSvg = (name: string, svg: string) => {
    const blob = new Blob([svg.replace('currentColor', color)], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${name.toLowerCase().replace(/\s+/g, '-')}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className={cn(embedded ? 'pt-6' : 'mx-auto max-w-7xl px-4 py-8 sm:px-6')}>
      {/* SVGL Header + Controls */}
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-xl font-bold text-primary">
              SVG &amp; Brand Vector Directory
            </h2>
            <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-secondary">
              {filtered.length} logos
            </span>
          </div>
          <p className="mt-1 text-xs text-secondary">
            Inspired by svgl.app &amp; neaticons.com — 1-click copy SVG, copy React TSX, or download.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-hairline bg-surface px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-muted">Size</span>
            <input
              type="range"
              min={24}
              max={52}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-20 accent-[#0055FF]"
            />
            <span className="w-8 font-mono text-[11px] text-primary">{size}px</span>
          </div>

          <div className="h-4 w-px bg-border-hairline" />

          <div className="flex items-center gap-1.5">
            {['#09090b', '#0055FF', '#6366f1', '#10b981', '#fafafa'].map((swatch) => (
              <button
                key={swatch}
                type="button"
                onClick={() => setColor(swatch)}
                aria-label={`Select color ${swatch}`}
                style={{ backgroundColor: swatch }}
                className={cn(
                  'h-4.5 w-4.5 rounded-full border transition-transform cursor-pointer',
                  color === swatch ? 'scale-115 ring-2 ring-[#0055FF]' : 'border-hairline'
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Brand', 'AI', 'Motion', 'UI'] as const).map((c) => {
            const count =
              c === 'All'
                ? ICON_ASSETS.length
                : ICON_ASSETS.filter((i) => i.category === c).length
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer',
                  cat === c
                    ? 'bg-primary text-canvas'
                    : 'bg-elevated text-secondary hover:text-primary'
                )}
              >
                <span>{c}</span>
                <span className="text-[10px] opacity-70">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SVGs..."
            className="w-full rounded-full border border-hairline bg-surface py-1.5 pl-8 pr-3 text-xs text-primary placeholder:text-muted focus:border-strong focus:outline-none"
          />
        </div>
      </div>

      {/* SVGL 5-Column Uniform Directory Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((icon) => {
          const isFav = favorites.includes(icon.id)
          return (
            <div
              key={icon.id}
              className="group relative flex flex-col items-center justify-between rounded-xl border border-hairline bg-surface p-4 transition hover:border-strong hover:shadow-sm"
            >
              {/* Top-Right Heart Toggle */}
              <button
                type="button"
                onClick={() => toggleFav(icon.id)}
                aria-label="Favorite icon"
                className={cn(
                  'absolute right-3 top-3 rounded-md p-1 transition cursor-pointer',
                  isFav ? 'text-rose-500' : 'text-muted opacity-50 group-hover:opacity-100'
                )}
              >
                <Heart className={cn('h-3.5 w-3.5', isFav && 'fill-current')} />
              </button>

              {/* Centered SVG Mark */}
              <div className="my-5 flex h-14 w-14 items-center justify-center">
                <div
                  style={{ width: size, height: size, color }}
                  className="dark:invert-[0.1]"
                  dangerouslySetInnerHTML={{ __html: icon.svg }}
                />
              </div>

              {/* Title + Category Pill */}
              <div className="mb-3 text-center">
                <p className="text-xs font-semibold text-primary">{icon.name}</p>
                <span className="mt-1 inline-block rounded-full bg-elevated px-2 py-0.5 text-[10px] text-secondary">
                  {icon.category}
                </span>
              </div>

              {/* SVGL Footer Action Row */}
              <div className="flex w-full items-center justify-center gap-1 border-t border-hairline pt-2.5">
                <button
                  type="button"
                  onClick={() => handleCopySvg(icon.id, icon.svg, false)}
                  title="Copy SVG"
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-secondary hover:bg-elevated hover:text-primary cursor-pointer"
                >
                  {copiedKey === `${icon.id}-svg` ? (
                    <Check className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  SVG
                </button>
                <button
                  type="button"
                  onClick={() => handleCopySvg(icon.id, icon.svg, true)}
                  title="Copy TSX"
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-secondary hover:bg-elevated hover:text-primary cursor-pointer"
                >
                  {copiedKey === `${icon.id}-tsx` ? (
                    <Check className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <Code2 className="h-3 w-3" />
                  )}
                  TSX
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSvg(icon.name, icon.svg)}
                  title="Download SVG"
                  className="rounded-md p-1 text-secondary hover:bg-elevated hover:text-primary cursor-pointer"
                >
                  <Download className="h-3 w-3" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* AI Design Prompt Vault (VibePrompts / OnePromptDesign inspired) */
export function PromptVaultView({ embedded }: { embedded?: boolean }) {
  const [cat, setCat] = useState('All')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const categories = ['All', 'Landing Page', 'AI Chat UI', 'Motion System', 'SaaS Dashboard', 'Design Critique']
  const filtered = PROMPT_TEMPLATES.filter((p) => cat === 'All' || p.category === cat)

  const handleCopy = async (id: string, prompt: string) => {
    await copyToClipboard(prompt)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <section className={cn(embedded ? 'pt-6' : 'mx-auto max-w-7xl px-4 py-8 sm:px-6')}>
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-primary">AI UI Prompt Vault</h2>
        <p className="mt-1 text-xs text-secondary">
          Inspired by VibePrompts &amp; OnePromptDesign — structured design-engineer specifications
          ready for Antigravity, Cursor, Claude, or v0.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              'rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer',
              cat === c ? 'bg-primary text-canvas' : 'bg-elevated text-secondary hover:text-primary'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#0055FF]" />
                  <h3 className="font-display text-sm font-bold text-primary">{item.title}</h3>
                </div>
                <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-secondary">
                  {item.model}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-secondary">{item.description}</p>

              <pre className="mt-4 max-h-52 overflow-auto rounded-xl border border-hairline bg-elevated/50 p-3.5 font-mono text-[11.5px] leading-relaxed text-primary whitespace-pre-wrap">
                {item.prompt}
              </pre>
            </div>

            <div className="mt-4 flex items-center justify-between pt-1">
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span key={t} className="rounded-md bg-elevated px-2 py-0.5 text-[10px] text-secondary">
                    {t}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleCopy(item.id, item.prompt)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0055FF] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#0044CC] active:scale-95 transition cursor-pointer"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Prompt Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Prompt
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
