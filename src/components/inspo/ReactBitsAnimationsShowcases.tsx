import { useRef, useState, type ReactNode } from 'react'
import AnimatedContent from './reactbits/AnimatedContent'
import BlobCursor from './reactbits/BlobCursor'
import ClickSpark from './reactbits/ClickSpark'
import Crosshair from './reactbits/Crosshair'
import CrystalizedBall from './reactbits/CrystalizedBall'
import Cubes from './reactbits/Cubes'
import CursorGrid from './reactbits/CursorGrid'
import DitherVeil from './reactbits/DitherVeil'
import ElasticMesh from './reactbits/ElasticMesh'
import ElectricBorder from './reactbits/ElectricBorder'
import ElectricLogo from './reactbits/ElectricLogo'
import FadeContent from './reactbits/FadeContent'
import GhostCursor from './reactbits/GhostCursor'
import GlareHover from './reactbits/GlareHover'
import GlowCursor from './reactbits/GlowCursor'
import GradualBlur from './reactbits/GradualBlur'
import HalftoneReveal from './reactbits/HalftoneReveal'
import ImageTrail from './reactbits/ImageTrail'
import LaserFlow from './reactbits/LaserFlow'
import LogoLoop, { type LogoItem } from './reactbits/LogoLoop'
import Magnet from './reactbits/Magnet'
import MetaBalls from './reactbits/MetaBalls'
import MetallicPaint from './reactbits/MetallicPaint'
import NeonLogo from './reactbits/NeonLogo'
import Noise from './reactbits/Noise'
import OrbitImages from './reactbits/OrbitImages'
import PixelSwap from './reactbits/PixelSwap'
import PixelTrail from './reactbits/PixelTrail'
import PixelTransition from './reactbits/PixelTransition'
import Ribbons from './reactbits/Ribbons'
import RippleDistortion from './reactbits/RippleDistortion'
import ScrollExpand from './reactbits/ScrollExpand'
import ShapeBlur from './reactbits/ShapeBlur'
import SplashCursor from './reactbits/SplashCursor'
import StarBorder from './reactbits/StarBorder'
import StickerPeel from './reactbits/StickerPeel'
import Strands from './reactbits/Strands'
import SwarmCursor from './reactbits/SwarmCursor'
import TargetCursor from './reactbits/TargetCursor'

export type ReactBitsAnimId =
  | 'inspo--rb-animated-content'
  | 'inspo--rb-blob-cursor'
  | 'inspo--rb-click-spark'
  | 'inspo--rb-crosshair'
  | 'inspo--rb-crystalized-ball'
  | 'inspo--rb-cubes'
  | 'inspo--rb-cursor-grid'
  | 'inspo--rb-dither-veil'
  | 'inspo--rb-elastic-mesh'
  | 'inspo--rb-electric-border'
  | 'inspo--rb-electric-logo'
  | 'inspo--rb-fade-content'
  | 'inspo--rb-ghost-cursor'
  | 'inspo--rb-glare-hover'
  | 'inspo--rb-glow-cursor'
  | 'inspo--rb-gradual-blur'
  | 'inspo--rb-halftone-reveal'
  | 'inspo--rb-image-trail'
  | 'inspo--rb-laser-flow'
  | 'inspo--rb-logo-loop'
  | 'inspo--rb-magnet'
  | 'inspo--rb-meta-balls'
  | 'inspo--rb-metallic-paint'
  | 'inspo--rb-neon-logo'
  | 'inspo--rb-noise'
  | 'inspo--rb-orbit-images'
  | 'inspo--rb-pixel-swap'
  | 'inspo--rb-pixel-trail'
  | 'inspo--rb-pixel-transition'
  | 'inspo--rb-ribbons'
  | 'inspo--rb-ripple-distortion'
  | 'inspo--rb-scroll-expand'
  | 'inspo--rb-shape-blur'
  | 'inspo--rb-splash-cursor'
  | 'inspo--rb-star-border'
  | 'inspo--rb-sticker-peel'
  | 'inspo--rb-strands'
  | 'inspo--rb-swarm-cursor'
  | 'inspo--rb-target-cursor'

function svgUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const ARTWORK_AURA = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#090d1f"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <radialGradient id="orb1" cx="35%" cy="38%" r="42%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#6366f1" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orb2" cx="68%" cy="62%" r="38%">
      <stop offset="0%" stop-color="#f472b6" stop-opacity="0.9"/>
      <stop offset="60%" stop-color="#a855f7" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="520" fill="url(#bg)"/>
  <rect width="800" height="520" fill="url(#orb1)"/>
  <rect width="800" height="520" fill="url(#orb2)"/>
  <circle cx="400" cy="260" r="118" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
  <circle cx="400" cy="260" r="170" fill="none" stroke="rgba(255,255,255,0.14)" stroke-dasharray="6 10" stroke-width="1.5"/>
  <path d="M210 380 Q400 140 590 340" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="3"/>
</svg>`)

const ARTWORK_SOLAR = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#140c08"/>
      <stop offset="50%" stop-color="#7c2d12"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="46%" r="34%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="45%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="520" fill="url(#g)"/>
  <circle cx="400" cy="240" r="200" fill="url(#sun)"/>
  <path d="M0 360 L190 250 L360 330 L560 210 L800 350 L800 520 L0 520 Z" fill="rgba(9,9,11,0.78)"/>
</svg>`)

const STICKER_BADGE = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
  <defs>
    <linearGradient id="st" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0055FF"/>
      <stop offset="55%" stop-color="#7c3aed"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <rect x="20" y="20" width="280" height="280" rx="64" fill="url(#st)"/>
  <circle cx="160" cy="140" r="56" fill="none" stroke="#fff" stroke-width="14"/>
  <path d="M126 140 L152 166 L200 114" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="160" y="246" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-weight="800" font-size="30" letter-spacing="2">REACT BITS</text>
</svg>`)

const BOLT_MARK = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <path d="M144 20 L48 142 H122 L108 236 L208 110 H134 Z" fill="#ffffff"/>
</svg>`)

const TRAIL_CARDS = [
  ['#0055FF', '#38bdf8', '01'],
  ['#7c3aed', '#ec4899', '02'],
  ['#10b981', '#06b6d4', '03'],
  ['#f59e0b', '#ef4444', '04'],
  ['#6366f1', '#a855f7', '05'],
  ['#14b8a6', '#3b82f6', '06'],
].map(([c1, c2, label]) =>
  svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="360" viewBox="0 0 320 360">
    <defs>
      <linearGradient id="c" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="360" rx="28" fill="url(#c)"/>
    <circle cx="160" cy="150" r="58" fill="rgba(255,255,255,0.18)"/>
    <text x="160" y="168" text-anchor="middle" fill="#ffffff" font-family="ui-monospace, monospace" font-weight="700" font-size="44">${label}</text>
    <text x="160" y="292" text-anchor="middle" fill="rgba(255,255,255,0.86)" font-family="system-ui, sans-serif" font-weight="600" font-size="22">MOTION FRAME</text>
  </svg>`)
)

const LOGO_LOOP_ITEMS: LogoItem[] = [
  { node: <span className="font-display text-sm font-bold tracking-tight text-white">React Bits</span>, title: 'React Bits' },
  { node: <span className="font-mono text-xs font-semibold text-sky-400">GSAP 3</span>, title: 'GSAP' },
  { node: <span className="font-mono text-xs font-semibold text-emerald-400">Three.js</span>, title: 'Three.js' },
  { node: <span className="font-mono text-xs font-semibold text-violet-400">OGL WebGL</span>, title: 'OGL' },
  { node: <span className="font-mono text-xs font-semibold text-amber-300">Motion</span>, title: 'Motion' },
  { node: <span className="font-mono text-xs font-semibold text-pink-400">Tailwind v4</span>, title: 'Tailwind' },
]

function Stage({
  children,
  hint,
  className = '',
}: {
  children: ReactNode
  hint?: string
  className?: string
}) {
  return (
    <div
      className={`relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#09090b] text-white select-none ${className}`}
    >
      {children}
      {hint && (
        <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-sm">
          {hint}
        </span>
      )}
    </div>
  )
}

function AnimatedContentShowcase() {
  const [replayKey, setReplayKey] = useState(0)
  return (
    <Stage hint="Click Replay to re-run GSAP entrance">
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <AnimatedContent
          key={replayKey}
          distance={60}
          direction="vertical"
          duration={0.9}
          scale={0.92}
          blur={8}
          trigger="mount"
          stagger={0.08}
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {['Velocity Ease', 'Blur Wipe', 'Staggered Reveal'].map((label, i) => (
            <div
              key={label}
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-sm"
            >
              <div className="font-mono text-[10px] text-sky-400">0{i + 1}</div>
              <div className="mt-1 text-sm font-semibold text-white">{label}</div>
            </div>
          ))}
        </AnimatedContent>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
        >
          Replay Entrance
        </button>
      </div>
    </Stage>
  )
}

function FadeContentShowcase() {
  const [replayKey, setReplayKey] = useState(0)
  return (
    <Stage hint="Dissolve / focus reveal on mount">
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <FadeContent
          key={replayKey}
          effect="focus"
          blur={14}
          duration={1}
          trigger="mount"
          className="max-w-md rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent p-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-indigo-300">
            Focus Develop
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-white">
            Optical Clarity Reveal
          </h3>
          <p className="mt-1.5 text-xs text-zinc-300">
            Transitions seamlessly from optical blur and zero alpha into razor-sharp focus.
          </p>
        </FadeContent>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
        >
          Replay Fade
        </button>
      </div>
    </Stage>
  )
}

function CrosshairShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      className="relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#09090b] text-white"
    >
      <Crosshair containerRef={ref} color="#38bdf8" showCoordinates hideCursor={false} />
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 px-6">
        <button
          type="button"
          data-crosshair-target
          className="rounded-xl border border-sky-400/40 bg-sky-500/15 px-5 py-3 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/25 cursor-pointer"
        >
          Lock Target A
        </button>
        <button
          type="button"
          data-crosshair-target
          className="rounded-xl border border-violet-400/40 bg-violet-500/15 px-5 py-3 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/25 cursor-pointer"
        >
          Lock Target B
        </button>
      </div>
      <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-zinc-300">
        Move cursor over buttons
      </span>
    </div>
  )
}

function GradualBlurShowcase() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  return (
    <Stage hint="Scroll inside the container">
      <div className="relative h-full w-full">
        <div
          ref={scrollerRef}
          className="h-full w-full overflow-y-auto px-6 py-8 space-y-3"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
            >
              <div>
                <div className="text-xs font-semibold text-white">
                  Layered Optical Pass #{i + 1}
                </div>
                <div className="text-[11px] text-zinc-400">
                  Exponential backdrop-filter blur stack
                </div>
              </div>
              <span className="font-mono text-[10px] text-emerald-400">8 layers</span>
            </div>
          ))}
        </div>
        <GradualBlur
          position="bottom"
          target="parent"
          container={scrollerRef}
          height="7rem"
          strength={2.5}
          layers={8}
        />
      </div>
    </Stage>
  )
}

function ScrollExpandShowcase() {
  return (
    <div className="relative h-[420px] w-full overflow-y-auto rounded-xl border border-white/10 bg-[#09090b] text-white">
      <ScrollExpand
        src={ARTWORK_AURA}
        alt="Aurora abstract visual"
        title="Scroll to Expand"
        scrollHint="Scroll inside this panel ↓"
        useWindowScroll={false}
        scrollDistance={0.9}
        holdDistance={0.25}
      >
        <div className="rounded-xl border border-white/15 bg-black/50 px-5 py-3 text-center backdrop-blur-md">
          <p className="text-sm font-semibold text-white">Full-Bleed Viewport Expansion</p>
          <p className="text-xs text-zinc-300">Driven by smoothed scroll progress</p>
        </div>
      </ScrollExpand>
    </div>
  )
}

function TargetCursorShowcase() {
  const stageRef = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={stageRef}
      className="relative flex h-[360px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-white/10 bg-[#09090b] px-6 text-white"
    >
      <TargetCursor
        container={stageRef}
        targetSelector=".rb-tc-target"
        cursorColor="#38bdf8"
        cursorColorOnTarget="#34d399"
        hideDefaultCursor={false}
      />
      <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
        Hover targets inside stage
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {['Inspect', 'Lock On', 'Deploy'].map((label) => (
          <button
            key={label}
            type="button"
            className="rb-tc-target rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/50 cursor-pointer"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

function LaserFlowShowcase() {
  const cardRef = useRef<HTMLDivElement>(null)
  return (
    <Stage hint="Interactive volumetric laser beam">
      <LaserFlow surfaceRef={cardRef} color="#5227FF" intensity={1.3} className="h-full w-full" />
      <div
        ref={cardRef}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 w-[72%] -translate-x-1/2 rounded-xl border border-violet-400/30 bg-black/70 px-5 py-4 text-center backdrop-blur-md"
      >
        <div className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
          Surface Impact Plane
        </div>
        <div className="mt-1 text-sm font-semibold text-white">
          Laser Flow Volumetric Spill
        </div>
      </div>
    </Stage>
  )
}

export function renderReactBitsAnimation(id: ReactBitsAnimId): ReactNode {
  switch (id) {
    case 'inspo--rb-animated-content':
      return <AnimatedContentShowcase />

    case 'inspo--rb-blob-cursor':
      return (
        <Stage hint="Move cursor inside stage">
          <BlobCursor material="chrome" color="#3B82F6" size={110} hideCursor={false} />
          <div className="pointer-events-none relative z-10 text-center">
            <p className="font-mono text-[11px] uppercase tracking-widest text-sky-400">
              Three.js Metaball Cursor
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold">Liquid Chrome Blob</h3>
          </div>
        </Stage>
      )

    case 'inspo--rb-click-spark':
      return (
        <Stage hint="Click anywhere inside stage">
          <ClickSpark
            sparkColor={['#38bdf8', '#a855f7', '#f472b6']}
            sparkSize={12}
            sparkRadius={26}
            sparkCount={10}
            className="flex h-full w-full items-center justify-center"
          >
            <div className="rounded-2xl border border-white/15 bg-white/5 px-8 py-6 text-center backdrop-blur-sm">
              <div className="text-base font-semibold text-white">Click Anywhere to Spark</div>
              <div className="mt-1 text-xs text-zinc-400">Radial burst particles on pointerdown</div>
            </div>
          </ClickSpark>
        </Stage>
      )

    case 'inspo--rb-crosshair':
      return <CrosshairShowcase />

    case 'inspo--rb-crystalized-ball':
      return (
        <Stage hint="Hover orb to refract">
          <CrystalizedBall size={280} speed={1} interactive />
        </Stage>
      )

    case 'inspo--rb-cubes':
      return (
        <Stage hint="Hover & click grid for ripple">
          <div className="h-[300px] w-[300px]">
            <Cubes
              gridSize={7}
              maxAngle={45}
              radius={3}
              faceColor="#14141c"
              edgeColor="#6366f1"
              rippleColor="#38bdf8"
              rippleOnClick
              autoAnimate
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-cursor-grid':
      return (
        <Stage hint="Move & click across grid">
          <CursorGrid
            cellSize={34}
            color="#38bdf8"
            gridColor="#27272a"
            spotlight={0.8}
            clickPulse
            className="flex h-full w-full items-center justify-center"
          >
            <div className="pointer-events-none rounded-xl border border-white/10 bg-black/60 px-5 py-3 text-center backdrop-blur-sm">
              <div className="text-sm font-semibold">Interactive Cursor Grid</div>
            </div>
          </CursorGrid>
        </Stage>
      )

    case 'inspo--rb-dither-veil':
      return (
        <Stage hint="Hover to reveal sharp layer">
          <DitherVeil
            src={ARTWORK_AURA}
            fit="cover"
            pattern="floyd"
            pixelSize={3}
            revealRadius={160}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-elastic-mesh':
      return (
        <Stage hint="Drag & stretch mesh">
          <ElasticMesh
            text="ELASTIC"
            color="#3b82f6"
            material="balloon"
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-electric-border':
      return (
        <Stage hint="Hover border for arc response">
          <ElectricBorder color="#7df9ff" glowColor="#0055ff" borderRadius={20} className="p-0">
            <div className="w-72 rounded-[20px] bg-zinc-950/90 p-6 text-center">
              <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                Procedural Arcs
              </div>
              <div className="mt-1.5 text-lg font-bold text-white">Electric Border</div>
              <p className="mt-1 text-xs text-zinc-400">
                Multi-strand animated lightning framing any card or CTA.
              </p>
            </div>
          </ElectricBorder>
        </Stage>
      )

    case 'inspo--rb-electric-logo':
      return (
        <Stage hint="Hover for crackle discharge">
          <ElectricLogo
            src={BOLT_MARK}
            color="#d8b4fe"
            glowColor="#7c3aed"
            scale={0.65}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-fade-content':
      return <FadeContentShowcase />

    case 'inspo--rb-ghost-cursor':
      return (
        <Stage hint="Move cursor for ethereal trail">
          <GhostCursor color="#B497CF" size={90} trailLength={45} />
          <div className="pointer-events-none relative z-10 text-center">
            <div className="text-lg font-bold text-white">Ghost Cursor</div>
            <div className="text-xs text-zinc-400">Bloom + inertial shader ribbon</div>
          </div>
        </Stage>
      )

    case 'inspo--rb-glare-hover':
      return (
        <Stage hint="Hover card for specular sweep">
          <GlareHover
            width="280px"
            height="190px"
            background="#111116"
            borderColor="rgba(255,255,255,0.16)"
            glareColor="#ffffff"
            glareOpacity={0.4}
            className="flex flex-col items-center justify-center p-6 text-center"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
              Specular Sheen
            </span>
            <h3 className="mt-2 text-lg font-bold text-white">Glare Hover</h3>
            <p className="mt-1 text-xs text-zinc-400">Angled metallic light sweep</p>
          </GlareHover>
        </Stage>
      )

    case 'inspo--rb-glow-cursor':
      return (
        <Stage hint="Sweep pointer for luminous trail">
          <GlowCursor
            color="#5f8bff"
            secondaryColor="#ec4899"
            className="flex h-full w-full items-center justify-center"
          >
            <div className="pointer-events-none text-center">
              <div className="text-lg font-bold text-white">Glow Cursor</div>
              <div className="text-xs text-zinc-400">Click anywhere for radial burst</div>
            </div>
          </GlowCursor>
        </Stage>
      )

    case 'inspo--rb-gradual-blur':
      return <GradualBlurShowcase />

    case 'inspo--rb-halftone-reveal':
      return (
        <Stage hint="Move cursor to dissolve halftone dots">
          <HalftoneReveal
            src={ARTWORK_SOLAR}
            fit="cover"
            mode="duotone"
            inkColor="#09090b"
            accentColor="#f97316"
            paperColor="#fef3c7"
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-image-trail':
      return (
        <Stage hint="Move mouse across stage">
          <ImageTrail items={TRAIL_CARDS} size={135} threshold={55} className="h-full w-full" />
          <div className="pointer-events-none relative z-0 text-center">
            <div className="text-base font-semibold text-zinc-300">Move Pointer for Image Trail</div>
          </div>
        </Stage>
      )

    case 'inspo--rb-laser-flow':
      return <LaserFlowShowcase />

    case 'inspo--rb-logo-loop':
      return (
        <Stage hint="Drag or hover to slow">
          <div className="w-full px-4">
            <LogoLoop
              logos={LOGO_LOOP_ITEMS}
              speed={70}
              gap={44}
              logoHeight={32}
              pauseOnHover
              fadeOut
              fadeOutColor="#09090b"
              scaleOnHover
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-magnet':
      return (
        <Stage hint="Approach button with pointer">
          <Magnet padding={90} magnetStrength={2.2} scale={1.06}>
            <button
              type="button"
              className="rounded-full border border-white/25 bg-[#0055FF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0055FF]/30 cursor-pointer"
            >
              Magnetic CTA
            </button>
          </Magnet>
        </Stage>
      )

    case 'inspo--rb-meta-balls':
      return (
        <Stage hint="Move pointer to attract metaballs">
          <MetaBalls
            color="#38bdf8"
            cursorBallColor="#a855f7"
            enableMouseInteraction
            ballCount={14}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-metallic-paint':
      return (
        <Stage hint="Hover to tilt liquid metal reflection">
          <MetallicPaint text="METALLIC" scale={0.75} className="h-full w-full" />
        </Stage>
      )

    case 'inspo--rb-neon-logo':
      return (
        <Stage hint="Click or hover to ignite">
          <NeonLogo
            text="INSPO"
            baseColor="#a855f7"
            colors={['#a855f7', '#38bdf8', '#ec4899']}
            scale={0.75}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-noise':
      return (
        <Stage hint="Real-time film grain & scanlines">
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-indigo-950 to-black">
            <Noise opacity={0.28} fps={24} dust={0.35} scanlines={0.25} fixed={false} />
            <div className="relative z-10 text-center">
              <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                24fps Grain Pass
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-white">
                Analog Film Noise
              </div>
            </div>
          </div>
        </Stage>
      )

    case 'inspo--rb-orbit-images':
      return (
        <Stage hint="Drag orbit path or click card">
          <OrbitImages
            images={TRAIL_CARDS.slice(0, 5)}
            shape="ellipse"
            baseWidth={480}
            radiusX={180}
            radiusY={78}
            itemSize={64}
            duration={18}
            showPath
            pathColor="rgba(255,255,255,0.18)"
            draggable
            centerContent={
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] text-white">
                ORBIT
              </span>
            }
          />
        </Stage>
      )

    case 'inspo--rb-pixel-swap':
      return (
        <Stage hint="Hover or click card to swap">
          <div className="w-[290px]">
            <PixelSwap
              aspectRatio="65%"
              trigger="click"
              pattern="diagonal"
              className="rounded-2xl border border-white/15 cursor-pointer"
              firstContent={
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0055FF] to-indigo-900 p-5 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-sky-200">
                    State A
                  </span>
                  <span className="mt-1 text-lg font-bold text-white">Click to Pixel Swap</span>
                </div>
              }
              secondContent={
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-600 to-teal-950 p-5 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-200">
                    State B
                  </span>
                  <span className="mt-1 text-lg font-bold text-white">Swapped Cleanly!</span>
                </div>
              }
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-pixel-trail':
      return (
        <Stage hint="Move pointer for gooey pixel trail">
          <PixelTrail
            gridSize={32}
            trailSize={0.14}
            maxAge={320}
            color="#38bdf8"
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-xs text-zinc-400">Move cursor for Pixel Trail</span>
          </div>
        </Stage>
      )

    case 'inspo--rb-pixel-transition':
      return (
        <Stage hint="Hover card to trigger mosaic reveal">
          <PixelTransition
            gridSize={10}
            pixelColor="#38bdf8"
            pattern="dither"
            aspectRatio="68%"
            className="border border-white/15"
            firstContent={
              <div className="flex h-full w-full items-center justify-center bg-zinc-900 p-4 text-center">
                <div>
                  <div className="font-mono text-[10px] text-sky-400">HOVER CARD</div>
                  <div className="mt-1 text-base font-bold text-white">Pixel Transition</div>
                </div>
              </div>
            }
            secondContent={
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-700 p-4 text-center">
                <div>
                  <div className="font-mono text-[10px] text-pink-200">REVEALED</div>
                  <div className="mt-1 text-base font-bold text-white">Dithered Mosaic</div>
                </div>
              </div>
            }
          />
        </Stage>
      )

    case 'inspo--rb-ribbons':
      return (
        <Stage hint="Sweep cursor to draw spring ribbons">
          <Ribbons
            colors={['#38bdf8', '#a855f7', '#f472b6']}
            thickness={22}
            length={28}
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-xs text-zinc-400">Move cursor to paint ribbons</span>
          </div>
        </Stage>
      )

    case 'inspo--rb-ripple-distortion':
      return (
        <Stage hint="Move & click for water ripples">
          <RippleDistortion
            src={ARTWORK_AURA}
            strength={0.25}
            rings={4}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-scroll-expand':
      return <ScrollExpandShowcase />

    case 'inspo--rb-shape-blur':
      return (
        <Stage hint="Hover for chromatic optical lens">
          <ShapeBlur
            shape="polygon"
            sides={6}
            color="#38bdf8"
            blur={18}
            chroma={0.45}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-splash-cursor':
      return (
        <Stage hint="Drag cursor to swirl Navier-Stokes fluid">
          <SplashCursor contained className="h-full w-full" />
          <div className="pointer-events-none relative z-10 text-center">
            <div className="text-lg font-bold text-white">Navier-Stokes Fluid</div>
            <div className="text-xs text-zinc-300">Contained WebGL2 vorticity solver</div>
          </div>
        </Stage>
      )

    case 'inspo--rb-star-border':
      return (
        <Stage hint="Hover or click button">
          <StarBorder color="#38bdf8" trailColor="#a855f7" duration={3} stars={4} glow={1.2}>
            <span className="text-sm font-semibold">Launch Star Border</span>
          </StarBorder>
        </Stage>
      )

    case 'inspo--rb-sticker-peel':
      return (
        <Stage hint="Hover & drag sticker peel">
          <StickerPeel
            imageSrc={STICKER_BADGE}
            width={175}
            finish="holo"
            peelBackHoverPct={32}
            peelBackActivePct={48}
          />
        </Stage>
      )

    case 'inspo--rb-strands':
      return (
        <Stage hint="Move cursor near luminous strands">
          <Strands
            colors={['#38bdf8', '#818cf8', '#f472b6']}
            count={6}
            glass
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-swarm-cursor':
      return (
        <Stage hint="Move cursor or click to scatter swarm">
          <SwarmCursor
            count={550}
            color="#38bdf8"
            accentColor="#ec4899"
            className="flex h-full w-full items-center justify-center"
          >
            <button
              type="button"
              data-swarm-target
              className="rounded-xl border border-white/15 bg-black/50 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm cursor-pointer"
            >
              Swarm Magnet Target
            </button>
          </SwarmCursor>
        </Stage>
      )

    case 'inspo--rb-target-cursor':
      return <TargetCursorShowcase />
  }
}
