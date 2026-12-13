import { useState, type ReactNode } from 'react'
import { Bookmark, Compass, Home, Layers, Search, Sparkles } from 'lucide-react'
import CircularCarousel from './reactbits/CircularCarousel'
import Dock from './reactbits/Dock'
import Ferrofluid from './reactbits/Ferrofluid'
import FlexCarousel from './reactbits/FlexCarousel'
import FluxLines from './reactbits/FluxLines'
import GradientASCII from './reactbits/GradientASCII'
import Heatwave from './reactbits/Heatwave'
import HoloCard from './reactbits/HoloCard'
import HoloMosaic from './reactbits/HoloMosaic'
import LineSpiral from './reactbits/LineSpiral'
import NeonGlyphs from './reactbits/NeonGlyphs'
import PaperCrumple from './reactbits/PaperCrumple'
import PromptBar from './reactbits/PromptBar'
import ReflectiveCard from './reactbits/ReflectiveCard'
import Shredder from './reactbits/Shredder'
import SlideCommit from './reactbits/SlideCommit'
import SlingButton from './reactbits/SlingButton'
import SloshGauge from './reactbits/SloshGauge'
import SpecularButton from './reactbits/SpecularButton'
import SplitFlapText from './reactbits/SplitFlapText'
import SpotlightCard from './reactbits/SpotlightCard'
import SquishSwitch from './reactbits/SquishSwitch'
import TearTicket from './reactbits/TearTicket'
import TechText from './reactbits/TechText'
import VoicePill from './reactbits/VoicePill'

export type ReactBitsIndexId =
  | 'inspo--rb-heatwave'
  | 'inspo--rb-line-spiral'
  | 'inspo--rb-neon-glyphs'
  | 'inspo--rb-holo-mosaic'
  | 'inspo--rb-gradient-ascii'
  | 'inspo--rb-flux-lines'
  | 'inspo--rb-holo-card'
  | 'inspo--rb-circular-carousel'
  | 'inspo--rb-flex-carousel'
  | 'inspo--rb-specular-button'
  | 'inspo--rb-tech-text'
  | 'inspo--rb-split-flap-text'
  | 'inspo--rb-shredder'
  | 'inspo--rb-paper-crumple'
  | 'inspo--rb-tear-ticket'
  | 'inspo--rb-voice-pill'
  | 'inspo--rb-prompt-bar'
  | 'inspo--rb-slosh-gauge'
  | 'inspo--rb-sling-button'
  | 'inspo--rb-squish-switch'
  | 'inspo--rb-slide-commit'
  | 'inspo--rb-dock'
  | 'inspo--rb-spotlight-card'
  | 'inspo--rb-reflective-card'
  | 'inspo--rb-ferrofluid'

function svgUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function makeCardArt(c1: string, c2: string, accent: string, label: string, sub: string): string {
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="r" cx="50%" cy="38%" r="42%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="800" fill="url(#g)"/>
    <rect width="600" height="800" fill="url(#r)"/>
    <circle cx="300" cy="300" r="140" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2.5"/>
    <polygon points="300,195 390,350 210,350" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.55)" stroke-width="2"/>
    <text x="300" y="610" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-weight="800" font-size="42" letter-spacing="2">${label}</text>
    <text x="300" y="660" text-anchor="middle" fill="rgba(255,255,255,0.72)" font-family="ui-monospace, monospace" font-weight="600" font-size="22">${sub}</text>
  </svg>`)
}

const HOLO_CARD_ART = makeCardArt('#11132b', '#2b1b59', '#5B5CE2', 'STUDIO 01', 'HOLOGRAPHIC EDITION')
const PAPER_ART = makeCardArt('#1f1b24', '#312e81', '#FF805D', 'DRAFT BRIEF', 'HOLD & CRUMPLE')

const CAROUSEL_ITEMS = [
  { src: makeCardArt('#14172b', '#312e81', '#5B5CE2', 'INDIGO', 'SHADER 01'), title: 'Indigo Field', subtitle: 'Spectral GLSL' },
  { src: makeCardArt('#261214', '#7c2d12', '#FF805D', 'CORAL', 'MOTION 02'), title: 'Coral Pulse', subtitle: 'Spring Solver' },
  { src: makeCardArt('#0e231c', '#065f46', '#B9DCC9', 'SAGE', 'OPTICS 03'), title: 'Sage Optics', subtitle: 'Refraction' },
  { src: makeCardArt('#1d132e', '#581c87', '#E8D9FF', 'LAVENDER', 'PRISM 04'), title: 'Lavender Arc', subtitle: 'Spatial 3D' },
  { src: makeCardArt('#18181b', '#27272a', '#38bdf8', 'SLATE', 'FLUID 05'), title: 'Slate Fluid', subtitle: 'Navier-Stokes' },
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

function ShredderShowcase() {
  const [docs] = useState([
    { id: 'doc-1', title: 'Legacy Draft v1', tag: 'CONFIDENTIAL' },
    { id: 'doc-2', title: 'Q4 Unused Specs', tag: 'ARCHIVE' },
    { id: 'doc-3', title: 'Temp Token Key', tag: 'EXPIRED' },
  ])
  return (
    <Stage hint="Drag card into slot to shred">
      <Shredder
        items={docs}
        width={290}
        height={175}
        loopAfterDelete
        renderItem={(item) => (
          <div className="flex h-full w-full flex-col justify-between rounded-xl border border-zinc-200 bg-[#F8F7F3] p-5 text-[#202124] shadow-md">
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#FF805D]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#c2410c]">
                {item.tag}
              </span>
              <span className="font-mono text-[10px] text-[#777873]">DRAG DOWN ↓</span>
            </div>
            <div>
              <div className="font-display text-lg font-bold">{item.title}</div>
              <div className="text-xs text-[#777873]">Pull into the shredder mouth</div>
            </div>
          </div>
        )}
      />
    </Stage>
  )
}

function SquishSwitchShowcase() {
  const [checked, setChecked] = useState(true)
  return (
    <Stage hint="Toggle switch for spring squash">
      <div className="flex flex-col items-center gap-4">
        <SquishSwitch
          checked={checked}
          onChange={setChecked}
          trackOnColor="#5B5CE2"
          label="Studio Motion Engine"
        />
        <span className="font-mono text-xs text-zinc-400">
          State: {checked ? 'ACTIVE' : 'PAUSED'}
        </span>
      </div>
    </Stage>
  )
}

function SloshGaugeShowcase() {
  const [val, setVal] = useState(64)
  return (
    <Stage hint="Drag liquid level up and down">
      <div className="flex flex-col items-center gap-3">
        <SloshGauge
          value={val}
          onChange={setVal}
          liquidColor="#5B5CE2"
          interactive
          showValue
          width={240}
          height={96}
        />
        <span className="font-mono text-[11px] text-zinc-400">Drag across gauge · {Math.round(val)}%</span>
      </div>
    </Stage>
  )
}

function TearTicketShowcase() {
  return (
    <Stage hint="Pull stub to tear along perforation">
      <TearTicket
        width={330}
        height={138}
        background="#F8F7F3"
        color="#202124"
        stubBackground="#E8D9FF"
        stub={
          <div className="flex h-full flex-col items-center justify-center p-2 text-center text-[#202124]">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#5B5CE2]">
              ADMIT ONE
            </span>
            <span className="mt-1 font-display text-sm font-bold">#042</span>
          </div>
        }
      >
        <div className="flex h-full flex-col justify-between p-4 text-[#202124]">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#B9DCC9] px-2.5 py-0.5 font-mono text-[10px] font-semibold">
              STUDIO PASS
            </span>
            <span className="font-mono text-[10px] text-[#777873]">2026</span>
          </div>
          <div>
            <div className="font-display text-base font-bold">Creative Motion Showcase</div>
            <div className="text-[11px] text-[#777873]">Drag the lavender stub to tear</div>
          </div>
        </div>
      </TearTicket>
    </Stage>
  )
}

export function renderReactBitsIndex(id: ReactBitsIndexId): ReactNode {
  switch (id) {
    case 'inspo--rb-heatwave':
      return (
        <Stage hint="Thermal plasma refraction field">
          <Heatwave
            colors={['#5B5CE2', '#FF805D', '#E8D9FF']}
            backgroundColor="#09090b"
            className="h-full w-full"
          />
          <div className="pointer-events-none relative z-10 font-display text-2xl font-bold text-white">
            Heatwave Shader
          </div>
        </Stage>
      )

    case 'inspo--rb-line-spiral':
      return (
        <Stage hint="Twisting spectral spiral lines">
          <LineSpiral
            colors={['#5B5CE2', '#FF805D', '#B9DCC9']}
            lines={24}
            layers={4}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-neon-glyphs':
      return (
        <Stage hint="Luminous glyph matrix">
          <NeonGlyphs
            colors={['#5B5CE2', '#E8D9FF', '#FF805D']}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-holo-mosaic':
      return (
        <Stage hint="Hover tiles for iridescent shimmer">
          <HoloMosaic
            color="#5B5CE2"
            spectrum="full"
            tileSize={36}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-gradient-ascii':
      return (
        <Stage hint="Procedural gradient ASCII flow">
          <GradientASCII
            colors={['#5B5CE2', '#FF805D', '#B9DCC9']}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-flux-lines':
      return (
        <Stage hint="Liquid magnetic flux lines">
          <FluxLines
            colors={['#5B5CE2', '#E8D9FF', '#FF805D']}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-holo-card':
      return (
        <Stage hint="Move cursor over foil card">
          <HoloCard
            image={HOLO_CARD_ART}
            preset="cosmos"
            width={220}
            glare={0.8}
            edgeSparkle={0.9}
          />
        </Stage>
      )

    case 'inspo--rb-circular-carousel':
      return (
        <Stage hint="Drag horizontally across 3D cylinder">
          <CircularCarousel
            items={CAROUSEL_ITEMS}
            preset="cylinder"
            cardWidth={170}
            autoplay="drift"
            pauseOnHover
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-flex-carousel':
      return (
        <Stage hint="Drag or click cards for OGL bend">
          <FlexCarousel
            items={CAROUSEL_ITEMS}
            preset="liquid"
            cardHeight={220}
            className="h-full w-full"
          />
        </Stage>
      )

    case 'inspo--rb-specular-button':
      return (
        <Stage hint="Hover & press specular glass pill">
          <SpecularButton tint="#5B5CE2" size="lg">
            Launch Studio
          </SpecularButton>
        </Stage>
      )

    case 'inspo--rb-tech-text':
      return (
        <Stage hint="Hover across technical wireframe text">
          <div className="px-6">
            <TechText
              text="CREATIVE STUDIO"
              fontSize={52}
              color="#ffffff"
              accentColor="#5B5CE2"
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-split-flap-text':
      return (
        <Stage hint="Mechanical departure-board flip">
          <SplitFlapText
            words={['STUDIO', 'MOTION', 'SYSTEM', 'INSPO']}
            cycleDelay={2400}
            tileColor="#111827"
            textColor="#f8fafc"
          />
        </Stage>
      )

    case 'inspo--rb-shredder':
      return <ShredderShowcase />

    case 'inspo--rb-paper-crumple':
      return (
        <Stage hint="Press & hold card to crumple in 3D">
          <PaperCrumple
            src={PAPER_ART}
            width={210}
            height={270}
            sceneHeight={340}
            releaseBehavior="restore"
          />
        </Stage>
      )

    case 'inspo--rb-tear-ticket':
      return <TearTicketShowcase />

    case 'inspo--rb-voice-pill':
      return (
        <Stage hint="Hold or click mic pill">
          <VoicePill
            accentColor="#5B5CE2"
            showTime
            waveform
            slideToCancel
          />
        </Stage>
      )

    case 'inspo--rb-prompt-bar':
      return (
        <Stage hint="Type @ or / · select model & effort">
          <div className="w-full max-w-lg px-4">
            <PromptBar placeholder="Ask studio assistant (@sources, /commands)..." />
          </div>
        </Stage>
      )

    case 'inspo--rb-slosh-gauge':
      return <SloshGaugeShowcase />

    case 'inspo--rb-sling-button':
      return (
        <Stage hint="Pull back and release to sling">
          <SlingButton accentColor="#5B5CE2" padColor="#18181b" />
        </Stage>
      )

    case 'inspo--rb-squish-switch':
      return <SquishSwitchShowcase />

    case 'inspo--rb-slide-commit':
      return (
        <Stage hint="Slide grip to confirm action">
          <div className="w-72">
            <SlideCommit label="Slide to deploy" doneLabel="Deployed!" />
          </div>
        </Stage>
      )

    case 'inspo--rb-dock':
      return (
        <Stage hint="Move cursor across dock icons">
          <div className="relative flex h-full w-full items-end justify-center pb-8">
            <Dock
              items={[
                { icon: <Home className="h-5 w-5" />, label: 'Home' },
                { icon: <Compass className="h-5 w-5" />, label: 'Explore' },
                { icon: <Layers className="h-5 w-5" />, label: 'Components', active: true },
                { icon: <Search className="h-5 w-5" />, label: 'Search' },
                { icon: <Bookmark className="h-5 w-5" />, label: 'Saved' },
                { icon: <Sparkles className="h-5 w-5" />, label: 'Studio' },
              ]}
              magnification={64}
              baseItemSize={46}
              accentColor="#5B5CE2"
            />
          </div>
        </Stage>
      )

    case 'inspo--rb-spotlight-card':
      return (
        <Stage hint="Move pointer to illuminate card">
          <SpotlightCard
            spotlightColor="#5B5CE2"
            intensity={0.75}
            spotlightSize={260}
            className="w-80 rounded-2xl p-6"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-300">
              Ambient Spotlight
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-white">Spotlight Card</h3>
            <p className="mt-1.5 text-xs text-zinc-400">
              Exponential falloff spotlight with subtle grain and proximity border illumination.
            </p>
          </SpotlightCard>
        </Stage>
      )

    case 'inspo--rb-reflective-card':
      return (
        <Stage hint="Hover for brushed reflective chrome">
          <ReflectiveCard
            name="STUDIO PASS"
            role="Creative Engineer"
            badge="VERIFIED"
            status="ONLINE"
            idLabel="NODE"
            idValue="RB-2026"
            enableTilt
            width={300}
            height={210}
          />
        </Stage>
      )

    case 'inspo--rb-ferrofluid':
      return (
        <Stage hint="Magnetic ferrofluid spike shader">
          <Ferrofluid
            colors={['#5B5CE2', '#FF805D', '#E8D9FF']}
            className="h-full w-full"
          />
        </Stage>
      )
  }
}
