import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  Filter,
  FolderPlus,
  LayoutGrid,
  PanelLeft,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import {
  UNIFIED_CATEGORIES,
  type UnifiedCategory,
  type UnifiedResource,
  type UserCollection,
} from '../../data/unifiedCatalog'
import {
  buildDetailedAgentPrompt,
  formatCliCommand,
  type PkgManager,
} from '../../lib/codeUtils'
import { cn, copyToClipboard } from '../../lib/utils'
import { RealComponentPreviewEngine } from '../preview/RealComponentPreviewEngine'
import { SpotlightPanel } from '../ui/SpotlightPanel'
import { CodeBlockViewer } from './CodeBlockViewer'
import { QuickInspectModal } from './QuickInspectModal'
import type { PlaygroundTab } from './UnifiedDetailView'
import { THREEUI_40_SLUGS } from '../../data/threeUi40Slugs'

interface UnifiedCatalogViewProps {
  resources: UnifiedResource[]
  initialCategory?: UnifiedCategory
  bookmarkedIds: string[]
  collections: UserCollection[]
  onOpenResource: (item: UnifiedResource, initialTab?: PlaygroundTab) => void
  onToggleBookmark: (id: string) => void
  onAddToCollection: (collectionId: string, itemId: string) => void
  onOpenCommand: () => void
  onNotify?: (title: string, detail?: string) => void
}

type ViewMode = 'grid' | 'docs'
type DocsTab = 'preview' | 'code' | 'agent'
type SortOption = 'recommended' | 'recent' | 'alpha' | 'source'
type SpotlightFilter = 'all' | 'featured' | 'recent'

const RECENT_BATCH_IDS = new Set([
  ...THREEUI_40_SLUGS.map((s) => `threeui--${s}`),
  'threeui--structure-flow',
  'threeui--bookshelf',
  'threeui--sylva-living-world',
  'threeui--warp-field',
  'threeui--woven-cloth',
  'threeui--ashen-press',
  'threeui--typography-vortex',
  'threeui--liquid-metal-button',
  'threeui--get-started-button',
  'threeui--shader-buttons',
  'threeui--spark-badge',
  'kokonutui--detent-dial',
  'kokonutui--liquid-slider',
  'kokonutui--shape-hero',
  'kokonutui--dot-field',
  'kokonutui--flow-field',
  'kokonutui--topo-background',
  'kokonutui--cradle-text',
  'kokonutui--currency-transfer',
  'cult-ui--canvas-fractal-grid',
  'cult-ui--cosmic-button',
  'cult-ui--lightboard',
  'cult-ui--rolling-number',
  'cult-ui--three-d-carousel',
  'cult-ui--gradient-heading',
  'eldoraui--svg-ripple-effect',
  'eldoraui--letter-pull-up-text',
  'eldoraui--gradual-spacing-text',
  'eldoraui--safari-browser',
])

const FEATURED_BATCH_IDS = new Set([
  'kokonutui--particle-button',
  'cult-ui--dynamic-island',
  'kokonutui--morphic-navbar',
  'kokonutui--card-flip',
  'eldoraui--blur-in-text',
  'smoothui--header-1',
  'originkit--satin-crescent-bloom',
  'originkit--hexagon-hyperspace',
  'thinking-orbs--thinkingorb',
  'metal-fx--metalfx',
])

function LazyCardStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '160px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex h-full w-full items-center justify-center">
      {visible ? (
        children
      ) : (
        <div className="h-24 w-40 animate-pulse rounded-xl bg-elevated/60" />
      )}
    </div>
  )
}

export function UnifiedCatalogView({
  resources,
  initialCategory = 'All',
  bookmarkedIds,
  collections,
  onOpenResource,
  onToggleBookmark,
  onAddToCollection,
  onOpenCommand,
  onNotify,
}: UnifiedCatalogViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [category, setCategory] = useState<UnifiedCategory>(initialCategory)
  const [quickInspectItem, setQuickInspectItem] = useState<UnifiedResource | null>(null)
  const [search, setSearch] = useState('')
  const [sourceFilter, setSourceFilter] = useState<string>('All')
  const [frameworkFilter, setFrameworkFilter] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [animationFilter, setAnimationFilter] = useState<string>('All')
  const [spotlight, setSpotlight] = useState<SpotlightFilter>('all')
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [collectionPickerFor, setCollectionPickerFor] = useState<string | null>(null)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 9

  // Inline Docs Workbench state
  const [activeId, setActiveId] = useState<string>('kokonutui--particle-button')
  const [docsTab, setDocsTab] = useState<DocsTab>('preview')
  const [pkgManager, setPkgManager] = useState<PkgManager>('npm')
  const [copiedCli, setCopiedCli] = useState(false)
  const [copiedAgent, setCopiedAgent] = useState(false)

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  const interactiveResources = useMemo(
    () => resources.filter((r) => r.previewAvailable && r.isOriginalCode),
    [resources]
  )

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: interactiveResources.length }
    for (const r of interactiveResources) {
      map[r.unifiedCategory] = (map[r.unifiedCategory] || 0) + 1
    }
    return map
  }, [interactiveResources])

  const sources = useMemo(() => {
    const set = new Set<string>(interactiveResources.map((r) => r.sourceSlug))
    return ['All', ...Array.from(set).sort()]
  }, [interactiveResources])

  const frameworks = useMemo(() => {
    const set = new Set<string>(interactiveResources.map((r) => r.framework))
    return ['All', ...Array.from(set).sort()]
  }, [interactiveResources])

  const animations = useMemo(() => {
    const set = new Set<string>()
    for (const r of interactiveResources) {
      for (const a of r.animationLibrary.split(',')) {
        const clean = a.trim()
        if (clean) set.add(clean)
      }
    }
    return ['All', ...Array.from(set).sort()]
  }, [interactiveResources])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = interactiveResources.filter((r) => {
      if (category !== 'All' && r.unifiedCategory !== category) return false
      if (sourceFilter !== 'All' && r.sourceSlug !== sourceFilter) return false
      if (frameworkFilter !== 'All' && r.framework !== frameworkFilter) return false
      if (statusFilter !== 'All' && r.verificationStatus !== statusFilter) return false
      if (spotlight === 'recent' && !RECENT_BATCH_IDS.has(r.id)) return false
      if (spotlight === 'featured' && !FEATURED_BATCH_IDS.has(r.id)) return false
      if (
        animationFilter !== 'All' &&
        !r.animationLibrary.toLowerCase().includes(animationFilter.toLowerCase())
      ) {
        return false
      }
      if (q) {
        const hay = `${r.name} ${r.description} ${r.author} ${r.sourceWebsite} ${r.sourceSlug} ${r.unifiedCategory} ${r.license} ${r.dependencies.join(' ')} ${r.tags.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return list.sort((a, b) => {
      if (sortBy === 'alpha') return a.name.localeCompare(b.name)
      if (sortBy === 'source') return a.sourceSlug.localeCompare(b.sourceSlug) || a.name.localeCompare(b.name)
      if (sortBy === 'recent') {
        const aRec = RECENT_BATCH_IDS.has(a.id) ? 1 : 0
        const bRec = RECENT_BATCH_IDS.has(b.id) ? 1 : 0
        if (aRec !== bRec) return bRec - aRec
        return b.ingestedAt.localeCompare(a.ingestedAt) || a.name.localeCompare(b.name)
      }
      // recommended
      const aFeat = FEATURED_BATCH_IDS.has(a.id) ? 1 : 0
      const bFeat = FEATURED_BATCH_IDS.has(b.id) ? 1 : 0
      if (aFeat !== bFeat) return bFeat - aFeat
      if (a.verificationStatus === 'Verified' && b.verificationStatus !== 'Verified') return -1
      if (a.verificationStatus !== 'Verified' && b.verificationStatus === 'Verified') return 1
      return a.name.localeCompare(b.name)
    })
  }, [
    interactiveResources,
    category,
    sourceFilter,
    frameworkFilter,
    statusFilter,
    spotlight,
    animationFilter,
    search,
    sortBy,
  ])

  const sidebarGroups = useMemo(() => {
    const groups = new Map<string, UnifiedResource[]>()
    for (const r of filtered) {
      const list = groups.get(r.unifiedCategory) ?? []
      list.push(r)
      groups.set(r.unifiedCategory, list)
    }
    return Array.from(groups.entries())
  }, [filtered])

  useEffect(() => {
    setPage(1)
  }, [category, sourceFilter, frameworkFilter, statusFilter, spotlight, animationFilter, search, sortBy])

  const isIndexView = viewMode === 'docs' && activeId === '__index__'
  const activeItem = useMemo(
    () =>
      isIndexView
        ? null
        : filtered.find((r) => r.id === activeId) ?? filtered[0] ?? interactiveResources[0],
    [isIndexView, filtered, activeId, interactiveResources]
  )

  const activeIdx = activeItem ? filtered.findIndex((r) => r.id === activeItem.id) : -1
  const prevItem = activeIdx > 0 ? filtered[activeIdx - 1] : null
  const nextItem = activeIdx >= 0 && activeIdx < filtered.length - 1 ? filtered[activeIdx + 1] : null

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visibleItems = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  )

  const hasActiveFilters =
    category !== 'All' ||
    sourceFilter !== 'All' ||
    frameworkFilter !== 'All' ||
    statusFilter !== 'All' ||
    animationFilter !== 'All' ||
    spotlight !== 'all' ||
    search.trim().length > 0

  const resetAllFilters = () => {
    setCategory('All')
    setSourceFilter('All')
    setFrameworkFilter('All')
    setStatusFilter('All')
    setAnimationFilter('All')
    setSpotlight('all')
    setSearch('')
  }

  const formattedCli = activeItem ? formatCliCommand(activeItem.installReference, pkgManager) : ''
  const docsCodeTabs = useMemo(
    () =>
      activeItem
        ? activeItem.filesContent.map((f) => ({
            label: f.relativePath.split('/').pop() || f.targetPath,
            path: f.targetPath,
            content: f.content,
            meta: f.sha256 ? `sha256:${f.sha256.slice(0, 10)}` : undefined,
          }))
        : [],
    [activeItem]
  )

  return (
    <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row">
        {/* LEFT SIDEBAR: CATEGORIES + FILTER CONTROLS */}
        <aside className="shrink-0 border-b border-hairline py-5 lg:sticky lg:top-20 lg:h-[calc(100vh-5.5rem)] lg:w-[258px] lg:overflow-y-auto lg:border-r lg:border-b-0 lg:pr-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-[3px] border border-hairline bg-elevated p-0.5 font-mono text-[10.5px]">
              {(['grid', 'docs'] as const).map((mode) => {
                const active = viewMode === mode
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={cn(
                      'relative inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 font-medium uppercase tracking-wider transition-colors cursor-pointer',
                      active ? 'text-primary' : 'text-secondary hover:text-primary'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="explorer-view-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-[2px] bg-surface shadow-2xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {mode === 'grid' ? (
                        <>
                          <LayoutGrid className="h-3 w-3 text-accent" /> Grid
                        </>
                      ) : (
                        <>
                          <PanelLeft className="h-3 w-3 text-accent" /> Docs
                        </>
                      )}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline cursor-pointer"
                >
                  <X className="h-3 w-3" /> Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-[3px] border border-hairline bg-surface px-2 py-1 font-mono text-[10.5px] uppercase tracking-wider text-secondary lg:hidden cursor-pointer"
              >
                <Filter className="h-3 w-3" /> Categories
              </button>
            </div>
          </div>

          <div className="space-y-2 border-b border-hairline pb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search components..."
                className="w-full rounded-[3px] border border-hairline bg-surface py-2 pr-10 pl-8 font-mono text-xs text-primary placeholder:text-muted focus:border-[var(--accent-primary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onOpenCommand}
                title="Open command search (⌘K)"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-[2px] border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-[9px] text-muted hover:text-primary cursor-pointer"
              >
                ⌘K
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <select
                aria-label="Filter by source"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="rounded-[3px] border border-hairline bg-surface px-2 py-1.5 font-mono text-[11px] text-primary focus:border-[var(--accent-primary)] focus:outline-none"
              >
                {sources.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'Source: All' : s}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-[3px] border border-hairline bg-surface px-2 py-1.5 font-mono text-[11px] text-primary focus:border-[var(--accent-primary)] focus:outline-none"
              >
                {['All', 'Verified', 'Needs Testing'].map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'Status: All' : st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {viewMode === 'docs' ? (
            <nav
              aria-label="Component docs tree"
              className={cn(
                'mt-4 gap-3 overflow-x-auto pb-2 lg:block lg:space-y-5 lg:overflow-x-visible no-scrollbar',
                mobileFiltersOpen ? 'flex' : 'hidden lg:block'
              )}
            >
              <div className="shrink-0 lg:shrink">
                <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                  Overview
                </div>
                <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId('__index__')
                        window.scrollTo({ top: 0 })
                      }}
                      className={cn(
                        'flex w-full items-center gap-2 whitespace-nowrap rounded-lg border-l-2 px-3 py-1.5 text-left text-xs transition cursor-pointer',
                        isIndexView
                          ? 'border-[var(--accent-primary)] bg-elevated font-medium text-primary'
                          : 'border-transparent text-secondary hover:bg-surface hover:text-primary'
                      )}
                    >
                      <BookOpen className="h-3.5 w-3.5 text-accent" />
                      Browse Index ({filtered.length})
                    </button>
                  </li>
                </ul>
              </div>

              {sidebarGroups.map(([catName, items]) => (
                <div key={catName} className="shrink-0 lg:shrink">
                  <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                    {catName} ({items.length})
                  </div>
                  <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
                    {items.map((item) => {
                      const isActive = !isIndexView && activeItem?.id === item.id
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveId(item.id)
                              window.scrollTo({ top: 0 })
                            }}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg border-l-2 px-3 py-1.5 text-left text-xs transition cursor-pointer',
                              isActive
                                ? 'border-[var(--accent-primary)] bg-elevated font-medium text-primary'
                                : 'border-transparent text-secondary hover:bg-surface hover:text-primary'
                            )}
                          >
                            <span className="truncate">{item.name}</span>
                            {item.verificationStatus === 'Verified' && (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sage)]" />
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          ) : (
            <div
              className={cn(
                'mt-4 gap-1 overflow-x-auto pb-1 lg:flex lg:flex-col lg:overflow-x-visible no-scrollbar',
                mobileFiltersOpen ? 'flex flex-wrap' : 'flex'
              )}
            >
              {UNIFIED_CATEGORIES.filter((cat) => cat === 'All' || (categoryCounts[cat] || 0) > 0).map(
                (cat) => {
                  const active = category === cat
                  const count = categoryCounts[cat] || 0
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={cn(
                        'btn-tactile relative flex shrink-0 items-center justify-between rounded-[3px] px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer',
                        active ? 'text-primary' : 'text-secondary hover:text-primary'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="explorer-cat-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-[3px] border border-[var(--accent-primary)]/45 bg-elevated shadow-2xs"
                        />
                      )}
                      <span className="relative z-10 truncate pr-2">{cat}</span>
                      <span className="relative z-10 font-mono text-[10px] text-muted">{count}</span>
                    </button>
                  )
                }
              )}
            </div>
          )}
        </aside>

        {/* CENTER STAGE: EXPLORER GRID OR INLINE DOCS */}
        <section className="min-w-0 flex-1 py-8 lg:pl-8">
          {viewMode === 'docs' && isIndexView ? (
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-[11px] text-secondary">
                <Sparkles className="h-3.5 w-3.5 text-accent" /> Component Index
              </div>
              <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                Browse Components Index
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
                {interactiveResources.length} interactive React, Tailwind v4, and shader components
                organized by category. Select any component to inspect its live playground and code.
              </p>

              <div className="mt-8 space-y-8">
                {sidebarGroups.map(([catName, items]) => (
                  <div key={catName}>
                    <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2">
                      <h2 className="font-display text-lg font-medium text-primary">{catName}</h2>
                      <span className="font-mono text-xs text-muted">{items.length}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveId(item.id)
                            window.scrollTo({ top: 0 })
                          }}
                          className="group flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-4 text-left transition hover:border-strong hover:bg-elevated/40 cursor-pointer"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-medium text-primary group-hover:text-accent">
                                {item.name}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                            </div>
                            <p className="mt-1.5 line-clamp-2 text-xs text-secondary">
                              {item.description}
                            </p>
                          </div>
                          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted">
                            <span>{item.sourceSlug}</span>
                            <span className="text-[var(--accent-sage)]">{item.verificationStatus}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : viewMode === 'docs' && activeItem ? (
            <div className="xl:flex xl:gap-8">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      <button
                        type="button"
                        onClick={() => setActiveId('__index__')}
                        className="hover:text-primary cursor-pointer"
                      >
                        Index
                      </button>
                      <span>/</span>
                      <span>{activeItem.unifiedCategory}</span>
                      <span>/</span>
                      <span className="font-mono text-accent">{activeItem.sourceSlug}</span>
                    </div>
                    <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                      {activeItem.name}
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
                      {activeItem.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenResource(activeItem, 'preview')}
                      className="inline-flex items-center gap-1.5 rounded-[3px] bg-[var(--accent-primary)] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent-on-primary)] hover:opacity-90 cursor-pointer"
                    >
                      Full Playground <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={activeItem.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-secondary hover:border-strong hover:text-primary"
                    >
                      Source <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Docs Stage Tabs */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-hairline bg-surface p-1">
                    <button
                      type="button"
                      onClick={() => setDocsTab('preview')}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition cursor-pointer',
                        docsTab === 'preview'
                          ? 'bg-elevated text-primary border border-hairline'
                          : 'text-secondary hover:text-primary border border-transparent'
                      )}
                    >
                      <Eye className="h-3.5 w-3.5 text-accent" /> Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setDocsTab('code')}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition cursor-pointer',
                        docsTab === 'code'
                          ? 'bg-elevated text-primary border border-hairline'
                          : 'text-secondary hover:text-primary border border-transparent'
                      )}
                    >
                      <Code2 className="h-3.5 w-3.5 text-accent" /> Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setDocsTab('agent')}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition cursor-pointer',
                        docsTab === 'agent'
                          ? 'bg-elevated text-primary border border-hairline'
                          : 'text-secondary hover:text-primary border border-transparent'
                      )}
                    >
                      <Bot className="h-3.5 w-3.5 text-accent" /> Agent Prompt
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  {docsTab === 'preview' ? (
                    activeItem.svgMarkup ? (
                      <div
                        id="stage-preview"
                        className="flex min-h-[340px] items-center justify-center rounded-2xl border border-hairline bg-surface p-12 studio-grid-bg"
                      >
                        <div
                          className="h-24 w-24 text-primary"
                          dangerouslySetInnerHTML={{ __html: activeItem.svgMarkup }}
                        />
                      </div>
                    ) : (
                      activeItem.ingestedRef && (
                        <RealComponentPreviewEngine item={activeItem.ingestedRef} />
                      )
                    )
                  ) : docsTab === 'code' ? (
                    <CodeBlockViewer files={docsCodeTabs} maxHeightClass="max-h-[480px]" />
                  ) : (
                    <div
                      id="stage-preview"
                      className="rounded-2xl border border-hairline bg-surface p-5"
                    >
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
                            <Bot className="h-4 w-4" /> AI Coding Agent Integration Prompt
                          </span>
                          <p className="mt-0.5 text-xs text-secondary">
                            Includes exact CLI command, dependencies, and exported props for{' '}
                            <strong className="text-primary">{activeItem.name}</strong>.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await copyToClipboard(buildDetailedAgentPrompt(activeItem, formattedCli))
                            setCopiedAgent(true)
                            setTimeout(() => setCopiedAgent(false), 1600)
                          }}
                          className="inline-flex items-center gap-1.5 rounded-[3px] bg-[var(--accent-primary)] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent-on-primary)] hover:opacity-90 cursor-pointer"
                        >
                          {copiedAgent ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiedAgent ? 'Copied Prompt' : 'Copy Prompt'}
                        </button>
                      </div>
                      <pre className="overflow-x-auto rounded-xl border border-hairline bg-canvas p-4 font-mono text-xs leading-relaxed text-secondary">
                        <code>{buildDetailedAgentPrompt(activeItem, formattedCli)}</code>
                      </pre>
                    </div>
                  )}
                </div>

                {/* Installation + Dependencies */}
                <div className="mt-10 space-y-6">
                  <div id="stage-install">
                    <h2 className="font-display text-lg font-medium text-primary">Installation</h2>
                    <div className="mt-3 overflow-hidden rounded-2xl border border-hairline bg-surface">
                      <div className="flex items-center justify-between border-b border-hairline bg-elevated/60 px-4 py-2">
                        <div className="flex items-center gap-1">
                          {(['npm', 'pnpm', 'yarn', 'bun'] as const).map((pm) => (
                            <button
                              key={pm}
                              type="button"
                              onClick={() => setPkgManager(pm)}
                              className={cn(
                                'rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition cursor-pointer',
                                pkgManager === pm
                                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                                  : 'text-secondary hover:text-primary'
                              )}
                            >
                              {pm}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await copyToClipboard(formattedCli)
                            setCopiedCli(true)
                            setTimeout(() => setCopiedCli(false), 1600)
                          }}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-secondary hover:text-primary cursor-pointer"
                        >
                          {copiedCli ? (
                            <>
                              <Check className="h-3 w-3 text-[var(--accent-sage)]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                      <div className="flex items-center gap-2.5 px-4 py-3.5 font-mono text-xs text-primary">
                        <Terminal className="h-4 w-4 shrink-0 text-accent" />
                        <code className="overflow-x-auto">{formattedCli}</code>
                      </div>
                    </div>
                  </div>

                  {/* Prev / Next Footer */}
                  <div className="flex items-center justify-between gap-4 border-t border-hairline pt-6">
                    {prevItem ? (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(prevItem.id)
                          window.scrollTo({ top: 0 })
                        }}
                        className="flex flex-col items-start rounded-xl border border-hairline bg-surface px-4 py-3 text-left transition hover:border-strong cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                          <ChevronLeft className="h-3 w-3" /> Previous
                        </span>
                        <span className="mt-0.5 text-sm font-medium text-primary">
                          {prevItem.name}
                        </span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(nextItem.id)
                          window.scrollTo({ top: 0 })
                        }}
                        className="flex flex-col items-end rounded-xl border border-hairline bg-surface px-4 py-3 text-right transition hover:border-strong cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                          Next <ChevronRight className="h-3 w-3" />
                        </span>
                        <span className="mt-0.5 text-sm font-medium text-primary">
                          {nextItem.name}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Outline Rail */}
              <aside className="hidden xl:block xl:w-[190px] xl:shrink-0">
                <div className="sticky top-24 space-y-5 border-l border-hairline pl-4">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                    Component Meta
                  </p>
                  <dl className="space-y-2 text-xs">
                    <div>
                      <dt className="text-muted">Author</dt>
                      <dd className="font-medium text-primary">{activeItem.author}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">License</dt>
                      <dd className="font-mono text-[11px] text-secondary">{activeItem.license}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Motion</dt>
                      <dd className="font-mono text-[11px] text-accent">
                        {activeItem.animationLibrary}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => onOpenResource(activeItem, 'preview')}
                    className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs font-medium text-primary hover:border-strong cursor-pointer"
                  >
                    Open Full Playground →
                  </button>
                </div>
              </aside>
            </div>
          ) : (
            /* GRID EXPLORER VIEW (PRIMARY) */
            <div>
              {/* Explorer Top Header */}
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
                    [ COMPONENT EXPLORER ]
                  </span>
                  <h1 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                    {category === 'All' ? 'All Components' : category}{' '}
                    <span className="font-mono text-lg font-normal text-muted">
                      ({filtered.length})
                    </span>
                  </h1>
                </div>

                {/* Quick Spotlight & Filters Row */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-[3px] border border-hairline bg-surface p-0.5 font-mono text-[10.5px]">
                    {(
                      [
                        { id: 'all', label: 'All' },
                        { id: 'featured', label: 'Featured' },
                        { id: 'recent', label: 'Recent' },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSpotlight(s.id)}
                        className={cn(
                          'rounded-[2px] px-2.5 py-1 font-medium uppercase tracking-wider transition cursor-pointer',
                          spotlight === s.id
                            ? 'bg-[#0038FF] text-white'
                            : 'text-secondary hover:text-primary'
                        )}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <select
                    aria-label="Sort components"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-[30px] shrink-0 whitespace-nowrap rounded-[3px] border border-hairline bg-surface px-2.5 font-mono text-[11px] text-primary transition hover:border-strong focus:border-[var(--accent-primary)] focus:outline-none cursor-pointer"
                  >
                    <option value="recommended">Sort: Recommended</option>
                    <option value="recent">Sort: Recently Added</option>
                    <option value="alpha">Sort: Name (A–Z)</option>
                    <option value="source">Sort: Source</option>
                  </select>

                  <select
                    aria-label="Filter by framework"
                    value={frameworkFilter}
                    onChange={(e) => setFrameworkFilter(e.target.value)}
                    className="hidden h-[30px] shrink-0 whitespace-nowrap rounded-[3px] border border-hairline bg-surface px-2.5 font-mono text-[11px] text-primary transition hover:border-strong focus:border-[var(--accent-primary)] focus:outline-none sm:inline-flex cursor-pointer"
                  >
                    {frameworks.map((f) => (
                      <option key={f} value={f}>
                        {f === 'All' ? 'Framework: All' : f.length > 22 ? `${f.slice(0, 20)}…` : f}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by animation technology"
                    value={animationFilter}
                    onChange={(e) => setAnimationFilter(e.target.value)}
                    className="hidden h-[30px] shrink-0 whitespace-nowrap rounded-[3px] border border-hairline bg-surface px-2.5 font-mono text-[11px] text-primary transition hover:border-strong focus:border-[var(--accent-primary)] focus:outline-none md:inline-flex cursor-pointer"
                  >
                    {animations.map((a) => (
                      <option key={a} value={a}>
                        {a === 'All' ? 'Motion: All' : a.length > 22 ? `${a.slice(0, 20)}…` : a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Active Filter Chips Bar */}
              {hasActiveFilters && (
                <div className="mb-5 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Active:
                  </span>
                  {category !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setCategory('All')}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-elevated px-2 py-0.5 text-primary hover:border-strong cursor-pointer"
                    >
                      Category: {category} <X className="h-3 w-3 text-muted" />
                    </button>
                  )}
                  {sourceFilter !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSourceFilter('All')}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-elevated px-2 py-0.5 text-primary hover:border-strong cursor-pointer"
                    >
                      Source: {sourceFilter} <X className="h-3 w-3 text-muted" />
                    </button>
                  )}
                  {frameworkFilter !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setFrameworkFilter('All')}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-elevated px-2 py-0.5 text-primary hover:border-strong cursor-pointer"
                    >
                      {frameworkFilter} <X className="h-3 w-3 text-muted" />
                    </button>
                  )}
                  {animationFilter !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setAnimationFilter('All')}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-elevated px-2 py-0.5 text-primary hover:border-strong cursor-pointer"
                    >
                      {animationFilter} <X className="h-3 w-3 text-muted" />
                    </button>
                  )}
                  {spotlight !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSpotlight('all')}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-elevated px-2 py-0.5 text-primary hover:border-strong cursor-pointer"
                    >
                      Spotlight: {spotlight} <X className="h-3 w-3 text-muted" />
                    </button>
                  )}
                  {search.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-elevated px-2 py-0.5 text-primary hover:border-strong cursor-pointer"
                    >
                      &ldquo;{search.trim()}&rdquo; <X className="h-3 w-3 text-muted" />
                    </button>
                  )}
                </div>
              )}

              {/* Pagination Top Summary when filtered > PAGE_SIZE */}
              {totalPages > 1 && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-xs text-secondary">
                  <span>
                    Showing {(safePage - 1) * PAGE_SIZE + 1}–
                    {Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}{' '}
                    components
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-hairline bg-surface px-2.5 py-1 text-xs text-primary disabled:opacity-40 hover:border-strong cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" /> Prev
                    </button>
                    <span className="shrink-0 px-2 font-mono text-[11px] text-muted">
                      {safePage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-hairline bg-surface px-2.5 py-1 text-xs text-primary disabled:opacity-40 hover:border-strong cursor-pointer"
                    >
                      Next <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {visibleItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-hairline bg-surface p-12 text-center">
                  <p className="font-display text-base font-medium text-primary">
                    No matching components found
                  </p>
                  <p className="mt-1 text-xs text-secondary">
                    Adjust your category or filter criteria to view all {interactiveResources.length}{' '}
                    components.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-4 rounded-xl border border-hairline bg-elevated px-4 py-2 text-xs font-medium text-primary hover:border-strong cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div
                  key={`${category}-${safePage}-${sortBy}-${spotlight}-${search}`}
                  className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
                >
                  {visibleItems.map((item, idx) => {
                    const isSaved = bookmarkedIds.includes(item.id)
                    const pickerOpen = collectionPickerFor === item.id
                    const isSpotlightLead =
                      safePage === 1 &&
                      idx === 0 &&
                      !hasActiveFilters &&
                      visibleItems.length >= 4
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.36,
                          delay: Math.min(idx, 10) * 0.032,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={cn(isSpotlightLead && 'md:col-span-2')}
                      >
                        <SpotlightPanel hoverLift className="h-full rounded-[4px]">
                        {/* Clean Preview Stage + Floating Corner Tag + Hover Action Dock */}
                        <div
                          className={cn(
                            'relative flex w-full items-center justify-center overflow-hidden border-b border-hairline bg-canvas/85 studio-grid-bg',
                            isSpotlightLead ? 'h-64' : 'h-56'
                          )}
                        >
                          <LazyCardStage>
                            {item.svgMarkup ? (
                              <div
                                className="flex h-20 w-20 items-center justify-center rounded-[4px] border border-hairline bg-surface p-4 text-primary"
                                dangerouslySetInnerHTML={{ __html: item.svgMarkup }}
                              />
                            ) : (
                              item.ingestedRef && (
                                <RealComponentPreviewEngine item={item.ingestedRef} compact />
                              )
                            )}
                          </LazyCardStage>

                          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                            <span className="macos-glass rounded-[3px] border border-hairline px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-secondary">
                              [ {item.unifiedCategory} ]
                            </span>
                            <button
                              type="button"
                              onClick={() => setQuickInspectItem(item)}
                              aria-label={`Quick peek ${item.name}`}
                              className="macos-glass btn-tactile pointer-events-auto inline-flex items-center gap-1 rounded-[3px] border border-hairline px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-secondary hover:border-strong hover:text-primary cursor-pointer"
                            >
                              <Eye className="h-2.5 w-2.5 text-accent" /> Peek
                            </button>
                          </div>

                          {/* Floating Hover Quick Actions */}
                          <div
                            className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 opacity-0 translate-y-1 transition-all duration-200 group-hover/spot:pointer-events-auto group-hover/spot:translate-y-0 group-hover/spot:opacity-100"
                          >
                            <button
                              type="button"
                              onClick={async () => {
                                await copyToClipboard(item.installReference)
                                onNotify?.(`Copied ${item.name} CLI`, item.installReference)
                              }}
                              className="macos-glass inline-flex items-center gap-1 rounded-[3px] border border-strong px-2.5 py-1 font-mono text-[10px] text-primary hover:border-[var(--accent-primary)] cursor-pointer"
                            >
                              <Terminal className="h-3 w-3 text-accent" /> CLI
                            </button>
                            {item.filesContent[0] && (
                              <button
                                type="button"
                                onClick={async () => {
                                  await copyToClipboard(item.filesContent[0].content)
                                  onNotify?.(
                                    `Copied ${item.name} source`,
                                    item.filesContent[0].targetPath
                                  )
                                }}
                                className="macos-glass inline-flex items-center gap-1 rounded-[3px] border border-strong px-2.5 py-1 font-mono text-[10px] text-primary hover:border-[var(--accent-primary)] cursor-pointer"
                              >
                                <Copy className="h-3 w-3 text-accent" /> TSX
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setQuickInspectItem(item)}
                              className="macos-glass inline-flex items-center gap-1 rounded-[3px] border border-[var(--accent-primary)]/60 bg-[var(--accent-primary)]/20 px-2.5 py-1 font-mono text-[10px] text-primary cursor-pointer"
                            >
                              Quick Peek
                            </button>
                          </div>
                        </div>

                        {/* Specimen Metadata & Actions */}
                        <div className="flex flex-col gap-3 p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => onOpenResource(item, 'preview')}
                                className="block truncate text-left font-display text-base text-primary hover:text-accent cursor-pointer"
                              >
                                {item.name}
                              </button>
                              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-muted">
                                <span className="rounded-[2px] border border-hairline bg-elevated px-2 py-0.5 text-secondary">
                                  {item.framework}
                                </span>
                                {item.tags.slice(0, 2).map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-[2px] border border-hairline px-2 py-0.5 text-muted"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="relative flex items-center justify-between gap-2 border-t border-hairline pt-3">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onOpenResource(item, 'preview')}
                                className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-elevated px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-primary transition hover:border-strong cursor-pointer"
                              >
                                <Eye className="h-3 w-3 text-accent" /> Preview
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenResource(item, 'code')}
                                className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
                              >
                                <Code2 className="h-3 w-3" /> Code
                              </button>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                title="Add to collection"
                                aria-label={`Add ${item.name} to collection`}
                                onClick={() =>
                                  setCollectionPickerFor(pickerOpen ? null : item.id)
                                }
                                className="rounded-[3px] border border-hairline p-1.5 text-muted hover:border-strong hover:text-primary cursor-pointer"
                              >
                                <FolderPlus className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                title={isSaved ? 'Remove favourite' : 'Favourite specimen'}
                                aria-label={isSaved ? 'Remove favourite' : 'Favourite specimen'}
                                onClick={() => onToggleBookmark(item.id)}
                                className={cn(
                                  'rounded-[3px] border border-hairline p-1.5 transition cursor-pointer',
                                  isSaved
                                    ? 'border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/14 text-accent'
                                    : 'text-muted hover:border-strong hover:text-primary'
                                )}
                              >
                                <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-current')} />
                              </button>
                            </div>

                            <AnimatePresence>
                              {pickerOpen && (
                                <motion.div
                                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                                  className="absolute right-0 bottom-10 z-30 w-48 rounded-2xl border border-strong bg-surface p-1.5 shadow-2xl"
                                >
                                  <p className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted">
                                    Add to Collection
                                  </p>
                                  {collections.map((col) => {
                                    const inCol = col.itemIds.includes(item.id)
                                    return (
                                      <button
                                        key={col.id}
                                        type="button"
                                        onClick={() => {
                                          onAddToCollection(col.id, item.id)
                                          setCollectionPickerFor(null)
                                          onNotify?.(`Added to ${col.name}`, item.name)
                                        }}
                                        className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs text-primary hover:bg-elevated cursor-pointer"
                                      >
                                        <span className="truncate">{col.name}</span>
                                        {inCol && (
                                          <span className="font-mono text-[10px] text-[var(--accent-sage)]">
                                            ✓
                                          </span>
                                        )}
                                      </button>
                                    )
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                        </SpotlightPanel>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {/* Bottom Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-primary disabled:opacity-40 hover:border-strong cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Previous
                  </button>
                  <span className="px-3 font-mono text-xs text-secondary">
                    Page {safePage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-primary disabled:opacity-40 hover:border-strong cursor-pointer"
                  >
                    Next <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <QuickInspectModal
        resource={quickInspectItem}
        onClose={() => setQuickInspectItem(null)}
        onOpenFull={(item, tab) => onOpenResource(item, tab)}
        onNotify={onNotify}
      />
    </div>
  )
}
