import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Bookmark, X } from 'lucide-react'
import { CuratedResource, ResourceCategory } from '../types/registry'
import { CuratedVisualThumbnail } from './CuratedThumbnails'
import { SpotlightPanel } from './ui/SpotlightPanel'
import { cn } from '../lib/utils'

const CATEGORIES: ResourceCategory[] = [
  'All',
  'UI Libraries',
  'Motion & 60fps',
  'AI UI & Agents',
  'SaaS & Landing',
  'Icons & Logos',
  'Prompts & Tools',
]

interface CuratedMasonryViewProps {
  resources: CuratedResource[]
  bookmarkedIds: string[]
  onToggleBookmark: (id: string) => void
  onOpenSubmit: () => void
}

export function CuratedMasonryView({
  resources,
  bookmarkedIds,
  onToggleBookmark,
  onOpenSubmit,
}: CuratedMasonryViewProps) {
  const [category, setCategory] = useState<ResourceCategory>('All')
  const [activeModal, setActiveModal] = useState<CuratedResource | null>(null)

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: resources.length }
    resources.forEach((r) => {
      m[r.category] = (m[r.category] || 0) + 1
    })
    return m
  }, [resources])

  const filtered = useMemo(
    () => resources.filter((r) => category === 'All' || r.category === category),
    [resources, category]
  )

  return (
    <div className="min-h-screen bg-canvas">
      {/* Studio Announcement Strip */}
      <div className="border-b border-hairline bg-[var(--bg-secondary)] px-4 py-2 text-center text-xs text-secondary">
        <span>
          Curated directory of {resources.length} UI libraries, 60fps motion archives, AI
          interfaces &amp; SaaS design studios —{' '}
        </span>
        <button
          type="button"
          onClick={onOpenSubmit}
          className="font-medium text-accent hover:underline cursor-pointer"
        >
          Submit resource →
        </button>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        {/* Asymmetric 2-Part Header */}
        <div className="mb-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Design Directory
            </span>
            <h1 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-primary sm:text-[42px]">
              Curated studios &amp; UI ecosystems
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary">
              Web and app UI libraries, shaders, motion archives, AI agent interfaces, and icon
              vaults — each linked directly to its original source.
            </p>
          </div>

          <div className="lg:col-span-4">
            <SpotlightPanel
              hoverLift
              onClick={() => setCategory('Motion & 60fps')}
              className="cursor-pointer rounded-[4px] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-[2px] border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    {counts['Motion & 60fps'] || 0} motion labs
                  </span>
                  <p className="font-display mt-2 text-base font-medium text-primary">
                    60fps &amp; Shader Kits
                  </p>
                  <p className="text-xs text-muted">Curated motion &amp; WebGL archives</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-hairline bg-elevated text-primary">
                  <ArrowRight className="h-4 w-4 text-accent" />
                </span>
              </div>
            </SpotlightPanel>
          </div>
        </div>

        {/* Filter Chips Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'btn-tactile relative inline-flex items-center gap-1.5 rounded-[3px] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer',
                    active
                      ? 'text-white'
                      : 'border border-hairline bg-surface text-secondary hover:border-strong hover:text-primary'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="curated-cat-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[3px] bg-[#0038FF]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span
                    className={cn(
                      'relative z-10 font-mono text-[10px]',
                      active ? 'opacity-85' : 'text-muted'
                    )}
                  >
                    {counts[cat] || 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Column CSS Masonry Grid (BestSaaSWebDesigns style) */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filtered.map((res, idx) => {
            const isSaved = bookmarkedIds.includes(res.id)
            const heightClass =
              idx % 3 === 0 ? 'h-72' : idx % 3 === 1 ? 'h-84' : 'h-64'

            return (
              <div
                key={res.id}
                className={cn(
                  'group relative break-inside-avoid overflow-hidden rounded-[4px] border border-hairline bg-surface shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-strong hover:shadow-md',
                  heightClass
                )}
              >
                {/* Visual Miniature Preview Surface */}
                <CuratedVisualThumbnail resource={res} index={idx} />

                <button
                  type="button"
                  onClick={() => setActiveModal(res)}
                  aria-label={`Inspect ${res.name}`}
                  className="absolute inset-0 z-10 cursor-pointer"
                />

                {/* Hover-Only Bottom-Left Frosted @domain Pill */}
                <div className="pointer-events-none relative z-20 -mt-14 flex items-center justify-between px-3 pb-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-[3px] border border-white/25 bg-black/80 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: res.accent }}
                    />
                    @{res.domain}
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(res.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark resource'}
                    className={cn(
                      'pointer-events-auto flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/25 bg-black/80 backdrop-blur-md transition cursor-pointer',
                      isSaved ? 'text-[#0038FF]' : 'text-zinc-200'
                    )}
                  >
                    <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-current')} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Lightbox Modal with Spring AnimatePresence */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setActiveModal(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeModal.name}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="atelier-panel relative z-10 w-full max-w-2xl overflow-hidden rounded-[4px] border border-strong bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-[3px] text-xs font-bold text-white"
                    style={{ backgroundColor: activeModal.accent }}
                  >
                    {activeModal.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-primary">{activeModal.name}</p>
                    <p className="font-mono text-xs text-muted">@{activeModal.domain}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close lightbox"
                  className="btn-tactile flex h-8 w-8 items-center justify-center rounded-[3px] border border-hairline text-secondary hover:text-primary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                className="my-5 rounded-[4px] border border-hairline p-8"
                style={{
                  background: `radial-gradient(circle at 80% 20%, ${activeModal.accent}25, transparent 60%)`,
                }}
              >
                <span className="inline-block rounded-[2px] border border-hairline bg-canvas px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-secondary">
                  {activeModal.category}
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-primary">
                  {activeModal.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {activeModal.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeModal.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-lg border border-hairline bg-canvas px-2.5 py-1 text-xs text-primary"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <a
                  href={activeModal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-canvas px-4 py-2 font-mono text-xs font-medium text-primary shadow-sm transition hover:border-strong"
                >
                  Visit {activeModal.domain} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeModal.id)}
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-[3px] bg-elevated px-4 py-2 font-mono text-xs font-medium text-primary hover:bg-subtle cursor-pointer"
                >
                  <Bookmark
                    className={cn(
                      'h-3.5 w-3.5',
                      bookmarkedIds.includes(activeModal.id) && 'fill-current text-[#0038FF]'
                    )}
                  />
                  {bookmarkedIds.includes(activeModal.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
