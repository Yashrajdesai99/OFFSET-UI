import { useEffect, useState } from 'react'
import {
  Bookmark,
  Check,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  Home,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { RegistryComponent } from '../types/registry'
import { ControlValues, LiveComponentPreview } from './showcase/LiveComponents'
import { cn, copyToClipboard, formatCount } from '../lib/utils'

interface ComponentDetailViewProps {
  component: RegistryComponent
  allComponents: RegistryComponent[]
  isBookmarked: boolean
  onBack: () => void
  onSelectComponent: (c: RegistryComponent) => void
  onToggleBookmark: (id: string) => void
}

export function ComponentDetailView({
  component,
  allComponents,
  isBookmarked,
  onBack,
  onSelectComponent,
  onToggleBookmark,
}: ComponentDetailViewProps) {
  const [controlValues, setControlValues] = useState<ControlValues>({})
  const [activeTab, setActiveTab] = useState<'about' | 'controls'>('about')
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedCli, setCopiedCli] = useState(false)

  useEffect(() => {
    const defaults: ControlValues = {}
    component.controls.forEach((c) => {
      defaults[c.key] = c.defaultValue
    })
    setControlValues(defaults)
    setActiveTab('about')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [component])

  const related = allComponents
    .filter((c) => c.id !== component.id && c.category === component.category)
    .slice(0, 4)

  const fallbackRelated =
    related.length > 0 ? related : allComponents.filter((c) => c.id !== component.id).slice(0, 4)

  const handleCopyPrompt = async () => {
    await copyToClipboard(component.aiPrompt)
    setCopiedPrompt(true)
    setTimeout(() => setCopiedPrompt(false), 1600)
  }

  const handleCopyCode = async () => {
    await copyToClipboard(component.code)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 1600)
  }

  const handleCopyCli = async () => {
    await copyToClipboard(component.cliCommand)
    setCopiedCli(true)
    setTimeout(() => setCopiedCli(false), 1600)
  }

  const handleResetControls = () => {
    const defaults: ControlValues = {}
    component.controls.forEach((c) => {
      defaults[c.key] = c.defaultValue
    })
    setControlValues(defaults)
  }

  return (
    <div className="mx-auto max-w-[1140px] px-4 pt-6 pb-20 sm:px-6">
      {/* 21st.dev Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 hover:text-primary cursor-pointer"
        >
          <Home className="h-3.5 w-3.5" />
        </button>
        <ChevronRight className="h-3 w-3" />
        <button type="button" onClick={onBack} className="hover:text-primary cursor-pointer">
          Library
        </button>
        <ChevronRight className="h-3 w-3" />
        <span className="text-secondary">{component.category}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate font-medium text-primary">{component.name}</span>
      </nav>

      {/* Above-the-Fold 2-Column Hero Split */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Column (~35%) */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white"
              style={{ backgroundColor: component.author.color }}
            >
              {component.author.name.slice(0, 2).toUpperCase()}
            </span>
            <span className="text-sm font-medium text-primary">{component.author.name}</span>
            {component.isOriginKit && (
              <span className="rounded-full border border-hairline bg-elevated px-2 py-0.5 text-[10px] font-medium text-secondary">
                OriginKit
              </span>
            )}
          </div>

          <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {component.name}
          </h1>

          <div className="mt-2.5 flex items-center gap-2.5 text-xs text-secondary">
            <span>{component.category}</span>
            <span>•</span>
            <button
              type="button"
              onClick={() => onToggleBookmark(component.id)}
              className={cn(
                'inline-flex items-center gap-1 transition-colors cursor-pointer',
                isBookmarked ? 'text-[#0055FF]' : 'hover:text-primary'
              )}
            >
              <Bookmark className={cn('h-3.5 w-3.5', isBookmarked && 'fill-current')} />
              <span>{formatCount(component.likes + (isBookmarked ? 1 : 0))}</span>
            </button>
          </div>

          {/* Primary Blue Copy Prompt CTA (21st.dev signature) */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-2 rounded-full bg-[#0055FF] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0044CC] active:scale-95 cursor-pointer"
            >
              {copiedPrompt ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Prompt copied
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> Copy prompt
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-4 py-2.5 text-xs font-medium text-primary transition hover:border-strong hover:bg-elevated cursor-pointer"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" /> TSX copied
                </>
              ) : (
                <>
                  <Code2 className="h-3.5 w-3.5" /> Copy code
                </>
              )}
            </button>
          </div>

          {/* CLI Install Bar */}
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-hairline bg-elevated/60 px-3 py-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-muted" />
              <code className="truncate font-mono text-[11px] text-primary">
                {component.cliCommand}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyCli}
              className="shrink-0 text-[11px] font-medium text-secondary hover:text-primary cursor-pointer"
            >
              {copiedCli ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Right Column (~65%): Large Live Preview Stage */}
        <div className="lg:col-span-8">
          <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-hairline bg-elevated/40 shadow-sm">
            <LiveComponentPreview slug={component.slug} values={controlValues} />

            {component.controls.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab((t) => (t === 'controls' ? 'about' : 'controls'))}
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#09090B]/85 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur transition hover:bg-[#09090B] cursor-pointer"
              >
                <Sliders className="h-3 w-3" />
                {activeTab === 'controls' ? 'Hide controls' : 'Live controls'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hairline Divider with Active 2px Underline Tabs */}
      <div className="mt-10 border-b border-hairline">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={cn(
              'border-b-2 pb-3 text-sm font-medium transition-colors cursor-pointer',
              activeTab === 'about'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-primary'
            )}
          >
            About
          </button>
          {component.controls.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab('controls')}
              className={cn(
                'border-b-2 pb-3 text-sm font-medium transition-colors cursor-pointer',
                activeTab === 'controls'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-primary'
              )}
            >
              Playground Controls ({component.controls.length})
            </button>
          )}
        </div>
      </div>

      {/* Lower 2-Column Content Split */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Main Content (733px equivalent) */}
        <div className="space-y-8 lg:col-span-8">
          {activeTab === 'controls' && component.controls.length > 0 && (
            <div className="rounded-xl border border-hairline bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-primary">Interactive Props</h2>
                <button
                  type="button"
                  onClick={handleResetControls}
                  className="inline-flex items-center gap-1 text-xs text-muted hover:text-primary cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset defaults
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {component.controls.map((ctrl) => {
                  const val = controlValues[ctrl.key] ?? ctrl.defaultValue
                  return (
                    <div key={ctrl.key} className="space-y-1.5">
                      <label className="block text-xs font-medium text-secondary">
                        {ctrl.label}
                      </label>
                      {ctrl.type === 'text' && (
                        <input
                          value={String(val)}
                          onChange={(e) =>
                            setControlValues((p) => ({ ...p, [ctrl.key]: e.target.value }))
                          }
                          className="w-full rounded-lg border border-hairline bg-elevated px-3 py-1.5 text-xs text-primary focus:border-strong focus:outline-none"
                        />
                      )}
                      {ctrl.type === 'select' && (
                        <select
                          value={String(val)}
                          onChange={(e) =>
                            setControlValues((p) => ({ ...p, [ctrl.key]: e.target.value }))
                          }
                          className="w-full rounded-lg border border-hairline bg-elevated px-3 py-1.5 text-xs text-primary focus:border-strong focus:outline-none"
                        >
                          {ctrl.options?.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      )}
                      {ctrl.type === 'range' && (
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min={ctrl.min}
                            max={ctrl.max}
                            step={ctrl.step}
                            value={Number(val)}
                            onChange={(e) =>
                              setControlValues((p) => ({
                                ...p,
                                [ctrl.key]: Number(e.target.value),
                              }))
                            }
                            className="flex-1 accent-[#0055FF]"
                          />
                          <span className="font-mono text-xs text-primary">{String(val)}</span>
                        </div>
                      )}
                      {ctrl.type === 'boolean' && (
                        <button
                          type="button"
                          onClick={() =>
                            setControlValues((p) => ({ ...p, [ctrl.key]: !Boolean(val) }))
                          }
                          className={cn(
                            'h-6 w-10 rounded-full p-0.5 transition-colors cursor-pointer',
                            Boolean(val) ? 'bg-[#0055FF]' : 'bg-subtle'
                          )}
                        >
                          <span
                            className={cn(
                              'block h-5 w-5 rounded-full bg-white transition-transform',
                              Boolean(val) ? 'translate-x-4' : 'translate-x-0'
                            )}
                          />
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <div>
            <p className="text-sm leading-relaxed text-secondary">{component.description}</p>
          </div>

          {/* Code Block (21st.dev Usage.tsx white bordered card) */}
          <div>
            <h2 className="font-display text-lg font-bold text-primary">Code</h2>
            <p className="mt-1 text-xs text-muted">
              How {component.name} is used in React + Vite. Drop into your project or copy the AI
              prompt above.
            </p>

            <div className="mt-3 overflow-hidden rounded-xl border border-hairline bg-surface">
              <div className="flex items-center justify-between border-b border-hairline bg-elevated/50 px-4 py-2.5">
                <span className="font-mono text-xs text-secondary">Usage.tsx</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-2.5 py-1 text-[11px] font-medium text-primary hover:border-strong cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-[420px] overflow-auto p-4 font-mono text-xs leading-relaxed text-primary">
                <code>{component.code}</code>
              </pre>
            </div>
          </div>

          {/* Dependencies */}
          <div>
            <h3 className="text-sm font-semibold text-primary">Dependencies</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {component.dependencies.length > 0 ? (
                component.dependencies.map((dep) => (
                  <span
                    key={dep}
                    className="rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-xs text-secondary"
                  >
                    {dep}
                  </span>
                ))
              ) : (
                <span className="rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  Zero external dependencies
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Metadata Sidebar (21st.dev 5-row complementary sidebar) */}
        <aside className="space-y-3 lg:col-span-4">
          <div className="rounded-xl border border-hairline bg-surface p-5 space-y-3.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted">Author</span>
              <span className="font-medium text-primary">{component.author.handle}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Category</span>
              <span className="font-medium text-primary">{component.category}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">License</span>
              <span className="font-medium text-primary">MIT License</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted">Source</span>
              <a
                href={`https://${component.inspiredBy}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 truncate font-medium text-[#0055FF] hover:underline"
              >
                {component.inspiredBy} <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Published</span>
              <span className="font-medium text-primary">{component.publishedDate}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Discovery Grid: More in Category */}
      <div className="mt-16 border-t border-hairline pt-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-primary">
            More in {component.category}
          </h2>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-medium text-muted hover:text-primary cursor-pointer"
          >
            View all &gt;
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {fallbackRelated.map((item) => (
            <div key={item.id} className="group relative">
              <div
                onClick={() => onSelectComponent(item)}
                className="flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-hairline bg-elevated/40 transition group-hover:border-strong"
              >
                <LiveComponentPreview slug={item.slug} compact />
              </div>
              <div className="mt-2 flex items-center justify-between px-0.5">
                <span className="truncate text-xs font-medium text-primary">{item.name}</span>
                <span className="text-[11px] text-muted">{formatCount(item.likes)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
