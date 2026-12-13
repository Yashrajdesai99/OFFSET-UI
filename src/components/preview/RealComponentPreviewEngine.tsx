import React, { Suspense, useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertTriangle,
  ExternalLink,
  Laptop,
  Maximize2,
  Minimize2,
  Moon,
  Play,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Tablet,
} from 'lucide-react'
import type { IngestedCatalogItem } from '../../data/ingestedCatalog'
import { cn } from '../../lib/utils'
import { renderOriginalComponentById } from './originalPreviewRegistry'
import { PreviewLoadingSkeleton } from './PreviewLoadingSkeleton'

export type PreviewViewport = 'desktop' | 'tablet' | 'mobile'
export type StageBackdropPreset = 'canvas' | 'grid' | 'elevated' | 'paper'

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

class IsolatedPreviewBoundary extends React.Component<
  { children: React.ReactNode; componentName: string; sourceUrl: string },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; componentName: string; sourceUrl: string }) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unknown runtime error inside isolated preview.',
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[180px] w-full flex-col items-center justify-center gap-2 rounded-xl border border-hairline bg-elevated p-5 text-center">
          <AlertTriangle className="h-5 w-5 text-[var(--accent-coral)]" />
          <p className="text-xs font-medium text-primary">
            Isolated preview failed for {this.props.componentName}
          </p>
          <p className="max-w-md font-mono text-[11px] text-muted">{this.state.message}</p>
          <a
            href={this.props.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            Inspect original source <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )
    }
    return this.props.children
  }
}

interface RealComponentPreviewEngineProps {
  item: IngestedCatalogItem
  compact?: boolean
  eagerCompact?: boolean
  defaultViewport?: PreviewViewport
}

/**
 * Heavy WebGL, Three.js, and embedded HTML-document scenes that trigger GPU
 * context exhaustion or iframe jank when many mount simultaneously in thumbnail grids.
 * In compact grid cards these remain zero-lag until hovered/clicked (1 active at a time),
 * while eagerCompact (Hero) and full Playground always mount live immediately.
 */
const HEAVY_GPU_OR_IFRAME_IDS = new Set<string>([
  'threeui--3d-paper',
  'threeui--japanese-tower',
  'threeui--landscape',
  'threeui--temple-night',
  'threeui--kibori-assets',
  'threeui--dark-souls-holo-card',
  'threeui--orb-gallery',
  'threeui--brand-orbs',
  'threeui--character-carousel',
  'threeui--energy-orb',
  'threeui--constellation-field',
  'threeui--portal-field',
  'threeui--predictive-arc',
  'threeui--matrix-field',
  'threeui--crt',
  'threeui--liquid-form',
  'threeui--elements',
  'threeui--skeuomorphic-toggle',
  'threeui--koi-studies',
  'threeui--sketchbook',
  'threeui--globe-study',
  'threeui--semantic-bloom',
  'threeui--section-pocket-heroes',
  'threeui--etale-numeral-plates',
  'threeui--ashen-press',
  'threeui--woven-cloth',
  'threeui--warp-field',
  'threeui--sylva-living-world',
  'threeui--bookshelf',
  'threeui--structure-flow',
  'kokonutui--dot-field',
  'kokonutui--flow-field',
  'kokonutui--topo-background',
  'cult-ui--canvas-fractal-grid',
  'cult-ui--three-d-carousel',
  'eldoraui--hacker-background',
  'originkit--hexagon-hyperspace',
  'originkit--satin-crescent-bloom',
  'originkit--crystal-glow',
])

function CompactGpuStageGate({
  item,
  children,
}: {
  item: IngestedCatalogItem
  children: React.ReactNode
}) {
  const [hoveredActive, setHoveredActive] = useState(false)
  const [pinnedActive, setPinnedActive] = useState(false)
  const isLive = pinnedActive || hoveredActive
  const timerRef = React.useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleEnter = () => {
    if (pinnedActive) return
    timerRef.current = window.setTimeout(() => {
      setHoveredActive(true)
    }, 180)
  }

  const handleLeave = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (!pinnedActive) setHoveredActive(false)
  }

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={(e) => e.stopPropagation()}
      className="preview-compact relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      {isLive ? (
        <IsolatedPreviewBoundary componentName={item.name} sourceUrl={item.sourceUrl}>
          <Suspense fallback={<PreviewLoadingSkeleton compact />}>
            <div className="flex h-full w-full items-center justify-center">{children}</div>
          </Suspense>
        </IsolatedPreviewBoundary>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-surface p-5 text-center studio-grid-bg">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(0, 56, 255, 0.16), rgba(117, 184, 255, 0.06) 48%, transparent 74%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-28 w-28 rounded-full border border-[var(--accent-primary)]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-44 w-44 rounded-full border border-hairline"
          />

          <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas/85 px-2.5 py-0.5 font-mono text-[10px] text-secondary backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
            {item.animationLibrary}
          </span>

          <p className="relative z-10 max-w-[210px] truncate text-xs font-medium text-primary">
            {item.name}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setPinnedActive(true)
            }}
            className="btn-tactile relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/45 bg-[var(--accent-primary)]/12 px-3.5 py-1.5 font-mono text-[10px] font-medium text-primary hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)] cursor-pointer"
          >
            <Play className="h-2.5 w-2.5 fill-current" /> Run Live Scene
          </button>
          <span className="relative z-10 font-mono text-[9px] text-muted">
            Hover to wake WebGL canvas
          </span>
        </div>
      )}
    </div>
  )
}

const ACCENT_SWATCHES = [
  { name: 'Cobalt Pulse', hex: '#0038FF' },
  { name: 'Optical Ice', hex: '#75B8FF' },
  { name: 'Periwinkle', hex: '#9290FF' },
  { name: 'Sage Signal', hex: '#A8D6BF' },
  { name: 'Signal Amber', hex: '#FF9877' },
]

export function RealComponentPreviewEngine({
  item,
  compact = false,
  eagerCompact = false,
  defaultViewport = 'desktop',
}: RealComponentPreviewEngineProps) {
  const [viewport, setViewport] = useState<PreviewViewport>(defaultViewport)
  const [surfaceTheme, setSurfaceTheme] = useState<'dark' | 'light'>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  )
  const [mountKey, setMountKey] = useState(0)
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [backdropPreset, setBackdropPreset] = useState<StageBackdropPreset>('grid')
  const [scale, setScale] = useState<number>(1)
  const [paddingPx, setPaddingPx] = useState<number>(28)
  const [accentHex, setAccentHex] = useState<string>('#0038FF')

  useEffect(() => {
    if (!isFullscreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setIsFullscreen(false)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [isFullscreen])

  const originalNode = item.previewAvailable ? renderOriginalComponentById(item.id) : null

  if (item.verificationStatus === 'Reference Only' || !item.previewAvailable || !originalNode) {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex min-h-[190px] w-full flex-col items-center justify-center gap-2.5 rounded-xl border border-hairline bg-elevated/60 p-5 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[10px] font-medium text-[var(--accent-coral)]">
          <ShieldAlert className="h-3 w-3" />
          {item.verificationStatus}
        </span>
        <p className="text-xs font-medium text-primary">{item.name}</p>
        <p className="max-w-sm text-[11px] leading-relaxed text-secondary">
          {item.interactionDetails}
        </p>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface px-3 py-1.5 text-[11px] font-medium text-primary hover:border-strong"
        >
          Open Original Source <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    )
  }

  const viewportWidthClass =
    viewport === 'mobile'
      ? 'w-[375px] max-w-full'
      : viewport === 'tablet'
      ? 'w-[768px] max-w-full'
      : 'w-full'

  if (compact) {
    if (!eagerCompact && HEAVY_GPU_OR_IFRAME_IDS.has(item.id)) {
      return <CompactGpuStageGate item={item}>{originalNode}</CompactGpuStageGate>
    }
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="preview-compact relative flex h-full w-full items-center justify-center overflow-hidden p-2.5"
      >
        <IsolatedPreviewBoundary componentName={item.name} sourceUrl={item.sourceUrl}>
          <Suspense fallback={<PreviewLoadingSkeleton compact />}>
            <div className="flex h-full w-full items-center justify-center">{originalNode}</div>
          </Suspense>
        </IsolatedPreviewBoundary>
      </div>
    )
  }

  const effectiveTheme = backdropPreset === 'paper' ? 'light' : surfaceTheme
  const resetCustomize = () => {
    setBackdropPreset('grid')
    setScale(1)
    setPaddingPx(28)
    setAccentHex('#0038FF')
    setSurfaceTheme(
      typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light'
    )
    setViewport('desktop')
    setMountKey((k) => k + 1)
  }

  const stageContent = (
    <div
      id="stage-preview"
      onClick={(e) => e.stopPropagation()}
      className={cn(
        'flex flex-col overflow-hidden border border-hairline bg-surface',
        isFullscreen ? 'fixed inset-4 z-[100] rounded-[4px] shadow-2xl' : 'rounded-[4px]'
      )}
    >
      {/* Playground Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-elevated/70 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                item.verificationStatus === 'Verified'
                  ? 'bg-[#FF3B30]'
                  : 'bg-[var(--accent-primary)]'
              )}
            />
            {item.verificationStatus}
          </span>
          <span className="font-mono text-[11px] text-muted">{item.animationLibrary}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCustomizeOpen((o) => !o)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer',
              customizeOpen
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                : 'border-hairline bg-surface text-secondary hover:border-strong hover:text-primary'
            )}
          >
            <SlidersHorizontal className="h-3 w-3" />
            Controls
          </button>

          <div className="inline-flex items-center rounded-lg border border-hairline bg-surface p-0.5">
            {(
              [
                { id: 'desktop', icon: Laptop, label: 'Desktop' },
                { id: 'tablet', icon: Tablet, label: 'Tablet' },
                { id: 'mobile', icon: Smartphone, label: 'Mobile' },
              ] as const
            ).map((v) => {
              const Icon = v.icon
              const active = viewport === v.id
              return (
                <button
                  key={v.id}
                  type="button"
                  title={`${v.label} viewport`}
                  aria-label={`${v.label} viewport`}
                  onClick={() => setViewport(v.id)}
                  className={cn(
                    'rounded-md p-1.5 transition cursor-pointer',
                    active ? 'bg-elevated text-primary border border-hairline' : 'text-muted hover:text-primary border border-transparent'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              )
            })}
          </div>

          <button
            type="button"
            title="Toggle stage theme"
            aria-label="Toggle stage theme"
            onClick={() => {
              const nextTheme = surfaceTheme === 'dark' ? 'light' : 'dark'
              setSurfaceTheme(nextTheme)
              setBackdropPreset(nextTheme === 'light' ? 'paper' : 'grid')
            }}
            className="rounded-lg border border-hairline bg-surface p-1.5 text-secondary hover:border-strong hover:text-primary cursor-pointer"
          >
            {effectiveTheme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            title="Replay animation & reset state"
            onClick={() => setMountKey((k) => k + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-surface px-2.5 py-1 text-[11px] font-medium text-secondary hover:border-strong hover:text-primary cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>

          <button
            type="button"
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
            aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Open fullscreen preview'}
            onClick={() => setIsFullscreen((f) => !f)}
            className="inline-flex items-center justify-center rounded-lg border border-hairline bg-surface p-1.5 text-secondary hover:border-strong hover:text-primary cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div
        className={cn(
          'flex w-full flex-1 items-center justify-center overflow-auto bg-canvas/85 p-4 sm:p-6',
          isFullscreen ? 'min-h-0' : 'min-h-[390px]'
        )}
      >
        <div
          key={`${item.id}-${mountKey}`}
          style={
            {
              padding: `${paddingPx}px`,
              '--accent-blue': accentHex,
              '--accent-primary': accentHex,
              '--ring': accentHex,
            } as CSSProperties
          }
          className={cn(
            'mx-auto flex items-center justify-center overflow-hidden rounded-[4px] border transition-all duration-200',
            isFullscreen ? 'min-h-[420px]' : 'min-h-[310px]',
            viewportWidthClass,
            effectiveTheme === 'dark'
              ? 'dark border-white/[0.10] text-[#F2F2F2]'
              : 'border-black/[0.12] bg-[#F4F4F0] text-[#111315]',
            backdropPreset === 'grid' && effectiveTheme === 'dark' && 'bg-[#030506] studio-grid-bg',
            backdropPreset === 'grid' && effectiveTheme === 'light' && 'bg-[#F4F4F0] studio-grid-bg',
            backdropPreset === 'canvas' && effectiveTheme === 'dark' && 'bg-[#000000]',
            backdropPreset === 'elevated' && effectiveTheme === 'dark' && 'bg-[#0C1214]',
            backdropPreset === 'paper' && 'bg-[#F4F4F0]'
          )}
        >
          <IsolatedPreviewBoundary componentName={item.name} sourceUrl={item.sourceUrl}>
            <Suspense
              fallback={<PreviewLoadingSkeleton label={`Loading ${item.name}...`} />}
            >
              <div
                style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
                className="flex w-full items-center justify-center transition-transform duration-150"
              >
                {originalNode}
              </div>
            </Suspense>
          </IsolatedPreviewBoundary>
        </div>
      </div>

      {/* Inline Playground Controls Drawer */}
      {customizeOpen && (
        <div
          id="stage-customize"
          className="border-t border-hairline bg-elevated/70 px-4 py-4 sm:px-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
              Stage Configuration
            </span>
            <button
              type="button"
              onClick={resetCustomize}
              className="font-mono text-[11px] text-secondary hover:text-primary cursor-pointer"
            >
              Reset Defaults
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Background Options */}
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase text-muted">
                Background Surface
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'grid', label: 'Matrix Grid' },
                    { id: 'canvas', label: 'Obsidian #000' },
                    { id: 'elevated', label: 'Slate #0C1214' },
                    { id: 'paper', label: 'Daylight Lab' },
                  ] as const
                ).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setBackdropPreset(preset.id)
                      setSurfaceTheme(preset.id === 'paper' ? 'light' : 'dark')
                    }}
                    className={cn(
                      'rounded-[3px] border px-2 py-1 font-mono text-[10px] transition cursor-pointer',
                      backdropPreset === preset.id
                        ? 'border-[var(--accent-primary)] bg-surface text-primary'
                        : 'border-hairline bg-surface/60 text-secondary hover:text-primary'
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Zoom Scale Slider */}
            <div>
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-muted">
                <label htmlFor={`scale-${item.id}`}>Scale</label>
                <span className="text-primary">{scale.toFixed(2)}×</span>
              </div>
              <input
                id={`scale-${item.id}`}
                type="range"
                min={0.75}
                max={1.3}
                step={0.05}
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>

            {/* Stage Padding Slider */}
            <div>
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase text-muted">
                <label htmlFor={`pad-${item.id}`}>Padding</label>
                <span className="text-primary">{paddingPx}px</span>
              </div>
              <input
                id={`pad-${item.id}`}
                type="range"
                min={8}
                max={48}
                step={4}
                value={paddingPx}
                onChange={(e) => setPaddingPx(parseInt(e.target.value, 10))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>

            {/* Accent Color Swatches */}
            <div>
              <span className="mb-1.5 block font-mono text-[10px] uppercase text-muted">
                Accent Token
              </span>
              <div className="flex items-center gap-2">
                {ACCENT_SWATCHES.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    title={sw.name}
                    aria-label={`Accent ${sw.name}`}
                    onClick={() => setAccentHex(sw.hex)}
                    className={cn(
                      'h-5 w-5 rounded-full border-2 transition cursor-pointer',
                      accentHex === sw.hex
                        ? 'scale-110 border-primary'
                        : 'border-transparent opacity-80 hover:opacity-100'
                    )}
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  if (isFullscreen && typeof document !== 'undefined') {
    return createPortal(
      <>
        <div
          aria-hidden="true"
          onClick={() => setIsFullscreen(false)}
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-md"
        />
        {stageContent}
      </>,
      document.body
    )
  }

  return stageContent
}
