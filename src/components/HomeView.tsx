import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Copy,
  Eye,
  FolderKanban,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { OpticalMatrixStage } from './hero/OpticalMatrixStage'
import { RealComponentPreviewEngine } from './preview/RealComponentPreviewEngine'
import { CodeBlockViewer } from './unified/CodeBlockViewer'
import { type AmbientSceneId } from '../lib/ambientScenes'
import { tesseraAudio } from '../lib/audioSynth'
import { CURATED_RESOURCES } from '../data/directoryData'
import type { UnifiedCategory, UnifiedResource } from '../data/unifiedCatalog'
import type { PlaygroundTab } from './unified/UnifiedDetailView'
import { AppRoute } from '../types/registry'
import { cn, copyToClipboard } from '../lib/utils'

interface HomeViewProps {
  isDark?: boolean
  unifiedResources: UnifiedResource[]
  inspoCount: number
  curatedCount: number
  bookmarkedIds?: string[]
  soundEnabled: boolean
  onToggleSound: () => void
  onNavigate: (route: AppRoute) => void
  onBrowseLibrary: (category?: UnifiedCategory) => void
  onOpenCommand: () => void
  onOpenDocs: () => void
  onOpenInspo: () => void
  onOpenCurated: () => void
  onOpenCollections: () => void
  onOpenUnified: (resource: UnifiedResource, initialTab?: PlaygroundTab) => void
  onQuickInspect?: (resource: UnifiedResource) => void
  onNotify?: (title: string, detail?: string) => void
}

type StageInspectMode = 'preview' | 'code' | 'cli' | 'agent'

const FEATURED_SPECIMEN_IDS = [
  'kokonutui--particle-button',
  'cult-ui--dynamic-island',
  'threeui--woven-cloth',
  'border-beam--borderbeam',
  'threeui--japanese-tower',
  'threeui--orb-gallery',
]

const AGENT_STEPS = [
  {
    step: '01',
    title: 'Query Verified Index',
    detail: 'Search exact category, animation runtime, and MIT license provenance before generating UI.',
  },
  {
    step: '02',
    title: 'Inspect Original Code',
    detail: 'Read real React/TSX, CSS keyframes, and GLSL shaders stored separately from platform chrome.',
  },
  {
    step: '03',
    title: 'Copy Deterministic Spec',
    detail: 'Export exact npm dependencies, file paths, and exported props via [ AGENT PROMPT ].',
  },
  {
    step: '04',
    title: 'Render Isolated Preview',
    detail: 'Validate responsive viewport, reduced-motion, and WebGL disposal inside the live stage.',
  },
]

function buildDeterministicPrompt(item: UnifiedResource): string {
  const deps = item.dependencies.length > 0 ? item.dependencies.join(' ') : 'lucide-react'
  const primaryPath = item.originalFiles[0]?.targetPath ?? `src/components/${item.slug}.tsx`
  return [
    `Integrate authentic component "${item.name}" (${item.id}).`,
    `Source: ${item.sourceWebsite} by ${item.author} (${item.license})`,
    `Category: ${item.unifiedCategory} · Framework: ${item.framework}`,
    `Animation Runtime: ${item.animationLibrary}`,
    `Install Dependencies: npm install ${deps}`,
    `Target File: ${primaryPath}`,
    `Install Reference: ${item.installReference}`,
    `Behavior: ${item.interactionDetails}`,
    `Rule: Preserve original implementation, timing curves, and attribution without synthesizing fake replacements.`,
  ].join('\n')
}

export function HomeView({
  unifiedResources,
  inspoCount,
  curatedCount,
  bookmarkedIds = [],
  soundEnabled,
  onToggleSound,
  onNavigate,
  onBrowseLibrary,
  onOpenCommand,
  onOpenDocs,
  onOpenInspo,
  onOpenCurated,
  onOpenCollections,
  onOpenUnified,
  onQuickInspect,
  onNotify,
}: HomeViewProps) {
  const [sceneIndex, setSceneIndex] = useState<AmbientSceneId>(0)
  const [specimenIdx, setSpecimenIdx] = useState(0)
  const [stageMode, setStageMode] = useState<StageInspectMode>('preview')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const indexSectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    document.title = 'Tessera — [ LIVING UI MATRIX ]'
  }, [])

  const interactiveItems = useMemo(
    () => unifiedResources.filter((r) => r.previewAvailable && r.isOriginalCode && r.ingestedRef),
    [unifiedResources]
  )

  const featuredSpecimens = useMemo(() => {
    const byId = new Map(interactiveItems.map((i) => [i.id, i]))
    const picked = FEATURED_SPECIMEN_IDS.map((id) => byId.get(id)).filter(
      (item): item is UnifiedResource => Boolean(item)
    )
    if (picked.length >= 6) return picked
    const seen = new Set(picked.map((p) => p.id))
    for (const item of interactiveItems) {
      if (!seen.has(item.id)) {
        picked.push(item)
        seen.add(item.id)
      }
      if (picked.length >= 6) break
    }
    return picked
  }, [interactiveItems])

  const activeSpecimen = featuredSpecimens[specimenIdx] ?? featuredSpecimens[0]

  const categoryTaxonomy = useMemo(() => {
    const counts = new Map<
      UnifiedCategory,
      { total: number; original: number; reference: number; sample?: UnifiedResource }
    >()
    for (const item of unifiedResources) {
      const cat = item.unifiedCategory
      const prev = counts.get(cat) ?? { total: 0, original: 0, reference: 0, sample: undefined }
      prev.total += 1
      if (item.isOriginalCode) prev.original += 1
      else prev.reference += 1
      if (!prev.sample && item.previewAvailable) prev.sample = item
      counts.set(cat, prev)
    }
    return Array.from(counts.entries())
      .map(([category, stats]) => ({ category, ...stats }))
      .sort((a, b) => b.original - a.original || b.total - a.total)
  }, [unifiedResources])

  const directoryHighlights = useMemo(() => CURATED_RESOURCES.slice(0, 8), [])

  const codeTabs = useMemo(() => {
    if (!activeSpecimen) return []
    return activeSpecimen.filesContent.slice(0, 4).map((f) => ({
      label: f.relativePath.split('/').pop() ?? f.relativePath,
      path: f.targetPath,
      content: f.content,
    }))
  }, [activeSpecimen])

  const handleCopyText = async (key: string, text: string, title: string) => {
    await copyToClipboard(text)
    setCopiedId(key)
    onNotify?.(title, text.split('\n')[0])
    setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1600)
  }

  const cycleSpecimen = (delta: number) => {
    if (featuredSpecimens.length === 0) return
    tesseraAudio.playPinSelect()
    setSpecimenIdx((prev) => (prev + delta + featuredSpecimens.length) % featuredSpecimens.length)
  }

  const scrollToIndex = () => {
    tesseraAudio.playSceneShift()
    indexSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-canvas text-primary">
      <OpticalMatrixStage
        unifiedResources={unifiedResources}
        sceneIndex={sceneIndex}
        onChangeScene={setSceneIndex}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onNavigate={onNavigate}
        onBrowseCategory={(cat) => onBrowseLibrary(cat)}
        onOpenCommand={onOpenCommand}
        onOpenCollections={onOpenCollections}
        onOpenDocs={onOpenDocs}
        onQuickInspect={(res) => onQuickInspect?.(res)}
        onOpenUnified={onOpenUnified}
        onScrollToIndex={scrollToIndex}
      />

      {/* SECTION [ 01 ] — COMPONENT INDEX & INTERACTIVE SPECIMEN STAGE */}
      <section
        ref={indexSectionRef}
        id="tessera-index"
        className="relative overflow-hidden border-t border-hairline bg-canvas"
      >
        {/* Subtle Optical Reticle Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="h-[640px] w-[640px] rounded-full border border-hairline opacity-35" />
          <div className="absolute inset-20 rounded-full border border-hairline opacity-30" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          {/* Architectural Bracketed Chapter Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">
            <div className="flex items-center gap-6">
              <span className="text-primary">[ 01 ]</span>
              <span>[ COMPONENT INDEX ]</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline-flex items-center gap-2 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
                {interactiveItems.length} AUTHENTIC LIVE PRIMITIVES
              </span>
              <button
                type="button"
                onClick={() => onBrowseLibrary('All')}
                className="inline-flex items-center gap-1.5 text-primary transition hover:text-[#0038FF] dark:hover:text-[#75B8FF] cursor-pointer"
              >
                [ OPEN FULL EXPLORER <ArrowRight className="h-3 w-3" /> ]
              </button>
            </div>
          </div>

          {activeSpecimen && (
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Specimen Editorial Metadata & Carousel Controls */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    <span>
                      SPECIMEN 0{specimenIdx + 1} / 0{featuredSpecimens.length}
                    </span>
                    <span className="text-accent">{activeSpecimen.unifiedCategory}</span>
                  </div>

                  <h2
                    className="mt-5 text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
                    style={{ fontFamily: '"Encode Sans", sans-serif' }}
                  >
                    {activeSpecimen.name}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {activeSpecimen.description}
                  </p>

                  {/* 1px Hairline Telemetry Spec Table */}
                  <div className="mt-6 grid grid-cols-2 gap-px border border-hairline bg-hairline font-mono text-[11px]">
                    <div className="bg-canvas p-3">
                      <span className="block text-[9.5px] uppercase tracking-wider text-muted">
                        SOURCE REGISTRY
                      </span>
                      <span className="mt-1 block truncate text-primary">
                        {activeSpecimen.sourceSlug}
                      </span>
                    </div>
                    <div className="bg-canvas p-3">
                      <span className="block text-[9.5px] uppercase tracking-wider text-muted">
                        MOTION / RUNTIME
                      </span>
                      <span className="mt-1 block truncate text-primary">
                        {activeSpecimen.animationLibrary}
                      </span>
                    </div>
                    <div className="bg-canvas p-3">
                      <span className="block text-[9.5px] uppercase tracking-wider text-muted">
                        LICENSE &amp; STATUS
                      </span>
                      <span className="mt-1 block truncate text-[var(--accent-sage)]">
                        {activeSpecimen.verificationStatus} · MIT
                      </span>
                    </div>
                    <div className="bg-canvas p-3">
                      <span className="block text-[9.5px] uppercase tracking-wider text-muted">
                        AUTHOR
                      </span>
                      <span className="mt-1 block truncate text-primary">
                        {activeSpecimen.author}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Specimen Selector Rail & Primary Actions */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {featuredSpecimens.map((spec, idx) => {
                      const active = idx === specimenIdx
                      return (
                        <button
                          key={spec.id}
                          type="button"
                          onClick={() => {
                            tesseraAudio.playPinSelect()
                            setSpecimenIdx(idx)
                          }}
                          className={cn(
                            'flex items-center justify-between border px-2.5 py-2 text-left font-mono text-[10px] transition cursor-pointer',
                            active
                              ? 'border-[#0038FF] bg-[#0038FF]/12 text-primary'
                              : 'border-hairline bg-surface/60 text-secondary hover:border-strong hover:text-primary'
                          )}
                        >
                          <span className="truncate">{spec.name}</span>
                          <span className="ml-1.5 shrink-0 text-muted">0{idx + 1}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-secondary">
                      <button
                        type="button"
                        onClick={() => cycleSpecimen(-1)}
                        aria-label="Previous specimen"
                        className="inline-flex h-8 items-center gap-1 border border-hairline bg-surface px-2.5 text-primary transition hover:border-strong cursor-pointer"
                      >
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                      <span className="px-1.5 tabular-nums">
                        0{specimenIdx + 1} <span className="text-muted">—</span> 0
                        {featuredSpecimens.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => cycleSpecimen(1)}
                        aria-label="Next specimen"
                        className="inline-flex h-8 items-center gap-1 border border-hairline bg-surface px-2.5 text-primary transition hover:border-strong cursor-pointer"
                      >
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {onQuickInspect && (
                        <button
                          type="button"
                          onClick={() => onQuickInspect(activeSpecimen)}
                          className="inline-flex h-8 items-center gap-1.5 border border-hairline bg-surface px-3 font-mono text-[10px] uppercase tracking-[0.06em] text-primary transition hover:border-strong cursor-pointer"
                        >
                          <Eye className="h-3 w-3 text-[#0038FF] dark:text-[#75B8FF]" /> [ QUICK PEEK ]
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenUnified(activeSpecimen, 'preview')}
                        className="inline-flex h-8 items-center gap-1.5 bg-[#ECEEEB] px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#090B0C] transition hover:bg-white cursor-pointer"
                      >
                        OPEN PLAYGROUND <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Beveled Optical Stage + Instant [ LIVE / CODE / CLI / AGENT ] Switcher */}
              <div className="lg:col-span-7">
                <div className="border border-hairline bg-surface">
                  {/* Top Frame Control Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-canvas/85 px-4 py-2.5">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
                      <span className="text-primary">{activeSpecimen.slug}</span>
                      <span className="text-muted">· {activeSpecimen.framework}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
                      {(
                        [
                          { id: 'preview', label: '[ LIVE ]' },
                          { id: 'code', label: '[ CODE ]' },
                          { id: 'cli', label: '[ CLI ]' },
                          { id: 'agent', label: '[ AGENT PROMPT ]' },
                        ] as const
                      ).map((tab) => {
                        const active = stageMode === tab.id
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setStageMode(tab.id)}
                            className={cn(
                              'relative px-2.5 py-1 transition cursor-pointer',
                              active ? 'text-white' : 'text-secondary hover:text-primary'
                            )}
                          >
                            {active && (
                              <motion.span
                                layoutId="home-stage-mode-pill"
                                transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                                className="absolute inset-0 bg-[#0038FF]"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Interactive Stage Content */}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${activeSpecimen.id}-${stageMode}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {stageMode === 'preview' && activeSpecimen.ingestedRef && (
                        <div className="min-h-[380px] p-2 sm:p-3">
                          <RealComponentPreviewEngine
                            key={activeSpecimen.id}
                            item={activeSpecimen.ingestedRef}
                            eagerCompact
                          />
                        </div>
                      )}

                      {stageMode === 'code' && (
                        <div className="p-3">
                          {codeTabs.length > 0 ? (
                            <CodeBlockViewer
                              files={codeTabs}
                              maxHeightClass="max-h-[420px]"
                              copyLabel="COPY SOURCE"
                            />
                          ) : (
                            <div className="border border-hairline bg-canvas p-8 font-mono text-xs text-secondary">
                              Canonical source URL: {activeSpecimen.sourceUrl}
                            </div>
                          )}
                        </div>
                      )}

                      {stageMode === 'cli' && (
                        <div className="flex min-h-[380px] flex-col justify-between gap-6 bg-canvas p-6 font-mono">
                          <div className="space-y-4">
                            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted">
                              <Terminal className="h-3.5 w-3.5 text-[#0038FF] dark:text-[#75B8FF]" />
                              AUTHENTIC INSTALLATION &amp; DEPENDENCIES
                            </span>
                            <div className="flex items-center justify-between gap-3 border border-hairline bg-surface p-4 text-xs text-primary">
                              <code className="overflow-x-auto whitespace-nowrap">
                                {activeSpecimen.installReference}
                              </code>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyText(
                                    'stage-cli',
                                    activeSpecimen.installReference,
                                    'Copied install command'
                                  )
                                }
                                className="inline-flex shrink-0 items-center gap-1.5 border border-hairline px-2.5 py-1 text-[10px] text-primary hover:border-strong cursor-pointer"
                              >
                                {copiedId === 'stage-cli' ? (
                                  <Check className="h-3 w-3 text-[var(--accent-sage)]" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                {copiedId === 'stage-cli' ? 'COPIED' : 'COPY'}
                              </button>
                            </div>

                            {activeSpecimen.dependencies.length > 0 && (
                              <div className="border border-hairline bg-surface p-4 text-xs">
                                <p className="text-[10px] uppercase tracking-[0.1em] text-muted">
                                  NPM PACKAGES ({activeSpecimen.dependencies.length})
                                </p>
                                <p className="mt-2 text-secondary">
                                  npm install {activeSpecimen.dependencies.join(' ')}
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between border-t border-hairline pt-4 text-[11px] text-secondary">
                            <span>Target path: {activeSpecimen.originalFiles[0]?.targetPath ?? 'src/components'}</span>
                            <a
                              href={activeSpecimen.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-primary hover:underline"
                            >
                              ORIGINAL REPO <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      )}

                      {stageMode === 'agent' && (
                        <div className="flex min-h-[380px] flex-col justify-between gap-4 bg-canvas p-6 font-mono">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted">
                              <Bot className="h-3.5 w-3.5 text-[#0038FF] dark:text-[#75B8FF]" />
                              DETERMINISTIC AGENT INTEGRATION SPEC
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyText(
                                  'stage-agent',
                                  buildDeterministicPrompt(activeSpecimen),
                                  'Copied AI agent prompt'
                                )
                              }
                              className="inline-flex items-center gap-1.5 bg-[#0038FF] px-3 py-1 text-[10px] text-white hover:opacity-90 cursor-pointer"
                            >
                              {copiedId === 'stage-agent' ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              {copiedId === 'stage-agent' ? 'COPIED PROMPT' : 'COPY AGENT PROMPT'}
                            </button>
                          </div>
                          <pre className="flex-1 overflow-auto border border-hairline bg-surface p-4 text-[11px] leading-relaxed text-secondary">
                            <code>{buildDeterministicPrompt(activeSpecimen)}</code>
                          </pre>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION [ 02 ] — CATEGORY ARCHITECTURE (18 TAXONOMIES) */}
      <section className="border-t border-hairline bg-elevated/30">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">
            <div className="flex items-center gap-6">
              <span className="text-primary">[ 02 ]</span>
              <span>[ CATEGORY ARCHITECTURE ]</span>
            </div>
            <span className="text-muted">
              {categoryTaxonomy.length} TAXONOMIES · {unifiedResources.length} TOTAL ENTRIES
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
                style={{ fontFamily: '"Encode Sans", sans-serif' }}
              >
                Verified React primitives, interactive shaders, and design systems.
              </h2>
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-secondary">
                Original React/TSX, CSS, and Three.js implementations remain separated from
                reference-only inspiration entries. Open any taxonomy below to filter interactive
                code, inspect live viewports, or export launch kits.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => onBrowseLibrary('All')}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-1.5 text-primary transition hover:border-strong cursor-pointer"
                >
                  <Layers className="h-3 w-3 text-[#0038FF] dark:text-[#75B8FF]" />
                  EXPLORE ALL {interactiveItems.length} INTERACTIVE
                </button>
                <button
                  type="button"
                  onClick={onOpenInspo}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-1.5 text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
                >
                  <Sparkles className="h-3 w-3 text-[#0038FF] dark:text-[#75B8FF]" />
                  {inspoCount} MOTION &amp; SHADER EXHIBITIONS
                </button>
              </div>
            </div>
          </div>

          {/* 1px Hairline Taxonomy Matrix */}
          <div className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categoryTaxonomy.map((entry, idx) => (
              <button
                key={entry.category}
                type="button"
                onClick={() => {
                  tesseraAudio.playMatrixHover(idx % 22, Math.floor(idx / 6), entry.original > 0)
                  onBrowseLibrary(entry.category)
                }}
                className="group flex flex-col justify-between bg-canvas p-4 text-left transition hover:bg-surface cursor-pointer"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-primary group-hover:text-[#0038FF] dark:group-hover:text-[#75B8FF]">
                    {entry.category}
                  </p>
                  <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
                    <span>{entry.original > 0 ? `${entry.original} live` : 'Reference'}</span>
                    <span>{entry.total} items</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION [ 03 ] — CURATED ECOSYSTEM & AI AGENT WORKFLOW */}
      <section className="border-t border-hairline bg-canvas">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">
            <div className="flex items-center gap-6">
              <span className="text-primary">[ 03 ]</span>
              <span>[ CURATED ECOSYSTEM &amp; AGENT SKILL ]</span>
            </div>
            <button
              type="button"
              onClick={onOpenCurated}
              className="inline-flex items-center gap-1.5 text-primary transition hover:text-[#0038FF] dark:hover:text-[#75B8FF] cursor-pointer"
            >
              [ {curatedCount} AUDITED DIRECTORY SOURCES <ArrowRight className="h-3 w-3" /> ]
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Audited Directory Sources Ledger */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3
                  className="text-lg font-medium text-primary"
                  style={{ fontFamily: '"Encode Sans", sans-serif' }}
                >
                  Original Source Provenance Ledger
                </h3>
                <button
                  type="button"
                  onClick={onOpenCollections}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-secondary hover:text-primary cursor-pointer"
                >
                  <FolderKanban className="h-3 w-3 text-[#0038FF] dark:text-[#75B8FF]" />
                  Launch Kits ({bookmarkedIds.length} Saved)
                </button>
              </div>

              <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2">
                {directoryHighlights.map((site) => (
                  <a
                    key={site.id}
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between bg-canvas p-4 transition hover:bg-surface"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary group-hover:text-[#0038FF] dark:group-hover:text-[#75B8FF]">
                        <Globe className="h-3 w-3 text-muted" />
                        {site.name}
                      </span>
                      <ArrowUpRight className="h-3 w-3 text-muted group-hover:text-primary" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-secondary">
                      {site.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-wider text-muted">
                      <span>{site.category}</span>
                      <span>{site.domain}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Local Antigravity Agent Skill Integration */}
            <div className="flex flex-col justify-between border border-hairline bg-surface p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  <span className="inline-flex items-center gap-1.5 text-primary">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0038FF] dark:text-[#75B8FF]" />
                    LOCAL SKILL WORKFLOW
                  </span>
                  <span>.agents/skills/ui-library</span>
                </div>

                <h3
                  className="mt-4 text-xl font-medium text-primary"
                  style={{ fontFamily: '"Encode Sans", sans-serif' }}
                >
                  Built for humans and coding agents.
                </h3>

                <div className="mt-5 space-y-3">
                  {AGENT_STEPS.map((item) => (
                    <div key={item.step} className="flex gap-3 border-b border-hairline pb-3 last:border-b-0 last:pb-0">
                      <span className="font-mono text-[10px] text-[#0038FF] dark:text-[#75B8FF]">
                        [{item.step}]
                      </span>
                      <div>
                        <p className="text-xs font-medium text-primary">{item.title}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-secondary">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={onOpenDocs}
                  className="border border-hairline bg-canvas px-3 py-1.5 text-primary transition hover:border-strong cursor-pointer"
                >
                  [ ARCHITECTURE &amp; TOKENS ]
                </button>
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="bg-[#0038FF] px-3 py-1.5 text-white transition hover:opacity-90 cursor-pointer"
                >
                  [ COMMAND PALETTE ⌘K ]
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MINIMAL OPTICAL HUD FOOTER */}
      <footer className="border-t border-hairline bg-canvas px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] text-secondary">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold tracking-tight text-primary">Tessera</span>
            <span className="text-muted">[ LIVING UI MATRIX ]</span>
            <span className="hidden sm:inline text-muted">·</span>
            <span className="text-muted">
              {interactiveItems.length} INTERACTIVE PRIMITIVES · {curatedCount} SOURCES
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 text-secondary transition hover:text-primary cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-3 w-3 text-[#0038FF]" />
              ) : (
                <VolumeX className="h-3 w-3" />
              )}
              <span>{soundEnabled ? 'SOUND: ON' : 'SOUND: OFF'}</span>
            </button>
            <button
              type="button"
              onClick={() => onBrowseLibrary('All')}
              className="transition hover:text-primary cursor-pointer"
            >
              [ EXPLORER ]
            </button>
            <button
              type="button"
              onClick={onOpenInspo}
              className="transition hover:text-primary cursor-pointer"
            >
              [ SHADERS ]
            </button>
            <button
              type="button"
              onClick={onOpenCollections}
              className="transition hover:text-primary cursor-pointer"
            >
              [ KITS ]
            </button>
            <button
              type="button"
              onClick={onOpenDocs}
              className="transition hover:text-primary cursor-pointer"
            >
              [ DOCS ]
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
