import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Volume2, VolumeX } from 'lucide-react'
import { AmbientWorldCanvas } from '../AmbientWorldCanvas'
import { AMBIENT_SCENES, type AmbientSceneId } from '../../lib/ambientScenes'
import { tesseraAudio } from '../../lib/audioSynth'
import type { UnifiedCategory, UnifiedResource } from '../../data/unifiedCatalog'
import type { PlaygroundTab } from '../unified/UnifiedDetailView'
import { AppRoute } from '../../types/registry'
import { cn } from '../../lib/utils'

interface PinSpec {
  id: string
  label: string
  resourceId: string
  col: number
  row: number
  box: { left: string; top: string; width: string; height: string }
  elbowDir: 'up-left' | 'up-right'
  labelAlign: 'left' | 'right'
}

const MATRIX_COLS = 22
const MATRIX_ROWS = 10

const SPECIMEN_PINS: PinSpec[] = [
  {
    id: 'pin-particle-button',
    label: 'PARTICLE BUTTON',
    resourceId: 'kokonutui--particle-button',
    col: 7,
    row: 2,
    box: { left: '28.27%', top: '29.37%', width: '12.50%', height: '10.05%' },
    elbowDir: 'up-left',
    labelAlign: 'left',
  },
  {
    id: 'pin-dynamic-island',
    label: 'DYNAMIC ISLAND',
    resourceId: 'cult-ui--dynamic-island',
    col: 13,
    row: 2,
    box: { left: '55.80%', top: '29.37%', width: '12.95%', height: '10.05%' },
    elbowDir: 'up-right',
    labelAlign: 'right',
  },
  {
    id: 'pin-silk-ribbon',
    label: 'SILK RIBBON',
    resourceId: 'threeui--woven-cloth',
    col: 20,
    row: 3,
    box: { left: '72.02%', top: '35.45%', width: '8.63%', height: '9.79%' },
    elbowDir: 'up-left',
    labelAlign: 'left',
  },
  {
    id: 'pin-border-beam',
    label: 'BORDER BEAM CARD',
    resourceId: 'border-beam--borderbeam',
    col: 18,
    row: 4,
    box: { left: '61.31%', top: '40.21%', width: '13.10%', height: '10.32%' },
    elbowDir: 'up-left',
    labelAlign: 'left',
  },
  {
    id: 'pin-liquid-metal',
    label: 'LIQUID METAL CTA',
    resourceId: 'threeui--liquid-metal-button',
    col: 0,
    row: 5,
    box: { left: '16.52%', top: '44.97%', width: '12.50%', height: '10.58%' },
    elbowDir: 'up-right',
    labelAlign: 'right',
  },
  {
    id: 'pin-pagoda-shader',
    label: 'PAGODA SHADER',
    resourceId: 'threeui--japanese-tower',
    col: 8,
    row: 6,
    box: { left: '33.33%', top: '50.26%', width: '10.71%', height: '10.05%' },
    elbowDir: 'up-left',
    labelAlign: 'left',
  },
  {
    id: 'pin-orbital-sphere',
    label: 'ORBITAL SPHERE',
    resourceId: 'threeui--orb-gallery',
    col: 14,
    row: 6,
    box: { left: '49.40%', top: '50.26%', width: '12.65%', height: '10.05%' },
    elbowDir: 'up-left',
    labelAlign: 'left',
  },
  {
    id: 'pin-detent-dial',
    label: 'DETENT DIAL',
    resourceId: 'kokonutui--detent-dial',
    col: 2,
    row: 8,
    box: { left: '22.47%', top: '60.85%', width: '11.01%', height: '10.05%' },
    elbowDir: 'up-right',
    labelAlign: 'right',
  },
  {
    id: 'pin-koi-scene',
    label: 'KOI SCENE',
    resourceId: 'threeui--koi-studies',
    col: 18,
    row: 8,
    box: { left: '70.98%', top: '60.58%', width: '8.93%', height: '10.32%' },
    elbowDir: 'up-right',
    labelAlign: 'right',
  },
]

const DOCK_MODE_TABS: Array<{ id: 'live' | PlaygroundTab; label: string }> = [
  { id: 'live', label: '[ LIVE ]' },
  { id: 'code', label: '[ CODE ]' },
  { id: 'install', label: '[ CLI ]' },
  { id: 'usage', label: '[ AGENT PROMPT ]' },
]

interface OpticalMatrixStageProps {
  unifiedResources: UnifiedResource[]
  sceneIndex: AmbientSceneId
  onChangeScene: (next: AmbientSceneId) => void
  soundEnabled: boolean
  onToggleSound: () => void
  onNavigate: (route: AppRoute) => void
  onBrowseCategory: (cat: UnifiedCategory) => void
  onOpenCommand: () => void
  onOpenCollections: () => void
  onOpenDocs: () => void
  onQuickInspect: (resource: UnifiedResource) => void
  onOpenUnified: (resource: UnifiedResource, tab?: PlaygroundTab) => void
  onScrollToIndex: () => void
}

export function OpticalMatrixStage({
  unifiedResources,
  sceneIndex,
  onChangeScene,
  soundEnabled,
  onToggleSound,
  onNavigate,
  onBrowseCategory,
  onOpenCommand,
  onOpenCollections,
  onOpenDocs,
  onQuickInspect,
  onOpenUnified,
  onScrollToIndex,
}: OpticalMatrixStageProps) {
  const matrixRef = useRef<HTMLDivElement | null>(null)
  const [hoverCell, setHoverCell] = useState<{ col: number; row: number } | null>(null)
  const [activePinId, setActivePinId] = useState<string | null>(null)
  const [dockMode, setDockMode] = useState<'live' | PlaygroundTab | null>(null)

  const pinResourceMap = useMemo(() => {
    const byId = new Map(unifiedResources.map((u) => [u.id, u]))
    const fallback = unifiedResources.find((u) => u.previewAvailable && u.isOriginalCode) ?? unifiedResources[0]
    const mapped = new Map<string, UnifiedResource>()
    for (const pin of SPECIMEN_PINS) {
      mapped.set(pin.id, byId.get(pin.resourceId) ?? fallback)
    }
    return mapped
  }, [unifiedResources])

  const pinByCellKey = useMemo(() => {
    const m = new Map<string, PinSpec>()
    for (const p of SPECIMEN_PINS) {
      m.set(`${p.col}:${p.row}`, p)
    }
    return m
  }, [])

  const activePin = SPECIMEN_PINS.find((p) => p.id === activePinId) ?? SPECIMEN_PINS[0]
  const activeScene = AMBIENT_SCENES[sceneIndex] ?? AMBIENT_SCENES[0]

  const triggerResourceAction = (
    resource: UnifiedResource | undefined,
    mode: 'live' | PlaygroundTab = dockMode ?? 'live'
  ) => {
    if (!resource) {
      onBrowseCategory('All')
      return
    }
    tesseraAudio.playPinSelect()
    if (mode === 'live') {
      onQuickInspect(resource)
    } else {
      onOpenUnified(resource, mode)
    }
  }

  const handleTileHover = (col: number, row: number) => {
    setHoverCell({ col, row })
    const pinned = pinByCellKey.get(`${col}:${row}`)
    if (pinned) setActivePinId(pinned.id)
    if (soundEnabled) {
      tesseraAudio.playMatrixHover(col, row, Boolean(pinned))
    }
  }

  const cycleScene = (delta: number) => {
    const next = (((sceneIndex + delta) % AMBIENT_SCENES.length) + AMBIENT_SCENES.length) % AMBIENT_SCENES.length
    onChangeScene(next as AmbientSceneId)
    if (soundEnabled) tesseraAudio.playSceneShift(next)
  }

  return (
    <section
      aria-label="Tessera Optical Glass Specimen Matrix"
      className="relative w-full overflow-hidden bg-black text-[#F2F2F2]"
    >
      {/* Desktop 1344:756 optical instrumentation stage */}
      <div className="relative mx-auto w-full min-h-[680px] md:min-h-0 md:aspect-[1344/756] max-w-[1920px] select-none overflow-hidden">
        {/* Scene Backdrop Layer */}
        <div data-region="scene-botanical-rain" className="absolute inset-0 h-full w-full">
          <AmbientWorldCanvas sceneIndex={sceneIndex} />
        </div>

        {/* Top HUD Divider Hairline */}
        <div
          data-region="top-hud-hairline"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[8.33%] h-px bg-white/[0.10]"
        />

        {/* Brand Wordmark Lockup */}
        <button
          type="button"
          data-region="brand-wordmark"
          onClick={() => onNavigate('home')}
          className="absolute left-[1.79%] top-[2.12%] flex h-[4.76%] items-center text-left font-bold tracking-[-0.025em] text-[#F2F2F2] transition hover:opacity-85 cursor-pointer"
          style={{ fontFamily: '"Encode Sans", sans-serif', fontSize: '23px', lineHeight: 1 }}
        >
          Tessera
        </button>

        <div
          data-region="brand-rule"
          aria-hidden="true"
          className="pointer-events-none absolute left-[1.93%] top-[7.67%] h-[2px] w-[8.78%] bg-[#F2F2F2]/85"
        />

        <span
          data-region="brand-subtitle"
          className="pointer-events-none absolute left-[1.79%] top-[9.79%] flex items-center whitespace-nowrap font-mono text-[10px] font-normal tracking-[0.10em] text-[#8F999A]"
          style={{ lineHeight: 1 }}
        >
          [ LIVING UI MATRIX ]
        </span>

        {/* Top Center Monospace Navigation */}
        <nav aria-label="Primary HUD navigation" className="hidden md:block">
          <button
            type="button"
            data-region="nav-explore"
            onClick={() => onBrowseCategory('All')}
            className="absolute left-[36.90%] top-[2.65%] flex h-[3.17%] w-[6.85%] items-center justify-center whitespace-nowrap font-mono text-[10.5px] font-normal tracking-[0.02em] text-[#CBD3D2] transition hover:text-white cursor-pointer"
            style={{ lineHeight: 1 }}
          >
            [ EXPLORE ]
          </button>
          <button
            type="button"
            data-region="nav-shaders"
            onClick={() => onBrowseCategory('3D Components')}
            className="absolute left-[44.35%] top-[2.65%] flex h-[3.17%] w-[6.55%] items-center justify-center whitespace-nowrap font-mono text-[10.5px] font-normal tracking-[0.02em] text-[#CBD3D2] transition hover:text-white cursor-pointer"
            style={{ lineHeight: 1 }}
          >
            [ SHADERS ]
          </button>
          <button
            type="button"
            data-region="nav-kits"
            onClick={onOpenCollections}
            className="absolute left-[51.49%] top-[2.65%] flex h-[3.17%] w-[5.36%] items-center justify-center whitespace-nowrap font-mono text-[10.5px] font-normal tracking-[0.02em] text-[#CBD3D2] transition hover:text-white cursor-pointer"
            style={{ lineHeight: 1 }}
          >
            [ KITS ]
          </button>
          <button
            type="button"
            data-region="nav-docs"
            onClick={onOpenDocs}
            className="absolute left-[57.44%] top-[2.65%] flex h-[3.17%] w-[5.36%] items-center justify-center whitespace-nowrap font-mono text-[10.5px] font-normal tracking-[0.02em] text-[#CBD3D2] transition hover:text-white cursor-pointer"
            style={{ lineHeight: 1 }}
          >
            [ DOCS ]
          </button>
        </nav>

        {/* Top Right Sound + Search Trigger */}
        <div
          data-region="header-sound-search"
          className="absolute right-[1.79%] top-[2.65%] flex h-[3.17%] items-center justify-end gap-2 whitespace-nowrap font-mono text-[10px] tracking-[0.01em] text-[#C8D0CF]"
          style={{ lineHeight: 1 }}
        >
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute matrix hover sound' : 'Unmute matrix hover sound'}
            className="inline-flex items-center gap-1 text-[#C8D0CF] transition hover:text-white cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="h-3 w-3 text-[#0038FF]" />
            ) : (
              <VolumeX className="h-3 w-3 text-[#9AA2A4]" />
            )}
            <span>{soundEnabled ? 'Mute' : 'Unmute'}</span>
          </button>
          <span aria-hidden="true" className="text-[#6E7878]">—</span>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search components and shaders"
            className="inline-flex items-center gap-1 text-[#C8D0CF] transition hover:text-white cursor-pointer"
          >
            <span>Search</span>
            <kbd className="font-mono text-[9.5px] text-[#9AA2A4]">⌘K</kbd>
          </button>
        </div>

        {/* Matrix Instruction Prompt */}
        <span
          data-region="matrix-hint"
          className="pointer-events-none hidden md:flex absolute left-[67.26%] top-[19.84%] h-[2.91%] w-[16.52%] items-center justify-end whitespace-nowrap font-mono text-[9.5px] tracking-[0.04em] text-[#96A2A2]"
          style={{ lineHeight: 1 }}
        >
          [ CLICK A TILE TO INSPECT CODE ]
        </span>

        {/* Interactive 22x10 Beveled Glass Matrix Grid */}
        <div
          ref={matrixRef}
          onMouseLeave={() => setHoverCell(null)}
          className="hidden md:grid absolute left-[16.22%] top-[23.02%] h-[53.97%] w-[67.26%] gap-[3px] p-[1px]"
          style={{
            gridTemplateColumns: `repeat(${MATRIX_COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${MATRIX_ROWS}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: MATRIX_COLS * MATRIX_ROWS }, (_, idx) => {
            const col = idx % MATRIX_COLS
            const row = Math.floor(idx / MATRIX_COLS)
            const key = `${col}:${row}`
            const pin = pinByCellKey.get(key)
            const dist = hoverCell
              ? Math.hypot(col - hoverCell.col, row - hoverCell.row)
              : 99
            const near = dist <= 3.2
            const scaleBoost = dist < 0.5 ? 1.07 : dist < 2.1 ? 1.03 : 1
            const highlightOpacity = near ? Math.max(0.14, 0.44 - dist * 0.1) : 0.14
            const res = pin ? pinResourceMap.get(pin.id) : undefined

            return (
              <button
                key={key}
                type="button"
                aria-label={pin ? `Inspect ${pin.label}` : `Matrix cell ${col + 1}-${row + 1}`}
                onMouseEnter={() => handleTileHover(col, row)}
                onFocus={() => handleTileHover(col, row)}
                onClick={() => {
                  if (pin && res) {
                    setActivePinId(pin.id)
                    triggerResourceAction(res)
                  } else if (soundEnabled) {
                    tesseraAudio.playMatrixHover(col, row, false)
                  }
                }}
                style={{
                  transform: `scale(${scaleBoost})`,
                  borderColor: pin
                    ? 'rgba(220, 232, 230, 0.45)'
                    : `rgba(255, 255, 255, ${highlightOpacity})`,
                }}
                className={cn(
                  'tessera-tile flex items-center justify-center focus-visible:outline-white cursor-pointer',
                  pin && 'tessera-tile-pin',
                  sceneIndex === 1 && !pin && 'tessera-tile-cobalt',
                  pin && activePinId === pin.id && 'ring-1 ring-white/75'
                )}
              >
                {pin ? (
                  <Plus className="h-3.5 w-3.5 text-[#E8EEED]" strokeWidth={1.5} />
                ) : (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-[2px] w-[2px] rounded-full transition-opacity',
                      near ? 'bg-white/60 opacity-100' : 'bg-white/25 opacity-60'
                    )}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Accessibility bounding containers aligning with spec matrix zones */}
        <div
          data-region="glass-matrix-upper"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-[16.22%] top-[23.02%] h-[26.72%] w-[67.26%]"
        />
        <div
          data-region="glass-matrix-lower"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-[16.22%] top-[49.74%] h-[27.25%] w-[67.26%]"
        />

        {/* Floating Callout Labels & Exact 45-Degree Elbow Leaders pinned to [+] Tiles */}
        <div className="pointer-events-none hidden md:block">
          {SPECIMEN_PINS.map((pin) => {
            const res = pinResourceMap.get(pin.id)
            const isSelected = activePinId === pin.id
            const isLeftLabel = pin.labelAlign === 'left'
            return (
              <button
                key={pin.id}
                type="button"
                data-region={pin.id}
                onMouseEnter={() => setActivePinId(pin.id)}
                onClick={() => {
                  setActivePinId(pin.id)
                  triggerResourceAction(res)
                }}
                style={pin.box}
                className="pointer-events-auto absolute z-10 overflow-visible transition cursor-pointer group"
              >
                <span
                  className={cn(
                    'absolute top-[16%] flex items-center whitespace-nowrap font-mono text-[9.5px] font-normal tracking-[0.02em] transition-colors',
                    isLeftLabel ? 'left-[2%]' : 'right-[2%]',
                    isSelected ? 'text-white' : 'text-[#DFE7E6] group-hover:text-white'
                  )}
                  style={{ lineHeight: 1 }}
                >
                  {!isLeftLabel && (
                    <span aria-hidden="true" className="relative flex items-center">
                      <span className="block h-[26px] w-px origin-top rotate-45 translate-y-[13px] bg-white/65 transition-colors group-hover:bg-white">
                        <span className="absolute -bottom-[2px] -left-[1.5px] h-[3.5px] w-[3.5px] rounded-full bg-white/95" />
                      </span>
                      <span className="block h-px w-2.5 bg-white/65 transition-colors group-hover:bg-white" />
                    </span>
                  )}

                  <span className="rounded-[2px] bg-[#0B1211]/82 px-1.5 py-[2.5px] backdrop-blur-[2px]">
                    {pin.label}
                  </span>

                  {isLeftLabel && (
                    <span aria-hidden="true" className="relative flex items-center">
                      <span className="block h-px w-2.5 bg-white/65 transition-colors group-hover:bg-white" />
                      <span className="block h-[26px] w-px origin-top -rotate-45 translate-y-[13px] bg-white/65 transition-colors group-hover:bg-white">
                        <span className="absolute -bottom-[2px] -left-[1.5px] h-[3.5px] w-[3.5px] rounded-full bg-white/95" />
                      </span>
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* Mobile Interactive Specimen List (< 768px) */}
        <div className="relative z-20 mx-4 mt-20 flex flex-col gap-3 md:hidden">
          <div className="border border-white/15 bg-black/75 p-4 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8F999A]">
              [ {activeScene.index} / 03 — {activeScene.name.toUpperCase()} ]
            </p>
            <h1
              className="mt-2 text-2xl font-bold tracking-tight text-white"
              style={{ fontFamily: '"Encode Sans", sans-serif' }}
            >
              Real React &amp; WebGL primitives running live.
            </h1>
            <div className="mt-4 grid grid-cols-1 gap-2">
              {SPECIMEN_PINS.slice(0, 5).map((pin) => {
                const res = pinResourceMap.get(pin.id)
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => triggerResourceAction(res, 'live')}
                    className="flex items-center justify-between border border-white/15 bg-white/[0.03] px-3 py-2.5 font-mono text-xs text-[#F2F2F2] hover:border-white/40 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Plus className="h-3.5 w-3.5 text-[#0038FF]" />
                      {pin.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8F999A]" />
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={() => onBrowseCategory('All')}
              className="mt-4 flex w-full items-center justify-center gap-2 bg-[#F2F2F2] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.06em] text-black cursor-pointer"
            >
              EXPLORE 100+ COMPONENTS
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Lower Center Docked Control Capsule */}
        <div
          data-region="action-dock"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-[29.61%] top-[82.65%] h-[4.40%] w-[40.63%] rounded border border-white/18 bg-[#0C1413]/78 backdrop-blur-md"
        />

        <button
          type="button"
          data-region="cta-explore-primary"
          onClick={() => onBrowseCategory('All')}
          className="hidden md:flex absolute left-[30.40%] top-[83.10%] h-[3.50%] w-[14.20%] items-center justify-center gap-1 rounded-[4px] bg-[#ECEEEB] px-2 font-mono text-[9px] font-medium tracking-[0em] text-[#0D1313] transition hover:bg-white cursor-pointer btn-tactile"
          style={{ lineHeight: 1 }}
        >
          <span>EXPLORE 100+ COMPONENTS</span>
          <ArrowRight className="h-2.5 w-2.5 shrink-0" />
        </button>

        <div
          data-region="dock-tabs"
          className="hidden md:flex absolute left-[45.80%] top-[83.40%] h-[2.95%] w-[23.80%] items-center justify-between gap-1 px-1"
        >
          {DOCK_MODE_TABS.map((tab) => {
            const active = dockMode === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setDockMode(tab.id)
                  const selected = pinResourceMap.get(activePin.id)
                  if (selected) triggerResourceAction(selected, tab.id)
                }}
                className={cn(
                  'whitespace-nowrap px-1 py-0.5 font-mono text-[9px] font-normal tracking-[0.015em] transition cursor-pointer',
                  active ? 'text-white' : 'text-[#8C9898] hover:text-[#DCE3E2]'
                )}
                style={{ lineHeight: 1 }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Bottom HUD Left: Sound Prompt + 01-03 Scene Switcher */}
        <span
          data-region="bottom-sound-prompt"
          className="pointer-events-none hidden md:flex absolute left-[1.79%] top-[93.39%] h-[2.65%] items-center whitespace-nowrap font-mono text-[9.5px] font-normal tracking-[0.03em] text-[#8A9494]"
          style={{ lineHeight: 1 }}
        >
          {soundEnabled ? '[ SOUND ACTIVE — MOVE OVER MATRIX ]' : '[ HOVER MATRIX FOR SOUND ]'}
        </span>

        <div
          data-region="scene-switcher"
          className="absolute left-[1.79%] bottom-3 md:bottom-auto md:top-[96.03%] flex md:h-[2.91%] md:w-[13.69%] items-center justify-start gap-2 pl-2 font-mono text-[9.5px] font-normal tracking-[0.02em] text-[#8E9898]"
          style={{ lineHeight: 1 }}
        >
          <button
            type="button"
            onClick={() => cycleScene(-1)}
            aria-label="Previous visual scene"
            className="inline-flex items-center gap-1 text-[#8E9898] transition hover:text-white cursor-pointer"
          >
            <span>[</span>
            <ArrowLeft className="h-2.5 w-2.5" />
            <span>]</span>
          </button>
          <span className="tabular-nums text-[#8E9898]">{activeScene.index}</span>
          <span aria-hidden="true" className="inline-block h-px w-8 bg-white/25" />
          <span className="tabular-nums text-[#747E7E]">03</span>
          <button
            type="button"
            onClick={() => cycleScene(1)}
            aria-label="Next visual scene"
            className="inline-flex items-center gap-1 text-[#8E9898] transition hover:text-white cursor-pointer"
          >
            <span>[</span>
            <ArrowRight className="h-2.5 w-2.5" />
            <span>]</span>
          </button>
        </div>

        {/* Bottom Center: Scroll Anchor to [ 01 ] [ COMPONENT INDEX ] */}
        <button
          type="button"
          data-region="bottom-index-peek"
          onClick={onScrollToIndex}
          className="hidden md:flex absolute left-[42.26%] top-[94.44%] h-[3.17%] w-[15.33%] items-center justify-center gap-2 whitespace-nowrap font-mono text-[9.5px] font-normal tracking-[0.04em] text-[#9EA9A9] transition hover:text-white cursor-pointer"
          style={{ lineHeight: 1 }}
        >
          <span>[ 01 ]</span>
          <span>[ COMPONENT INDEX ]</span>
        </button>

        {/* Bottom HUD Right: Crimson Dot Availability + Agent Skills Trigger */}
        <div
          data-region="bottom-status-badge"
          className="hidden md:flex absolute right-[1.79%] top-[93.12%] h-[2.91%] items-center justify-end gap-1.5 whitespace-nowrap font-mono text-[9.5px] font-normal tracking-[0.02em] text-[#8E9898]"
          style={{ lineHeight: 1 }}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
          <span>VERIFIED MIT REGISTRY · 73 SOURCES</span>
        </div>

        <button
          type="button"
          data-region="bottom-skills-link"
          onClick={onOpenDocs}
          className="absolute right-[1.79%] md:right-auto md:left-[87.20%] md:w-[11.16%] bottom-3 md:bottom-auto md:top-[96.03%] flex md:h-[2.91%] items-center justify-end md:justify-center whitespace-nowrap font-mono text-[9.5px] font-normal tracking-[0.02em] text-[#8E9898] transition hover:text-white cursor-pointer"
          style={{ lineHeight: 1 }}
        >
          [ @TESSERA / SKILLS ]
        </button>
      </div>
    </section>
  )
}
