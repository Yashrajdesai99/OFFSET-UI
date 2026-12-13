import { Component, Suspense, lazy, useEffect, useMemo, useRef, useState, type CSSProperties, type ErrorInfo, type ReactNode } from 'react'
import {
  AlertTriangle,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  LayoutGrid,
  Monitor,
  PanelLeft,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Terminal,
} from 'lucide-react'
import {
  INSPIRED_COMPONENTS,
  type InspoComponentSpec,
} from '../../data/sectionInspoData'
import { DustParticleDeletion } from './DustParticleDeletion'
import { SparkBadgeShowcase } from './SparkBadgeShowcase'
import { ShaderButtonsShowcase } from './ShaderButtonsShowcase'
import { GetStartedButtonShowcase } from './GetStartedButtonShowcase'
import { LiquidMetalButtonShowcase } from './LiquidMetalButtonShowcase'
import { TypographyVortexShowcase } from './TypographyVortexShowcase'
import { FreeIconsGlassDock } from './FreeIconsGlassDock'
import { CoverFlowShowcase } from './CoverFlowShowcase'
import { LogoClusterShowcase } from './LogoClusterShowcase'
import { FrostCloudShowcase } from './FrostCloudShowcase'
import { SkeletonCleanShowcase } from './SkeletonCleanShowcase'
import { OtpInputCleanShowcase } from './OtpInputCleanShowcase'
import { ClothingRailHeroShowcase } from './ClothingRailHeroShowcase'
import { ThreeDCardShowcase } from './ThreeDCardShowcase'
import { AuroraBackgroundShowcase } from './AuroraBackgroundShowcase'
import {
  renderReactBitsAnimation,
  type ReactBitsAnimId,
} from './ReactBitsAnimationsShowcases'
import {
  renderReactBitsFlagship,
  type ReactBitsFlagshipId,
} from './ReactBitsFlagshipShowcases'
import {
  renderReactBitsIndex,
  type ReactBitsIndexId,
} from './ReactBitsIndexShowcases'
import { REACT_BITS_FLAGSHIP_SPECS } from '../../data/reactBitsFlagshipData'
import { REACT_BITS_INDEX_SPECS } from '../../data/reactBitsIndexData'
import { THREEUI_40_SLUGS } from '../../data/threeUi40Slugs'
import { PreviewLoadingSkeleton } from '../preview/PreviewLoadingSkeleton'
import { cn } from '../../lib/utils'

const LazyComponentGalaxy3D = lazy(() => import('../3d/ComponentGalaxy3D'))
const LazyAshenPressShowcase = lazy(() => import('./AshenPressShowcase'))
const LazyWovenClothShowcase = lazy(() => import('./WovenClothShowcase'))
const LazyWarpFieldShowcase = lazy(() => import('./WarpFieldShowcase'))
const LazySylvaLivingWorldShowcase = lazy(() => import('./SylvaLivingWorldShowcase'))
const LazyBookshelfShowcase = lazy(() => import('./BookshelfShowcase'))
const LazyStructureFlowShowcase = lazy(() => import('./StructureFlowShowcase'))
const LazyThreeUI40Showcase = lazy(() =>
  import('./ThreeUI40Showcases').then((m) => ({ default: m.ThreeUI40Showcase }))
)

type ViewportMode = 'desktop' | 'tablet' | 'mobile'
type CardTab = 'preview' | 'timings' | 'code' | 'agent'
type ViewMode = 'docs' | 'list'
type BackdropPreset = 'grid' | 'obsidian' | 'indigo' | 'paper'

const FLAGSHIP_IDS = new Set<string>(REACT_BITS_FLAGSHIP_SPECS.map((s) => s.id))
const INDEX_IDS = new Set<string>(REACT_BITS_INDEX_SPECS.map((s) => s.id))
const THREEUI_40_INSPO_SET = new Set<string>(THREEUI_40_SLUGS.map((s) => `inspo--${s}`))

function buildAgentPrompt(spec: InspoComponentSpec): string {
  return `Integrate the "${spec.title}" React component into this project.

- Source file: ${spec.filePath}
- Category: ${spec.category} (${spec.animationTech})
- Reference URL: ${spec.inspiredByUrl}
- Key tokens/props: ${spec.tokens.join(', ')}

Usage example:
\`\`\`tsx
${spec.codeSnippet}
\`\`\`

Requirements:
1. Reuse the existing component at \`${spec.filePath}\` instead of rewriting it from scratch.
2. Ensure peer dependencies (such as \`motion\`, \`gsap\`, \`three\`, or \`ogl\` if imported) are installed.
3. Preserve \`prefers-reduced-motion\` and responsive container sizing.`
}

function renderInspiredComponent(id: InspoComponentSpec['id']) {
  switch (id) {
    case 'inspo--structure-flow':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading StructureFlowCollection particle dome..." />}
        >
          <LazyStructureFlowShowcase />
        </Suspense>
      )
    case 'inspo--bookshelf':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading BookshelfScene (7 volumes · Three.js r165)..." />}
        >
          <LazyBookshelfShowcase />
        </Suspense>
      )
    case 'inspo--sylva-living-world':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading SylvaLivingWorldScene (Three.js r149)..." />}
        >
          <LazySylvaLivingWorldShowcase />
        </Suspense>
      )
    case 'inspo--warp-field':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading WarpFieldBackground Three.js corridor..." />}
        >
          <LazyWarpFieldShowcase />
        </Suspense>
      )
    case 'inspo--woven-cloth':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading WovenCloth Verlet textile scene (Three.js r160)..." />}
        >
          <LazyWovenClothShowcase />
        </Suspense>
      )
    case 'inspo--ashen-press':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading AshenPress 3D shelf (Three.js r181)..." />}
        >
          <LazyAshenPressShowcase />
        </Suspense>
      )
    case 'inspo--typography-vortex':
      return <TypographyVortexShowcase />
    case 'inspo--liquid-metal-button':
      return <LiquidMetalButtonShowcase />
    case 'inspo--get-started-button':
      return <GetStartedButtonShowcase />
    case 'inspo--shader-buttons':
      return <ShaderButtonsShowcase />
    case 'inspo--spark-badge':
      return <SparkBadgeShowcase />
    case 'inspo--dust-particle-deletion':
      return <DustParticleDeletion />
    case 'inspo--free-icons-glass-dock':
      return <FreeIconsGlassDock />
    case 'inspo--cover-flow-3d':
      return <CoverFlowShowcase />
    case 'inspo--logo-cluster':
      return <LogoClusterShowcase />
    case 'inspo--frost-cloud':
      return <FrostCloudShowcase variant="frost" />
    case 'inspo--glow-cloud':
      return <FrostCloudShowcase variant="glow" />
    case 'inspo--skeleton-clean':
      return <SkeletonCleanShowcase />
    case 'inspo--otp-input-clean':
      return <OtpInputCleanShowcase />
    case 'inspo--clothing-rail-hero':
      return <ClothingRailHeroShowcase />
    case 'inspo--3d-card-effect':
      return <ThreeDCardShowcase />
    case 'inspo--aurora-background':
      return <AuroraBackgroundShowcase />
    case 'inspo--3d-galaxy-shader':
      return (
        <Suspense
          fallback={<PreviewLoadingSkeleton label="Loading Three.js + GLSL 3D Visualizer..." />}
        >
          <LazyComponentGalaxy3D className="h-[420px]" />
        </Suspense>
      )
    default:
      if (THREEUI_40_INSPO_SET.has(id)) {
        const slug = id.slice('inspo--'.length)
        return (
          <Suspense fallback={<PreviewLoadingSkeleton label={`Loading ThreeUI ${slug}...`} />}>
            <LazyThreeUI40Showcase slug={slug} />
          </Suspense>
        )
      }
      if (INDEX_IDS.has(id)) return renderReactBitsIndex(id as ReactBitsIndexId)
      return FLAGSHIP_IDS.has(id)
        ? renderReactBitsFlagship(id as ReactBitsFlagshipId)
        : renderReactBitsAnimation(id as ReactBitsAnimId)
  }
}

function ViewportStage({
  title,
  sourceUrl,
  children,
}: {
  title: string
  sourceUrl: string
  children: ReactNode
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '60px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={hostRef} className="min-h-[340px]">
      {inView ? (
        <ShowcaseErrorBoundary title={title} sourceUrl={sourceUrl}>
          {children}
        </ShowcaseErrorBoundary>
      ) : (
        <PreviewLoadingSkeleton label="Scroll near preview to mount live interactive canvas..." />
      )}
    </div>
  )
}

class ShowcaseErrorBoundary extends Component<
  { title: string; sourceUrl: string; children: ReactNode },
  { hasError: boolean; message: string; retryNonce: number }
> {
  state = { hasError: false, message: '', retryNonce: 0 }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error?.message || 'Unable to mount live WebGL/canvas preview.',
    }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {}

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[340px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-hairline bg-elevated/70 p-6 text-center">
          <AlertTriangle className="h-5 w-5 text-[var(--accent-coral)]" />
          <p className="text-sm font-medium text-primary">
            Preview recovery needed for {this.props.title}
          </p>
          <p className="max-w-md font-mono text-[11px] text-muted">{this.state.message}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() =>
                this.setState((s) => ({ hasError: false, message: '', retryNonce: s.retryNonce + 1 }))
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-primary hover:border-strong cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reload Preview
            </button>
            <a
              href={this.props.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline px-3 py-1.5 text-xs text-secondary hover:text-primary"
            >
              Original Source <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )
    }
    return <div key={this.state.retryNonce}>{this.props.children}</div>
  }
}

function InspiredComponentCard({ spec }: { spec: InspoComponentSpec }) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop')
  const [activeTab, setActiveTab] = useState<CardTab>('preview')
  const [copied, setCopied] = useState(false)
  const [copiedPrompt, setCopiedPrompt] = useState(false)

  const widthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
      ? 'mx-auto max-w-[768px]'
      : 'mx-auto max-w-[390px]'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(spec.codeSnippet)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline bg-elevated/40 px-5 py-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E8D9FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#202124] dark:bg-[#282438] dark:text-[#E8D9FF]">
              <Sparkles className="h-3 w-3 text-[#5B5CE2]" /> {spec.provenanceLabel}
            </span>
            <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] text-secondary">
              {spec.category}
            </span>
            <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted">
              {spec.animationTech}
            </span>
          </div>
          <h2 className="font-display text-xl font-bold tracking-tight text-primary">
            {spec.title}
          </h2>
          <p className="max-w-3xl text-xs leading-relaxed text-secondary">{spec.summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-hairline bg-surface p-0.5">
            {(
              [
                { id: 'preview', label: 'Preview', icon: Eye },
                { id: 'timings', label: 'Details', icon: Clock },
                { id: 'code', label: 'Code', icon: Code2 },
                { id: 'agent', label: 'Agent', icon: Bot },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    activeTab === tab.id
                      ? 'bg-[#5B5CE2] text-white'
                      : 'text-secondary hover:text-primary'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {activeTab === 'preview' && (
            <div className="inline-flex rounded-xl border border-hairline bg-surface p-0.5">
              {(
                [
                  { id: 'desktop', icon: Monitor },
                  { id: 'tablet', icon: Tablet },
                  { id: 'mobile', icon: Smartphone },
                ] as const
              ).map((vp) => {
                const Icon = vp.icon
                return (
                  <button
                    key={vp.id}
                    type="button"
                    aria-label={`${vp.id} viewport`}
                    onClick={() => setViewport(vp.id)}
                    className={cn(
                      'rounded-lg p-1.5 transition-colors cursor-pointer',
                      viewport === vp.id ? 'bg-elevated text-primary' : 'text-muted hover:text-primary'
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {activeTab === 'preview' && (
        <div className="bg-canvas/70 p-4 sm:p-6">
          <div className={cn('transition-all duration-300', widthClass)}>
            <ViewportStage title={spec.title} sourceUrl={spec.inspiredByUrl}>
              {renderInspiredComponent(spec.id)}
            </ViewportStage>
          </div>
        </div>
      )}

      {activeTab === 'timings' && (
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {spec.phases.map((phase) => (
              <div
                key={phase.window}
                className="rounded-xl border border-hairline bg-elevated/40 p-3.5"
              >
                <div className="font-mono text-[10px] font-semibold text-[#5B5CE2]">
                  {phase.window}
                </div>
                <div className="mt-1 text-xs font-bold text-primary">{phase.name}</div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-secondary">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'code' && (
        <div className="p-5">
          <div className="overflow-hidden rounded-xl border border-hairline bg-[#18191D]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-zinc-300">
              <span className="font-mono">{spec.filePath}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] text-white hover:bg-white/20 cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-[#B9DCC9]" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy snippet'}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-100">
              <code>{spec.codeSnippet}</code>
            </pre>
          </div>
        </div>
      )}

      {activeTab === 'agent' && (
        <div className="p-5">
          <div className="rounded-xl border border-[#5B5CE2]/25 bg-[#E8D9FF]/25 p-4 dark:bg-[#22242B]">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#5B5CE2]">
                <Bot className="h-3.5 w-3.5" /> Agent-Ready Integration Prompt
              </span>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard?.writeText(buildAgentPrompt(spec))
                  setCopiedPrompt(true)
                  setTimeout(() => setCopiedPrompt(false), 1600)
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B5CE2] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#494AC9] cursor-pointer"
              >
                {copiedPrompt ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copiedPrompt ? 'Copied Prompt' : 'Copy Prompt'}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-hairline bg-surface p-3 font-mono text-[11px] leading-relaxed text-primary">
              <code>{buildAgentPrompt(spec)}</code>
            </pre>
          </div>
        </div>
      )}
    </section>
  )
}

export function SectionInspoView() {
  const [viewMode, setViewMode] = useState<ViewMode>('docs')
  const [selectedCategory, setSelectedCategory] = useState<'All' | InspoComponentSpec['category']>('All')
  const [sourceFilter, setSourceFilter] = useState<'all' | 'index' | 'flagship' | 'reactbits' | 'own'>('all')
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<InspoComponentSpec['id']>(INSPIRED_COMPONENTS[0].id)
  const [docsTab, setDocsTab] = useState<CardTab>('preview')
  const [viewport, setViewport] = useState<ViewportMode>('desktop')
  const [replayNonce, setReplayNonce] = useState(0)
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedInstall, setCopiedInstall] = useState(false)
  const [copiedPrompt, setCopiedPrompt] = useState(false)

  // Inside-preview Customize drawer state
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [backdropPreset, setBackdropPreset] = useState<BackdropPreset>('grid')
  const [scale, setScale] = useState(1)
  const [paddingPx, setPaddingPx] = useState(16)

  const indexCount = REACT_BITS_INDEX_SPECS.length
  const flagshipCount = REACT_BITS_FLAGSHIP_SPECS.length
  const reactBitsAnimCount = useMemo(
    () =>
      INSPIRED_COMPONENTS.filter(
        (i) => i.id.startsWith('inspo--rb-') && !FLAGSHIP_IDS.has(i.id) && !INDEX_IDS.has(i.id)
      ).length,
    []
  )

  const categories = useMemo(() => {
    const unique = Array.from(new Set(INSPIRED_COMPONENTS.map((s) => s.category)))
    return ['All', ...unique] as const
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return INSPIRED_COMPONENTS.filter((item) => {
      const isRb = item.id.startsWith('inspo--rb-')
      const isIndex = INDEX_IDS.has(item.id)
      const isFlagship = FLAGSHIP_IDS.has(item.id)
      const matchesSource =
        sourceFilter === 'all' ||
        (sourceFilter === 'index' && isIndex) ||
        (sourceFilter === 'flagship' && isFlagship) ||
        (sourceFilter === 'reactbits' && isRb && !isFlagship && !isIndex) ||
        (sourceFilter === 'own' && !isRb)
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.creatorAttribution.toLowerCase().includes(q)
      return matchesSource && matchesCat && matchesQ
    })
  }, [sourceFilter, selectedCategory, query])

  const sidebarGroups = useMemo(() => {
    const groups = new Map<string, InspoComponentSpec[]>()
    for (const item of filtered) {
      const list = groups.get(item.category) ?? []
      list.push(item)
      groups.set(item.category, list)
    }
    return Array.from(groups.entries())
  }, [filtered])

  const activeSpec = useMemo(
    () => filtered.find((s) => s.id === activeId) ?? filtered[0] ?? INSPIRED_COMPONENTS[0],
    [filtered, activeId]
  )

  useEffect(() => {
    setReplayNonce(0)
  }, [activeSpec.id])

  const activeIdx = filtered.findIndex((s) => s.id === activeSpec.id)
  const prevSpec = activeIdx > 0 ? filtered[activeIdx - 1] : null
  const nextSpec = activeIdx >= 0 && activeIdx < filtered.length - 1 ? filtered[activeIdx + 1] : null

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row">
        {/* COLUMN 1: PERSISTENT REACTBITS SIDEBAR */}
        <aside className="shrink-0 border-b border-hairline py-5 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:w-[270px] lg:overflow-y-auto lg:border-r lg:border-b-0 lg:pr-4">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-[3px] border border-hairline bg-elevated p-0.5 font-mono text-[10.5px]">
              <button
                type="button"
                onClick={() => setViewMode('docs')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 uppercase tracking-wider font-medium transition cursor-pointer',
                  viewMode === 'docs'
                    ? 'bg-surface text-primary shadow-2xs'
                    : 'text-secondary hover:text-primary'
                )}
              >
                <PanelLeft className="h-3 w-3 text-[#0038FF] dark:text-[#75B8FF]" /> Explorer
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 uppercase tracking-wider font-medium transition cursor-pointer',
                  viewMode === 'list'
                    ? 'bg-surface text-primary shadow-2xs'
                    : 'text-secondary hover:text-primary'
                )}
              >
                <LayoutGrid className="h-3 w-3 text-[#0038FF] dark:text-[#75B8FF]" /> Gallery ({filtered.length})
              </button>
            </div>
            <span className="font-mono text-[10px] text-muted">
              {filtered.length} / {INSPIRED_COMPONENTS.length} live
            </span>
          </div>

          <div className="space-y-2 border-b border-hairline pb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search components..."
                className="w-full rounded-[3px] border border-hairline bg-surface py-2 pr-3 pl-8 font-mono text-xs text-primary placeholder:text-muted focus:border-[#0038FF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'all', label: `All (${INSPIRED_COMPONENTS.length})` },
                  { id: 'index', label: `New Index (${indexCount})` },
                  { id: 'flagship', label: `Flagship (${flagshipCount})` },
                  { id: 'reactbits', label: `Animations (${reactBitsAnimCount})` },
                  {
                    id: 'own',
                    label: `Studio (${INSPIRED_COMPONENTS.length - indexCount - flagshipCount - reactBitsAnimCount})`,
                  },
                ] as const
              ).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setSourceFilter(src.id)}
                  className={cn(
                    'rounded-[3px] border px-2 py-1 font-mono text-[10px] transition cursor-pointer',
                    sourceFilter === src.id
                      ? 'border-[#0038FF] bg-[#0038FF]/16 font-semibold text-primary'
                      : 'border-hairline bg-surface text-secondary hover:text-primary'
                  )}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>

          {viewMode === 'docs' ? (
            <nav
              aria-label="Showcase components"
              className="mt-4 flex gap-3 overflow-x-auto pb-2 lg:block lg:space-y-5 lg:overflow-x-visible no-scrollbar"
            >
              {sidebarGroups.map(([catName, items]) => (
                <div key={catName} className="shrink-0 lg:shrink">
                  <div className="mb-1.5 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                    {catName} ({items.length})
                  </div>
                  <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
                    {items.map((item) => {
                      const isActive = activeSpec.id === item.id
                      const is3DOrShader =
                        item.category === '3D Visualizer' || item.category === 'Shaders & WebGL'
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveId(item.id)
                              window.scrollTo({ top: 0 })
                            }}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-r-[3px] border-l-2 px-3 py-1.5 text-left text-xs transition cursor-pointer',
                              isActive
                                ? 'border-[#0038FF] bg-[#0038FF]/14 font-semibold text-primary'
                                : 'border-transparent text-secondary hover:border-hairline hover:bg-elevated/60 hover:text-primary'
                            )}
                          >
                            <span className="truncate">{item.title}</span>
                            {is3DOrShader && (
                              <span className="rounded-[2px] border border-hairline bg-elevated px-1.5 py-0.2 font-mono text-[9px] font-semibold text-[#75B8FF]">
                                GL
                              </span>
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
            <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'flex shrink-0 items-center justify-between rounded-r-[3px] border-l-2 px-3 py-1.5 text-left text-xs transition cursor-pointer',
                    selectedCategory === cat
                      ? 'border-[#0038FF] bg-[#0038FF]/14 font-semibold text-primary'
                      : 'border-transparent text-secondary hover:bg-elevated hover:text-primary'
                  )}
                >
                  <span className="truncate">{cat}</span>
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* COLUMN 2: CENTER MAIN STAGE */}
        <section className="min-w-0 flex-1 py-8 lg:px-10">
          {viewMode === 'docs' ? (
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span>Section Inspo</span>
                    <span>/</span>
                    <span>{activeSpec.category}</span>
                    <span>/</span>
                    <span className="font-mono font-medium text-[#0038FF] dark:text-[#75B8FF]">{activeSpec.animationTech}</span>
                  </div>
                  <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-primary sm:text-5xl">
                    {activeSpec.title}
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary">
                    {activeSpec.summary}
                  </p>
                </div>

                <a
                  href={activeSpec.inspiredByUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-secondary transition hover:border-strong hover:text-primary"
                >
                  Original Source <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Tab Bar + Inline Customize + Restart */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 rounded-[3px] border border-hairline bg-surface p-1">
                  {(
                    [
                      { id: 'preview', label: 'Live Preview', icon: Eye },
                      { id: 'timings', label: 'Details & Specs', icon: Clock },
                      { id: 'code', label: 'Code Playground', icon: Code2 },
                      { id: 'agent', label: 'Agent Prompt', icon: Bot },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDocsTab(tab.id)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-[2px] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider font-medium transition cursor-pointer',
                          docsTab === tab.id
                            ? 'bg-[#0038FF] text-white shadow-sm'
                            : 'text-secondary hover:text-primary'
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" /> {tab.label}
                      </button>
                    )
                  })}
                </div>

                {docsTab === 'preview' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCustomizeOpen((o) => !o)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider font-medium transition cursor-pointer',
                        customizeOpen
                          ? 'border-[#0038FF] bg-[#0038FF] text-white'
                          : 'border-hairline bg-surface text-primary hover:border-strong'
                      )}
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Controls
                    </button>

                    <div className="inline-flex items-center rounded-[3px] border border-hairline bg-surface p-0.5 text-muted">
                      {(
                        [
                          { id: 'desktop', icon: Monitor },
                          { id: 'tablet', icon: Tablet },
                          { id: 'mobile', icon: Smartphone },
                        ] as const
                      ).map((v) => {
                        const Icon = v.icon
                        return (
                          <button
                            key={v.id}
                            type="button"
                            aria-label={`${v.id} viewport`}
                            onClick={() => setViewport(v.id)}
                            className={cn(
                              'rounded-[2px] p-1.5 transition cursor-pointer',
                              viewport === v.id ? 'bg-elevated text-primary' : 'hover:text-primary'
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </button>
                        )
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setReplayNonce((n) => n + 1)}
                      className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Restart
                    </button>
                  </div>
                )}
              </div>

              {/* Framed Stage + Inline Customize Controls inside Preview */}
              {docsTab === 'preview' && (
                <div
                  id="inspo-preview"
                  className="mt-4 overflow-hidden rounded-[4px] border border-hairline bg-surface"
                >
                  <div
                    key={`${activeSpec.id}-${replayNonce}`}
                    style={
                      {
                        padding: `${paddingPx}px`,
                      } as CSSProperties
                    }
                    className={cn(
                      'mx-auto overflow-hidden transition-all duration-200',
                      viewport === 'desktop'
                        ? 'w-full'
                        : viewport === 'tablet'
                        ? 'max-w-[768px]'
                        : 'max-w-[390px]',
                      backdropPreset === 'grid' && 'bg-[#09090b] studio-grid-bg',
                      backdropPreset === 'obsidian' && 'bg-[#09090b]',
                      backdropPreset === 'indigo' &&
                        'bg-[radial-gradient(ellipse_at_center,rgba(91,92,226,0.22),#09090b_75%)]',
                      backdropPreset === 'paper' && 'bg-[#F8F7F3] text-[#202124]'
                    )}
                  >
                    <div
                      style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
                      className="transition-transform duration-150"
                    >
                      <ShowcaseErrorBoundary
                        key={activeSpec.id}
                        title={activeSpec.title}
                        sourceUrl={activeSpec.inspiredByUrl}
                      >
                        {renderInspiredComponent(activeSpec.id)}
                      </ShowcaseErrorBoundary>
                    </div>
                  </div>

                  {customizeOpen && (
                    <div className="border-t border-hairline bg-elevated/60 px-4 py-4 sm:px-5">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038FF] dark:text-[#75B8FF]">
                          Preview &amp; Animation Controls
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setBackdropPreset('grid')
                            setScale(1)
                            setPaddingPx(16)
                            setViewport('desktop')
                            setReplayNonce((n) => n + 1)
                          }}
                          className="font-mono text-[11px] text-secondary hover:text-primary cursor-pointer"
                        >
                          Reset Defaults
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1.5 block font-mono text-[10px] uppercase text-muted">
                            Stage Backdrop
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {(
                              [
                                { id: 'grid', label: 'Dot Grid' },
                                { id: 'obsidian', label: 'Obsidian' },
                                { id: 'indigo', label: 'Cobalt Glow' },
                                { id: 'paper', label: 'Daylight Lab' },
                              ] as const
                            ).map((preset) => (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => setBackdropPreset(preset.id)}
                                className={cn(
                                  'rounded-[3px] border px-2 py-1 font-mono text-[10px] transition cursor-pointer',
                                  backdropPreset === preset.id
                                    ? 'border-[#0038FF] bg-[#0038FF]/16 font-semibold text-primary'
                                    : 'border-hairline bg-surface text-secondary hover:text-primary'
                                )}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-muted">
                            <label htmlFor="inspo-scale">Zoom Scale</label>
                            <span className="text-primary">{scale.toFixed(2)}×</span>
                          </div>
                          <input
                            id="inspo-scale"
                            type="range"
                            min={0.75}
                            max={1.25}
                            step={0.05}
                            value={scale}
                            onChange={(e) => setScale(parseFloat(e.target.value))}
                            className="w-full accent-[#0038FF] cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-muted">
                            <label htmlFor="inspo-pad">Stage Padding</label>
                            <span className="text-primary">{paddingPx}px</span>
                          </div>
                          <input
                            id="inspo-pad"
                            type="range"
                            min={0}
                            max={40}
                            step={4}
                            value={paddingPx}
                            onChange={(e) => setPaddingPx(parseInt(e.target.value, 10))}
                            className="w-full accent-[#0038FF] cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {docsTab === 'timings' && (
                <div
                  id="inspo-preview"
                  className="mt-4 space-y-5 rounded-[4px] border border-hairline bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#0038FF] dark:text-[#75B8FF]">
                      {activeSpec.durationSpec}
                    </span>
                    <span className="rounded-[2px] border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#A8D6BF]">
                      {activeSpec.provenanceLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                    {activeSpec.phases.map((phase) => (
                      <div
                        key={phase.window}
                        className="rounded-[3px] border border-hairline bg-elevated/40 p-3.5"
                      >
                        <div className="font-mono text-[10px] font-semibold text-[#0038FF] dark:text-[#75B8FF]">
                          {phase.window}
                        </div>
                        <div className="mt-1 text-xs font-bold text-primary">{phase.name}</div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-secondary">
                          {phase.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                      Properties &amp; Design Tokens
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeSpec.tokens.map((tok) => (
                        <span
                          key={tok}
                          className="rounded-lg border border-hairline bg-elevated px-2.5 py-1 font-mono text-[11px] text-primary"
                        >
                          {tok}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {docsTab === 'code' && (
                <div id="inspo-preview" className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-hairline bg-surface px-4 py-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-primary">
                      <Terminal className="h-4 w-4 text-[#0038FF] dark:text-[#75B8FF]" />
                      <span>npm install motion gsap three ogl lucide-react</span>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard?.writeText(
                          'npm install motion gsap three ogl lucide-react'
                        )
                        setCopiedInstall(true)
                        setTimeout(() => setCopiedInstall(false), 1600)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-elevated px-2.5 py-1 font-mono text-[11px] text-primary hover:border-strong cursor-pointer"
                    >
                      {copiedInstall ? <Check className="h-3 w-3 text-[#A8D6BF]" /> : <Copy className="h-3 w-3" />}
                      {copiedInstall ? 'Copied' : 'Copy Install'}
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-[4px] border border-hairline bg-[#060A0B]">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-zinc-300">
                      <span className="font-mono">{activeSpec.filePath}</span>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard?.writeText(activeSpec.codeSnippet)
                          setCopiedCode(true)
                          setTimeout(() => setCopiedCode(false), 1600)
                        }}
                        className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white hover:bg-white/20 cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3 w-3 text-[#A8D6BF]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy snippet
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-100">
                      <code>{activeSpec.codeSnippet}</code>
                    </pre>
                  </div>
                </div>
              )}

              {docsTab === 'agent' && (
                <div
                  id="inspo-preview"
                  className="mt-4 rounded-[4px] border border-[#0038FF]/35 bg-[#0038FF]/8 p-5"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0038FF] dark:text-[#75B8FF]">
                        <Bot className="h-4 w-4" /> Agent-Ready Integration Prompt
                      </span>
                      <p className="mt-0.5 text-xs text-secondary">
                        Paste directly into Antigravity, Claude Code, Cursor, or Copilot to wire{' '}
                        <strong className="text-primary">{activeSpec.title}</strong>.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard?.writeText(buildAgentPrompt(activeSpec))
                        setCopiedPrompt(true)
                        setTimeout(() => setCopiedPrompt(false), 1600)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#0038FF] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-white hover:opacity-90 cursor-pointer"
                    >
                      {copiedPrompt ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedPrompt ? 'Copied Agent Prompt' : 'Copy Agent Prompt'}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded-[3px] border border-hairline bg-surface p-4 font-mono text-xs leading-relaxed text-primary">
                    <code>{buildAgentPrompt(activeSpec)}</code>
                  </pre>
                </div>
              )}

              {/* Motion Phases & Design Tokens */}
              <div className="mt-8 space-y-6">
                <div id="inspo-timings" className="rounded-[4px] border border-hairline bg-surface p-5">
                  <h2 className="font-display text-sm font-bold text-primary">
                    Motion &amp; Timing Architecture
                  </h2>
                  <p className="mt-1 font-mono text-[11px] text-muted">{activeSpec.durationSpec}</p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeSpec.phases.map((phase) => (
                      <div
                        key={phase.window}
                        className="rounded-[3px] border border-hairline bg-elevated/40 p-3"
                      >
                        <span className="font-mono text-[10px] font-semibold text-[#0038FF] dark:text-[#75B8FF]">
                          {phase.window}
                        </span>
                        <div className="mt-0.5 text-xs font-bold text-primary">{phase.name}</div>
                        <p className="mt-1 text-[11px] text-secondary">{phase.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div id="inspo-tokens" className="rounded-[4px] border border-hairline bg-surface p-5">
                  <h2 className="font-display text-sm font-bold text-primary">
                    Design Tokens &amp; Attribution
                  </h2>
                  <p className="mt-1 text-xs text-secondary">{activeSpec.creatorAttribution}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeSpec.tokens.map((tok) => (
                      <span
                        key={tok}
                        className="rounded-[2px] border border-hairline bg-elevated px-2.5 py-1 font-mono text-[11px] text-primary"
                      >
                        {tok}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  id="inspo-nav"
                  className="flex items-center justify-between gap-4 border-t border-hairline pt-6"
                >
                  {prevSpec ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(prevSpec.id)
                        window.scrollTo({ top: 0 })
                      }}
                      className="flex flex-col items-start rounded-xl border border-hairline bg-surface px-4 py-3 text-left transition hover:border-strong cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                        <ChevronLeft className="h-3 w-3" /> Previous
                      </span>
                      <span className="mt-0.5 text-sm font-semibold text-primary">
                        {prevSpec.title}
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextSpec && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(nextSpec.id)
                        window.scrollTo({ top: 0 })
                      }}
                      className="flex flex-col items-end rounded-xl border border-hairline bg-surface px-4 py-3 text-right transition hover:border-strong cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                        Next <ChevronRight className="h-3 w-3" />
                      </span>
                      <span className="mt-0.5 text-sm font-semibold text-primary">
                        {nextSpec.title}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-bold text-primary">
                  Interactive Component Showcases ({filtered.length})
                </h1>
              </div>
              {filtered.map((spec) => (
                <InspiredComponentCard key={spec.id} spec={spec} />
              ))}
            </div>
          )}
        </section>

        {/* COLUMN 3: REACTBITS "ON THIS PAGE" RIGHT STICKY OUTLINE RAIL */}
        {viewMode === 'docs' && (
          <aside className="hidden xl:block xl:w-[200px] xl:shrink-0 xl:py-8">
            <div className="sticky top-24 space-y-5 border-l border-hairline pl-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  On This Page
                </p>
                <ul className="mt-3 space-y-2 text-xs text-secondary">
                  <li>
                    <a href="#inspo-preview" className="hover:text-primary">
                      Preview &amp; Customize
                    </a>
                  </li>
                  <li>
                    <a href="#inspo-timings" className="hover:text-primary">
                      Motion &amp; Timings
                    </a>
                  </li>
                  <li>
                    <a href="#inspo-tokens" className="hover:text-primary">
                      Tokens &amp; Source
                    </a>
                  </li>
                  <li>
                    <a href="#inspo-nav" className="hover:text-primary">
                      Prev / Next Showcase
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-[4px] border border-hairline bg-surface p-3.5 text-xs">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038FF] dark:text-[#75B8FF]">OFFSET UI Spec</p>
                <p className="mt-1 font-semibold text-primary">{activeSpec.category}</p>
                <p className="mt-0.5 text-[11px] text-muted">{activeSpec.provenanceLabel}</p>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
