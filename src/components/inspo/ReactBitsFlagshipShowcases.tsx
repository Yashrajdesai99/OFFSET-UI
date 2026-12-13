import { useRef, type ReactNode } from 'react'
import ASCIIText from './reactbits/ASCIIText'
import BorderGlow from './reactbits/BorderGlow'
import CardSwap, { type CardSwapHandle } from './reactbits/CardSwap'
import ChromaGrid, { type ChromaItem } from './reactbits/ChromaGrid'
import CircularGallery, { type GalleryItem } from './reactbits/CircularGallery'
import ColorBends from './reactbits/ColorBends'
import FlowingMenu, { type FlowingMenuItem } from './reactbits/FlowingMenu'
import FuzzyText from './reactbits/FuzzyText'
import Galaxy from './reactbits/Galaxy'
import Iridescence from './reactbits/Iridescence'
import LightRays from './reactbits/LightRays'
import LiquidChrome from './reactbits/LiquidChrome'
import LiquidEther from './reactbits/LiquidEther'
import MagicBento from './reactbits/MagicBento'
import ParticleText from './reactbits/ParticleText'
import Prism from './reactbits/Prism'
import Silk from './reactbits/Silk'
import TextPressure from './reactbits/TextPressure'
import TiltedCard from './reactbits/TiltedCard'
import TrueFocus from './reactbits/TrueFocus'

export type ReactBitsFlagshipId =
  | 'inspo--rb-liquid-ether'
  | 'inspo--rb-liquid-chrome'
  | 'inspo--rb-iridescence'
  | 'inspo--rb-prism'
  | 'inspo--rb-galaxy'
  | 'inspo--rb-color-bends'
  | 'inspo--rb-light-rays'
  | 'inspo--rb-silk'
  | 'inspo--rb-card-swap'
  | 'inspo--rb-magic-bento'
  | 'inspo--rb-border-glow'
  | 'inspo--rb-tilted-card'
  | 'inspo--rb-chroma-grid'
  | 'inspo--rb-flowing-menu'
  | 'inspo--rb-circular-gallery'
  | 'inspo--rb-particle-text'
  | 'inspo--rb-text-pressure'
  | 'inspo--rb-true-focus'
  | 'inspo--rb-fuzzy-text'
  | 'inspo--rb-ascii-text'

function svgUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function makeSceneSvg(c1: string, c2: string, accent: string, title: string): string {
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="42%" r="44%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="url(#bg)"/>
    <rect width="640" height="480" fill="url(#glow)"/>
    <circle cx="320" cy="210" r="105" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
    <circle cx="320" cy="210" r="62" fill="rgba(255,255,255,0.1)"/>
    <text x="320" y="395" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-family="system-ui, sans-serif" font-weight="700" font-size="28" letter-spacing="1">${title}</text>
  </svg>`)
}

const TILTED_ART = makeSceneSvg('#090d1f', '#1e1b4b', '#38bdf8', 'SPATIAL DEPTH')

const GALLERY_ITEMS: GalleryItem[] = [
  { image: makeSceneSvg('#0c0a1d', '#312e81', '#38bdf8', 'LUMINA 01'), text: 'Lumina', description: 'Refractive Study' },
  { image: makeSceneSvg('#180a1e', '#701a75', '#f472b6', 'PRISM 02'), text: 'Prism', description: 'Spectral Optics' },
  { image: makeSceneSvg('#071a17', '#065f46', '#34d399', 'AURORA 03'), text: 'Aurora', description: 'Atmospheric Glow' },
  { image: makeSceneSvg('#1c1008', '#9a3412', '#fb923c', 'SOLAR 04'), text: 'Solaris', description: 'Thermal Horizon' },
  { image: makeSceneSvg('#091326', '#1d4ed8', '#60a5fa', 'AZURE 05'), text: 'Azure', description: 'Fluid Chrome' },
]

const CHROMA_ITEMS: ChromaItem[] = [
  { image: makeSceneSvg('#0f172a', '#1e3a8a', '#38bdf8', 'COBALT'), title: 'Cobalt Signal', subtitle: 'GLSL Shader', accent: '#38bdf8' },
  { image: makeSceneSvg('#1f0a24', '#581c87', '#e879f9', 'PLASMA'), title: 'Plasma Core', subtitle: 'Spatial Bloom', accent: '#e879f9' },
  { image: makeSceneSvg('#061a14', '#064e3b', '#34d399', 'EMERALD'), title: 'Emerald Drift', subtitle: 'Spring Field', accent: '#34d399' },
  { image: makeSceneSvg('#1f1209', '#7c2d12', '#fb923c', 'EMBER'), title: 'Ember Pulse', subtitle: 'Volumetric', accent: '#fb923c' },
]

const FLOWING_ITEMS: FlowingMenuItem[] = [
  { text: 'Shaders & GLSL', meta: '01', image: GALLERY_ITEMS[0].image, marquee: 'Real-time Fragment Shaders' },
  { text: 'Spring Physics', meta: '02', image: GALLERY_ITEMS[1].image, marquee: 'Coupled Damped Solvers' },
  { text: 'Spatial 3D', meta: '03', image: GALLERY_ITEMS[2].image, marquee: 'Interactive Perspective' },
  { text: 'Kinetic Type', meta: '04', image: GALLERY_ITEMS[3].image, marquee: 'Variable & Particle Text' },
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
      className={`relative flex h-[400px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#09090b] text-white select-none ${className}`}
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

function CardSwapShowcase() {
  const deckRef = useRef<CardSwapHandle>(null)
  return (
    <Stage hint="Click card or buttons to cycle 3D deck">
      <div className="flex w-full max-w-2xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="space-y-3 text-center md:text-left">
          <div className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
            3D Perspective Deck
          </div>
          <h3 className="font-display text-2xl font-bold text-white">Card Swap</h3>
          <p className="max-w-xs text-xs text-zinc-400">
            Stacked cards cascade seamlessly forward and back with depth blur and drag support.
          </p>
          <div className="flex items-center justify-center gap-2 md:justify-start">
            <button
              type="button"
              onClick={() => deckRef.current?.prev()}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15 cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => deckRef.current?.next()}
              className="rounded-lg bg-[#0055FF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0044CC] cursor-pointer"
            >
              Next Card
            </button>
          </div>
        </div>
        <div className="relative h-[260px] w-[260px]">
          <CardSwap
            ref={deckRef}
            width={230}
            height={175}
            cardDistance={26}
            verticalDistance={22}
            delay={3200}
            pauseOnHover
            items={[
              { title: 'Shader Pipeline', image: GALLERY_ITEMS[0].image },
              { title: 'Fluid Advection', image: GALLERY_ITEMS[1].image },
              { title: 'Kinetic Typography', image: GALLERY_ITEMS[2].image },
              { title: 'Optical Glass', image: GALLERY_ITEMS[3].image },
            ]}
          />
        </div>
      </div>
    </Stage>
  )
}

export function renderReactBitsFlagship(id: ReactBitsFlagshipId): ReactNode {
  switch (id) {
    case 'inspo--rb-liquid-ether':
      return (
        <Stage hint="Sweep pointer or click to swirl fluid">
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B19EEF']}
            mouseForce={22}
            cursorSize={95}
            className="h-full w-full"
          />
          <div className="pointer-events-none relative z-10 text-center">
            <div className="font-mono text-[10px] uppercase tracking-widest text-fuchsia-300">
              Navier-Stokes WebGL
            </div>
            <div className="mt-1 font-display text-3xl font-bold text-white">Liquid Ether</div>
          </div>
        </Stage>
      )

    case 'inspo--rb-liquid-chrome':
      return (
        <Stage hint="Move cursor to ripple molten chrome">
          <LiquidChrome
            color={[0.14, 0.16, 0.22]}
            speed={0.45}
            amplitude={0.35}
            interactive
            className="h-full w-full"
          />
          <div className="pointer-events-none relative z-10 text-center mix-blend-difference">
            <div className="font-display text-3xl font-bold tracking-tight text-white">
              Liquid Chrome
            </div>
          </div>
        </Stage>
      )

    case 'inspo--rb-iridescence':
      return (
        <Stage hint="Move pointer to warp pearlescent waves">
          <Iridescence
            color={[0.6, 0.78, 1]}
            speed={1.0}
            amplitude={0.14}
            mouseReact
            className="h-full w-full"
          />
          <div className="pointer-events-none relative z-10 rounded-full border border-white/25 bg-black/45 px-5 py-2 font-display text-sm font-semibold text-white backdrop-blur-md">
            Iridescence Interference Shader
          </div>
        </Stage>
      )

    case 'inspo--rb-prism':
      return (
        <Stage hint="Hover to steer 3D spectral prism">
          <Prism
            animationType="3drotate"
            glow={1.15}
            noise={0.25}
            scale={3.2}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-galaxy':
      return (
        <Stage hint="Move cursor to parallax starfield">
          <Galaxy
            density={1.1}
            starSpeed={0.6}
            hueShift={180}
            glowIntensity={0.45}
            twinkleIntensity={0.4}
            mouseInteraction
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-color-bends':
      return (
        <Stage hint="Move cursor to bend spectral ribbons">
          <ColorBends
            colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
            speed={0.28}
            warpStrength={1.1}
            mouseInfluence={0.9}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-light-rays':
      return (
        <Stage hint="Move pointer to aim volumetric light rays">
          <LightRays
            raysOrigin="top-center"
            raysColor="#38bdf8"
            raysSpeed={1.2}
            lightSpread={0.75}
            rayLength={1.8}
            followMouse
            mouseInfluence={0.18}
            className="h-full w-full"
          />
          <div className="pointer-events-none relative z-10 text-center">
            <div className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
              Volumetric Beams
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-white">Light Rays</div>
          </div>
        </Stage>
      )

    case 'inspo--rb-silk':
      return (
        <Stage hint="Flowing satin shader wave">
          <Silk
            speed={4.5}
            scale={1.1}
            color="#4f46e5"
            sheenColor="#c4b5fd"
            noiseIntensity={1.4}
            className="h-full w-full"
          />
          <div className="pointer-events-none relative z-10 font-display text-2xl font-bold text-white">
            Silk Satin Shader
          </div>
        </Stage>
      )

    case 'inspo--rb-card-swap':
      return <CardSwapShowcase />

    case 'inspo--rb-magic-bento':
      return (
        <div className="rounded-xl border border-white/10 bg-[#09090b] p-4">
          <MagicBento
            columns={3}
            rowHeight={145}
            gap={12}
            glowColor="56, 189, 248"
            enableSpotlight
            enableBorderGlow
            enableStars
            enableTilt
            enableMagnetism
            clickEffect
          />
        </div>
      )

    case 'inspo--rb-border-glow':
      return (
        <Stage hint="Move cursor near card edges">
          <BorderGlow
            borderRadius={22}
            glowIntensity={1.1}
            edgeSensitivity={28}
            className="w-80"
          >
            <div className="p-6 text-center">
              <div className="font-mono text-[10px] uppercase tracking-widest text-fuchsia-300">
                Conic Edge Glow
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">Border Glow</h3>
              <p className="mt-1.5 text-xs text-zinc-400">
                Cursor-tracked iridescent border sweep with soft radial ambient spill.
              </p>
            </div>
          </BorderGlow>
        </Stage>
      )

    case 'inspo--rb-tilted-card':
      return (
        <Stage hint="Hover to tilt · Click card to flip">
          <TiltedCard
            imageSrc={TILTED_ART}
            altText="Spatial Depth Card"
            captionText="Click to Flip 3D"
            containerWidth={260}
            containerHeight={280}
            imageWidth={260}
            imageHeight={280}
            rotateAmplitude={14}
            scaleOnHover={1.06}
            glare={0.45}
            flipOnClick
            showTooltip
            displayOverlayContent
            overlayContent={
              <div className="m-4 rounded-lg border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                Parallax Layer
              </div>
            }
            backContent={
              <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-sky-400/30 bg-zinc-950 p-6 text-center">
                <div className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
                  Reverse Side
                </div>
                <div className="mt-2 text-lg font-bold text-white">3D Spring Flip</div>
                <p className="mt-1 text-xs text-zinc-400">Click again to return front</p>
              </div>
            }
          />
        </Stage>
      )

    case 'inspo--rb-chroma-grid':
      return (
        <div className="rounded-xl border border-white/10 bg-[#09090b] p-4">
          <ChromaGrid
            items={CHROMA_ITEMS}
            columns={4}
            radius={220}
            aspectRatio="4 / 3"
          />
        </div>
      )

    case 'inspo--rb-flowing-menu':
      return (
        <Stage hint="Hover rows to reveal liquid marquee" className="h-[360px] p-0">
          <FlowingMenu items={FLOWING_ITEMS} speed={14} direction="alternate" />
        </Stage>
      )

    case 'inspo--rb-circular-gallery':
      return (
        <Stage hint="Drag or scroll wheel horizontally">
          <CircularGallery
            items={GALLERY_ITEMS}
            bend={2.5}
            borderRadius={0.08}
            textColor="#ffffff"
            scrollEase={0.06}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-particle-text':
      return (
        <Stage hint="Hover to repel · Click to burst">
          <ParticleText
            text="INSPO"
            color="#ffffff"
            highlightColor="#38bdf8"
            highlightMode="gradient"
            intro="gather"
            fontSize={96}
            clickBurst
            glow
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-text-pressure':
      return (
        <Stage hint="Move pointer across letters">
          <div className="w-full max-w-xl px-6">
            <TextPressure
              text="PRESSURE"
              flex
              weight
              width
              italic
              textColor="#ffffff"
              pressureColor="#38bdf8"
              minFontSize={42}
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-true-focus':
      return (
        <Stage hint="Animated bracket lock across headline">
          <div className="px-6 text-center text-white">
            <TrueFocus
              sentence="Precision Motion Focus"
              focusStyle="brackets"
              easing="spring"
              borderColor="#38bdf8"
              glowColor="rgba(56, 189, 248, 0.55)"
              blurAmount={4}
              animationDuration={0.45}
              pauseBetweenAnimations={0.9}
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-fuzzy-text':
      return (
        <Stage hint="Hover or click for glitch burst">
          <FuzzyText
            fontSize="clamp(2.5rem, 6vw, 4.5rem)"
            fontWeight={900}
            color="#ffffff"
            baseIntensity={0.14}
            hoverIntensity={0.55}
            gradient={['#38bdf8', '#a855f7', '#ec4899']}
            clickEffect
          >
            KINETIC
          </FuzzyText>
        </Stage>
      )

    case 'inspo--rb-ascii-text':
      return (
        <Stage hint="Move cursor & click to ripple ASCII">
          <ASCIIText
            text="RAW"
            asciiFontSize={9}
            textScale={1.15}
            colors={['#38bdf8', '#a855f7', '#ec4899']}
            interactive
            clickRipple
            className="h-full w-full"
          />
        </Stage>
      )
  }
}
