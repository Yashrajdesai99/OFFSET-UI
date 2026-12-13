import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, Globe, Layers, Plus, Search, Sparkles, X } from 'lucide-react'
import {
  ComponentCategory,
  CuratedResource,
  RegistryComponent,
  ResourceCategory,
} from '../types/registry'
import { cn } from '../lib/utils'
import type { UnifiedResource } from '../data/unifiedCatalog'

interface CommandModalProps {
  open: boolean
  onClose: () => void
  components: RegistryComponent[]
  resources: CuratedResource[]
  unifiedResources?: UnifiedResource[]
  onSelectComponent: (c: RegistryComponent) => void
  onSelectUnifiedResource?: (u: UnifiedResource) => void
}

export function CommandPaletteModal({
  open,
  onClose,
  components,
  resources,
  unifiedResources = [],
  onSelectComponent,
  onSelectUnifiedResource,
}: CommandModalProps) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)

  const q = query.trim().toLowerCase()
  const unifiedMatches = unifiedResources
    .filter((u) => u.isOriginalCode && u.previewAvailable)
    .filter(
      (u) =>
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.unifiedCategory.toLowerCase().includes(q) ||
        u.sourceSlug.toLowerCase().includes(q) ||
        u.author.toLowerCase().includes(q) ||
        u.tags.some((t) => t.toLowerCase().includes(q))
    )
    .slice(0, 8)

  const compMatches = components
    .filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
    )
    .slice(0, 6)

  const resMatches = resources
    .filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.domain.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
    )
    .slice(0, 5)

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIdx(0)
    }
  }, [open])

  useEffect(() => {
    setActiveIdx(0)
  }, [query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) onClose()
      }
      if (!open) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown' && unifiedMatches.length > 0) {
        e.preventDefault()
        setActiveIdx((i) => (i + 1) % unifiedMatches.length)
      }
      if (e.key === 'ArrowUp' && unifiedMatches.length > 0) {
        e.preventDefault()
        setActiveIdx((i) => (i - 1 + unifiedMatches.length) % unifiedMatches.length)
      }
      if (e.key === 'Enter' && onSelectUnifiedResource && unifiedMatches[activeIdx]) {
        e.preventDefault()
        onSelectUnifiedResource(unifiedMatches[activeIdx])
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, unifiedMatches, activeIdx, onSelectUnifiedResource])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command search"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
            className="atelier-panel relative z-10 w-full max-w-xl overflow-hidden rounded-[4px] border border-strong bg-surface shadow-2xl"
          >
          <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
            <Search className="h-4 w-4 text-[#0038FF] dark:text-[#75B8FF]" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search specimens, frameworks, sources, or studios..."
              className="w-full bg-transparent font-mono text-xs text-primary placeholder:text-muted focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              className="rounded-[2px] border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted hover:text-primary cursor-pointer"
            >
              ESC
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
            {unifiedMatches.length > 0 && onSelectUnifiedResource && (
              <div>
                <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Specimens ({unifiedMatches.length})
                </p>
                <div className="space-y-1">
                  {unifiedMatches.map((u, idx) => {
                    const isActive = idx === activeIdx
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => {
                          onSelectUnifiedResource(u)
                          onClose()
                        }}
                        className="relative flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition focus:outline-none cursor-pointer"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="cmd-active-row"
                            transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                            className="absolute inset-0 rounded-xl border border-[var(--accent-primary)]/45 bg-elevated"
                          />
                        )}
                        <div className="relative z-10 flex items-center gap-2.5">
                          <Layers className="h-4 w-4 text-accent" />
                          <div>
                            <p className="text-xs font-medium text-primary">{u.name}</p>
                            <p className="text-[11px] text-secondary">
                              {u.unifiedCategory} · {u.sourceSlug}
                            </p>
                          </div>
                        </div>
                        <span className="relative z-10 font-mono text-[10px] text-muted">
                          {u.framework}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {compMatches.length > 0 && !onSelectUnifiedResource && (
              <div>
                <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Components ({compMatches.length})
                </p>
                <div className="space-y-1">
                  {compMatches.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onSelectComponent(c)
                        onClose()
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-elevated cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Layers className="h-4 w-4 text-accent" />
                        <div>
                          <p className="text-xs font-medium text-primary">{c.name}</p>
                          <p className="text-[11px] text-secondary">{c.category}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-muted">{c.inspiredBy}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {resMatches.length > 0 && (
              <div>
                <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Curated Directory ({resMatches.length})
                </p>
                <div className="space-y-1">
                  {resMatches.map((r) => (
                    <a
                      key={r.id}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 transition hover:bg-elevated"
                    >
                      <div className="flex items-center gap-2.5">
                        <Globe className="h-4 w-4 text-accent" />
                        <div>
                          <p className="text-xs font-medium text-primary">{r.name}</p>
                          <p className="text-[11px] text-secondary">{r.domain}</p>
                        </div>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-muted" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {unifiedMatches.length === 0 && compMatches.length === 0 && resMatches.length === 0 && (
              <div className="py-10 text-center text-xs text-muted">
                No matching specimens or directory sites for &ldquo;{query}&rdquo;
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-hairline bg-[var(--bg-secondary)] px-4 py-2 font-mono text-[10px] text-muted">
            <span>↑↓ Navigate · ↵ Open Specimen</span>
            <span>ESC Close</span>
          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

/* Submit Component or Directory Resource Modal */
interface SubmitModalProps {
  open: boolean
  onClose: () => void
  onAddResource: (r: CuratedResource) => void
  onAddComponent: (c: RegistryComponent) => void
}

export function SubmitModal({
  open,
  onClose,
  onAddResource,
  onAddComponent,
}: SubmitModalProps) {
  const [mode, setMode] = useState<'resource' | 'component'>('resource')

  // Resource form
  const [resName, setResName] = useState('')
  const [resUrl, setResUrl] = useState('')
  const [resCat, setResCat] = useState<Exclude<ResourceCategory, 'All'>>('UI Libraries')
  const [resDesc, setResDesc] = useState('')

  // Component form
  const [compName, setCompName] = useState('')
  const [compCat, setCompCat] = useState<Exclude<ComponentCategory, 'All'>>('AI chats')
  const [compDesc, setCompDesc] = useState('')
  const [compCode, setCompCode] = useState(
    `export function CustomWidget() {\n  return <div className="rounded-[4px] border border-hairline p-4">Hello OFFSET UI</div>\n}`
  )

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mode === 'resource') {
      if (!resName.trim() || !resUrl.trim()) return
      const cleanUrl = resUrl.startsWith('http') ? resUrl.trim() : `https://${resUrl.trim()}`
      const domain = cleanUrl.replace(/^https?:\/\//, '').split('/')[0]
      onAddResource({
        id: `user-res-${Date.now()}`,
        name: resName.trim(),
        url: cleanUrl,
        domain,
        category: resCat,
        badge: 'Custom',
        accent: '#6366f1',
        description: resDesc.trim() || 'Added to your personal local-first UI registry.',
        highlights: ['Community Pick', 'Bookmarked'],
        likes: 1,
        isUserSubmitted: true,
      })
      setResName('')
      setResUrl('')
      setResDesc('')
      onClose()
    } else {
      if (!compName.trim()) return
      const slug = compName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
      onAddComponent({
        id: `user-comp-${Date.now()}`,
        slug,
        name: compName.trim(),
        category: compCat,
        description: compDesc.trim() || 'Custom component saved to your local registry.',
        author: { name: 'You', handle: '@creator', badge: 'Local', color: '#0038FF' },
        tags: ['custom', 'local'],
        dependencies: ['motion', 'lucide-react'],
        installs: 1,
        likes: 1,
        publishedDate: new Date().toLocaleDateString('en-US'),
        isNew: true,
        inspiredBy: 'custom.local',
        cliCommand: `npx 21st@latest add ${slug}`,
        aiPrompt: `Build ${compName.trim()} using React, Tailwind CSS, and Motion.`,
        code: compCode,
        controls: [],
      })
      setCompName('')
      setCompDesc('')
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-lg rounded-[4px] border border-strong bg-surface p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4">
          <div>
            <h3 className="font-display text-lg font-medium text-primary">
              Add to Local Registry
            </h3>
            <p className="font-mono text-[11px] text-secondary">
              Saved locally in localStorage — ready to export anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-hairline text-secondary hover:text-primary cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-[3px] border border-hairline bg-canvas p-1 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode('resource')}
            className={cn(
              'rounded-[2px] py-1.5 uppercase tracking-wider font-medium transition cursor-pointer',
              mode === 'resource' ? 'bg-[#0038FF] text-white' : 'text-secondary hover:text-primary'
            )}
          >
            Curated Site / Library
          </button>
          <button
            type="button"
            onClick={() => setMode('component')}
            className={cn(
              'rounded-[2px] py-1.5 uppercase tracking-wider font-medium transition cursor-pointer',
              mode === 'component' ? 'bg-[#0038FF] text-white' : 'text-secondary hover:text-primary'
            )}
          >
            UI Component Snippet
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'resource' ? (
            <>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-secondary">Site Name</label>
                <input
                  required
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  placeholder="e.g. OriginKit"
                  className="w-full rounded-[3px] border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-[#0038FF] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-secondary">URL</label>
                  <input
                    required
                    value={resUrl}
                    onChange={(e) => setResUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-[3px] border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-[#0038FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-secondary">Category</label>
                  <select
                    value={resCat}
                    onChange={(e) => setResCat(e.target.value as typeof resCat)}
                    className="w-full rounded-[3px] border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-[#0038FF] focus:outline-none"
                  >
                    {[
                      'UI Libraries',
                      'Motion & 60fps',
                      'AI UI & Agents',
                      'SaaS & Landing',
                      'Icons & Logos',
                      'Prompts & Tools',
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-secondary">Description</label>
                <textarea
                  rows={2}
                  value={resDesc}
                  onChange={(e) => setResDesc(e.target.value)}
                  placeholder="What makes this resource worth bookmarking?"
                  className="w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-secondary">Component Name</label>
                  <input
                    required
                    value={compName}
                    onChange={(e) => setCompName(e.target.value)}
                    placeholder="e.g. Glass Pill Navbar"
                    className="w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-secondary">Category</label>
                  <select
                    value={compCat}
                    onChange={(e) => setCompCat(e.target.value as typeof compCat)}
                    className="w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-indigo-500 focus:outline-none"
                  >
                    {[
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
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-secondary">Description</label>
                <input
                  value={compDesc}
                  onChange={(e) => setCompDesc(e.target.value)}
                  placeholder="Short summary of interaction & behavior"
                  className="w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-xs text-primary focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-secondary">TSX Code</label>
                <textarea
                  rows={4}
                  value={compCode}
                  onChange={(e) => setCompCode(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-canvas p-3 font-mono text-[11px] text-primary focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-2 pt-2 font-mono text-[11px]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[3px] border border-hairline px-4 py-2 uppercase tracking-wider text-secondary hover:text-primary cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#0038FF] px-4 py-2 uppercase tracking-wider font-medium text-white hover:opacity-90 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Save to Registry
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
