import { useMemo, useState } from 'react'
import { Bookmark, Command, ExternalLink, Search } from 'lucide-react'
import { ComponentCategory, LibraryTab, RegistryComponent } from '../types/registry'
import { LiveComponentPreview } from './showcase/LiveComponents'
import { PromptVaultView, SvgStudioView } from './SvgAndPromptsHub'
import { TemplatesStudioView, ThemePreset, ThemesStudioView } from './ThemesAndTemplates'
import { cn, formatCount } from '../lib/utils'

const CATEGORIES: ComponentCategory[] = [
  'All',
  'Heroes',
  'Shaders',
  'AI chats',
  'Buttons',
  'Cards',
  'Navigation',
  'Text',
  'Pricing',
  'CTAs',
  'Footers',
  'Sign-in',
  'Dashboards',
  'Testimonials',
  'Transitions',
]

interface LibraryViewProps {
  components: RegistryComponent[]
  activeTab: LibraryTab
  onSelectTab: (t: LibraryTab) => void
  bookmarkedIds: string[]
  onOpenComponent: (c: RegistryComponent) => void
  onToggleBookmark: (id: string) => void
  onOpenCommand: () => void
  activeThemeId: string
  onApplyTheme: (preset: ThemePreset) => void
}

export function LibraryView({
  components,
  activeTab,
  onSelectTab,
  bookmarkedIds,
  onOpenComponent,
  onToggleBookmark,
  onOpenCommand,
  activeThemeId,
  onApplyTheme,
}: LibraryViewProps) {
  const [category, setCategory] = useState<ComponentCategory>('All')
  const [search, setSearch] = useState('')

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: components.length }
    components.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1
    })
    return counts
  }, [components])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return components
      .filter((c) => {
        if (activeTab === 'shaders') return c.category === 'Shaders'
        if (activeTab === 'ai') return c.category === 'AI chats'
        return true
      })
      .filter((c) => category === 'All' || c.category === category)
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.inspiredBy.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      )
  }, [components, activeTab, category, search])

  return (
    <div className="mx-auto max-w-[1140px] px-4 pt-10 pb-20 sm:px-6">
      {/* 21st.dev Left-Aligned Editorial Header */}
      <div className="mb-7 max-w-2xl">
        <p className="text-[13px] font-medium text-muted">
          Community UI Components for React &amp; Vite
        </p>
        <h1 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-primary sm:text-[38px]">
          The library
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          React &amp; OriginKit components made by design engineers. Every piece runs live, has an
          author, and copies as TSX or a prompt for your coding agent.
        </p>
      </div>

      {/* Sticky Filter Header (Segmented Switcher + Search + Category Chips) */}
      <div className="sticky top-14 z-30 -mx-4 bg-canvas/95 px-4 pt-2 pb-4 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          {/* Primary Segmented Track */}
          <div className="inline-flex items-center gap-0.5 overflow-x-auto rounded-full bg-elevated p-1 no-scrollbar">
            {(
              [
                { id: 'components', label: 'Components', count: components.length },
                { id: 'templates', label: 'Templates', count: 4 },
                { id: 'themes', label: 'Themes', count: 6 },
                {
                  id: 'shaders',
                  label: 'Shaders',
                  count: components.filter((c) => c.category === 'Shaders').length,
                },
                {
                  id: 'ai',
                  label: 'AI & Orbs',
                  count: components.filter((c) => c.category === 'AI chats').length,
                },
                { id: 'svg', label: 'SVG Logos', count: 12 },
                { id: 'prompts', label: 'Prompts', count: 5 },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(tab.id)
                    if (tab.id === 'components') setCategory('All')
                  }}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer',
                    active
                      ? 'bg-primary text-canvas shadow-xs'
                      : 'text-secondary hover:text-primary'
                  )}
                >
                  <span>{tab.label}</span>
                  <span className={cn('text-[11px]', active ? 'opacity-70' : 'text-muted')}>
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Pill Search Input */}
          {(activeTab === 'components' || activeTab === 'shaders' || activeTab === 'ai') && (
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search components"
                className="w-full rounded-full border border-hairline bg-surface py-1.5 pl-8 pr-12 text-xs text-primary placeholder:text-muted focus:border-strong focus:outline-none"
              />
              <button
                type="button"
                onClick={onOpenCommand}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted hover:text-primary cursor-pointer"
              >
                <Command className="inline h-2.5 w-2.5" />K
              </button>
            </div>
          )}
        </div>

        {/* Category Filter Chips Row */}
        {(activeTab === 'components' || activeTab === 'shaders' || activeTab === 'ai') && (
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              const count = categoryCounts[cat] || 0
              if (cat !== 'All' && count === 0) return null
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer',
                    active
                      ? 'bg-primary text-canvas'
                      : 'bg-elevated text-secondary hover:bg-subtle hover:text-primary'
                  )}
                >
                  <span>{cat}</span>
                  <span className={cn('text-[11px]', active ? 'opacity-70' : 'text-muted')}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Sub-views for Templates, Themes, SVG Logos & AI Prompts */}
      {activeTab === 'templates' && <TemplatesStudioView />}
      {activeTab === 'themes' && (
        <ThemesStudioView activeThemeId={activeThemeId} onApplyTheme={onApplyTheme} />
      )}
      {activeTab === 'svg' && <SvgStudioView embedded />}
      {activeTab === 'prompts' && <PromptVaultView embedded />}

      {/* 21st.dev 4-Column 4:3 Clean Grid */}
      {(activeTab === 'components' || activeTab === 'shaders' || activeTab === 'ai') && (
        <>
          {filtered.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-hairline py-16 text-center">
              <p className="text-sm font-medium text-primary">No components match "{search}"</p>
              <p className="mt-1 text-xs text-muted">Try another keyword or reset category filters.</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-x-3 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((comp) => {
                const isSaved = bookmarkedIds.includes(comp.id)
                return (
                  <div key={comp.id} className="group relative">
                    {/* Pure 4:3 Visual Frame (Zero visible text at rest) */}
                    <div
                      onClick={() => onOpenComponent(comp)}
                      className="relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-hairline bg-elevated/50 transition-all group-hover:border-strong group-hover:shadow-md"
                    >
                      <LiveComponentPreview slug={comp.slug} compact />

                      {/* Subtle top-right inspect affordance on hover */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onOpenComponent(comp)
                        }}
                        aria-label={`Open ${comp.name}`}
                        className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] font-medium text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 cursor-pointer"
                      >
                        Code <ExternalLink className="h-2.5 w-2.5" />
                      </button>
                    </div>

                    {/* Hover-Only Single-Line Metadata Row Directly Underneath */}
                    <div className="pointer-events-none absolute inset-x-0 -bottom-7 flex items-center justify-between gap-2 px-0.5 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => onOpenComponent(comp)}
                        className="flex min-w-0 items-center gap-1.5 text-left cursor-pointer"
                      >
                        <span
                          className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
                          style={{ backgroundColor: comp.author.color }}
                        >
                          {comp.author.name.slice(0, 2).toUpperCase()}
                        </span>
                        <span className="truncate text-[13px] font-medium text-primary">
                          {comp.name}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(comp.id)}
                        className={cn(
                          'inline-flex shrink-0 items-center gap-1 text-xs transition-colors cursor-pointer',
                          isSaved ? 'text-[#0055FF]' : 'text-muted hover:text-primary'
                        )}
                      >
                        <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-current')} />
                        <span>{formatCount(comp.likes + (isSaved ? 1 : 0))}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}
