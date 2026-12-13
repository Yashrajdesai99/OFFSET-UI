import { Suspense, useState, type ReactNode } from 'react'
import { RotateCcw, SlidersHorizontal, Sun, Moon } from 'lucide-react'
import '@/shaders/threeui.css'

import { ThreeDPaper, type ThreeDPaperVariant } from '@/shaders/3d-paper/ThreeDPaper'
import {
  JapaneseTowerLandscape,
  TOWER_COUNTRIES,
  type TowerCountry,
} from '@/shaders/japanese-tower/JapaneseTowerLandscape'
import {
  LandscapeScene,
  LANDSCAPE_VARIANTS,
  type LandscapeVariant,
} from '@/shaders/landscape/LandscapeScene'
import { TempleNightScene } from '@/shaders/temple-night/TempleNightScene'
import { KiboriAssets, type KiboriAssetsVariant } from '@/shaders/kibori-assets/KiboriAssets'
import {
  DarkSoulsHoloCard,
  DARK_SOULS_HOLO_CARD_VARIANTS,
  type DarkSoulsHoloCardVariant,
} from '@/shaders/dark-souls-holo-card/DarkSoulsHoloCard'
import { OrbGallery } from '@/shaders/orb-gallery/OrbGallery'
import { BrandOrbs, BRAND_ORB_VARIANTS, type BrandOrbVariant } from '@/shaders/brand-orbs/BrandOrbs'
import {
  CharacterCarousel,
  type CharacterCarouselVariant,
} from '@/shaders/character-carousel/CharacterCarousel'
import { GlobeCollection, type GlobeVariant } from '@/shaders/globe/GlobeCollection'
import {
  ConstellationField,
  type ConstellationFieldVariant,
} from '@/shaders/constellation-field/ConstellationField'
import {
  PortalFieldCollection,
  type PortalFieldVariant,
} from '@/shaders/portal-field/PortalFieldCollection'
import {
  PredictiveArcCanvas,
  type PredictiveArcVariant,
} from '@/shaders/predictive-arc/PredictiveArcCollection'
import { LaserCollection, type LaserVariant } from '@/shaders/laser/LaserCollection'
import { CrtBackground, CRT_VARIANTS, type CrtVariant } from '@/shaders/crt/CrtBackground'
import { LiquidFormBackground } from '@/shaders/liquid-form/LiquidFormBackground'
import { ElementsCollection, type ElementsVariant } from '@/shaders/elements/ElementsCollection'
import {
  SkeuomorphicToggleCollection,
  SKEUOMORPHIC_TOGGLE_VARIANTS,
  type SkeuomorphicToggleVariant,
} from '@/shaders/skeuomorphic-toggle/SkeuomorphicToggleCollection'
import { GlassAiButton } from '@/shaders/glass-ai-button/GlassAiButton'
import { EclipseDescentButton } from '@/shaders/aura-weekly-november-2026/EclipseDescentButton'
import { PocketQuestCtaButton } from '@/shaders/aura-weekly-november-2026/PocketQuestCtaButton'
import { CircleButtons, type CircleButtonVariant } from '@/shaders/circle-buttons/CircleButtons'
import { SignUpButton } from '@/shaders/sign-up-button/SignUpButton'
import { FormaAiCtaButton } from '@/shaders/aura-weekly-november-2026/FormaAiCtaButton'
import { VantaRiftExpeditionButton } from '@/shaders/aura-weekly-november-2026/VantaRiftExpeditionButton'
import { MarcusBookAShoot } from '@/shaders/aura-weekly-november-2026/MarcusBookAShoot'
import {
  AnimatedTopDock,
  ANIMATED_TOP_DOCK_VARIANTS,
  type AnimatedTopDockVariant,
} from '@/shaders/animated-top-dock/AnimatedTopDock'
import { UplinkLoader } from '@/shaders/uplink-loader/UplinkLoader'
import { KoiStudies } from '@/shaders/koi-studies/KoiStudies'
import { Sketchbook } from '@/shaders/sketchbook/Sketchbook'
import {
  TextPathStudies,
  type TextPathStudiesVariant,
} from '@/shaders/text-path-studies/TextPathStudies'
import {
  TextAnimationCollection,
  type TextAnimationVariant,
} from '@/shaders/article-headings/TextAnimationCollection'
import { SemanticBloom } from '@/shaders/semantic-bloom/SemanticBloom'
import { SectionPocketHeroes } from '@/shaders/aura-weekly-november-2026/SectionPocketHeroes'
import { EtaleNumeralPlates } from '@/shaders/aura-weekly-november-2026/EtaleNumeralPlates'
import {
  GalleryHeading,
  PerformanceGauges,
} from '@/shaders/neuform-isolated/NeuformIsolatedEffects'
import {
  DiagnosticsPanel,
  WireframeForms,
} from '@/shaders/neuform-isolated/NeuformBatchEffects'
import { EngravedCertificate } from '@/shaders/neuform-isolated/NeuformCraftEffects'

interface StageShellProps<V extends string = string> {
  label: string
  variants?: readonly V[]
  defaultVariant?: V
  supportsMode?: boolean
  defaultMode?: 'dark' | 'light'
  children: (state: { variant: V; mode: 'dark' | 'light'; nonce: number }) => ReactNode
}

function ThreeUIInteractiveStage<V extends string = string>({
  label,
  variants,
  defaultVariant,
  supportsMode = false,
  defaultMode = 'dark',
  children,
}: StageShellProps<V>) {
  const initialVariant = (defaultVariant ?? variants?.[0] ?? ('' as V)) as V
  const [variant, setVariant] = useState<V>(initialVariant)
  const [mode, setMode] = useState<'dark' | 'light'>(defaultMode)
  const [nonce, setNonce] = useState(0)

  const hasBar = Boolean((variants && variants.length > 1) || supportsMode)

  return (
    <div className="threeui-stage-shell w-full space-y-2.5">
      <div className="shader-frame border border-white/10 shadow-2xl">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#0b0c12] font-mono text-xs text-white/60">
              Loading {label}…
            </div>
          }
        >
          {children({ variant, mode, nonce })}
        </Suspense>
      </div>

      <div className="threeui-showcase-controls flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface/90 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted mr-1">
            <SlidersHorizontal className="h-3 w-3 text-[#5227FF]" />
            {label}
          </span>
          {variants &&
            variants.length > 1 &&
            variants.slice(0, 10).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVariant(v)}
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition cursor-pointer ${
                  variant === v
                    ? 'border-[#5227FF] bg-[#5227FF]/15 font-semibold text-primary'
                    : 'border-hairline text-secondary hover:text-primary'
                }`}
              >
                {v}
              </button>
            ))}
        </div>

        <div className="flex items-center gap-1.5">
          {supportsMode && (
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
              className="inline-flex items-center gap-1 rounded-md border border-hairline px-2 py-0.5 font-mono text-[10px] text-secondary hover:text-primary cursor-pointer"
            >
              {mode === 'dark' ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              {mode}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (hasBar) {
                setVariant(initialVariant)
                setMode(defaultMode)
              }
              setNonce((n) => n + 1)
            }}
            className="inline-flex items-center gap-1 rounded-md border border-hairline px-2 py-0.5 font-mono text-[10px] text-secondary hover:text-primary cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            {hasBar ? 'Reset' : 'Replay'}
          </button>
        </div>
      </div>
    </div>
  )
}

const PAPER_VARIANTS: readonly ThreeDPaperVariant[] = ['original', 'site-of-the-year', 'japanese', 'certificate']
const KIBORI_VARIANTS: readonly KiboriAssetsVariant[] = [
  'asanoha', 'seigaiha', 'through-tenon', 'yakisugi', 'oire-nomi', 'dogu-maki', 'urushi', 'hake', 'tansu', 'kanna',
]
const CHARACTER_VARIANTS: readonly CharacterCarouselVariant[] = ['filmstrip', 'wave']
const GLOBE_VARIANTS: readonly GlobeVariant[] = ['energy-orb', 'tangled-constellations', 'network-globe']
const CONSTELLATION_VARIANTS: readonly ConstellationFieldVariant[] = [
  'constellation-field', 'particle-drift', 'particle-network', 'gateway-flow', 'connectivity-graph', 'interface-lines', 'defense-lines', 'topo-field',
]
const PORTAL_VARIANTS: readonly PortalFieldVariant[] = [
  'portal-field', 'flow-field', 'cloud-field', 'bell-field', 'stream-convergence',
]
const PREDICTIVE_VARIANTS: readonly PredictiveArcVariant[] = [
  'predictive', 'data-pixel', 'signal-particles', 'override-grid', 'ribbon-field', 'void-field', 'halftone-flow', 'amber-halftone',
]
const LASER_VARIANTS: readonly LaserVariant[] = [
  'matrix-field', 'atmospheric-blade', 'vanishing-array', 'prism-aperture', 'halftone-relay',
]
const ELEMENT_VARIANTS_ALL: readonly ElementsVariant[] = [
  'water', 'lightning', 'fire', 'condensation', 'generative-tree',
]
const CIRCLE_VARIANTS: readonly CircleButtonVariant[] = ['play', 'plus', 'mail']
const TEXT_PATH_VARIANTS: readonly TextPathStudiesVariant[] = [
  'globe-study', 'outline-typeflow', 'morphing-glyph-cloud', 'cloth-study', 'ripple-study', 'ball-study',
]
const TEXT_ANIM_VARIANTS: readonly TextAnimationVariant[] = [
  'article-headings', 'neon-sign', 'threeui-intro', 'particle-wordmark', 'audio-wordmark',
]
const GAUGE_VARIANTS = ['tachometer', 'power', 'speedometer', 'boost'] as const
const DIAG_VARIANTS = ['layers', 'flow', 'nodes'] as const
const WIREFRAME_VARIANTS = ['cube', 'sphere', 'cylinders'] as const

export function ThreeUI40Showcase({ slug }: { slug: string }) {
  switch (slug) {
    case '3d-paper':
      return (
        <ThreeUIInteractiveStage label="ThreeDPaper" variants={PAPER_VARIANTS} defaultVariant="original">
          {({ variant, nonce }) => <ThreeDPaper key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'japanese-tower':
      return (
        <ThreeUIInteractiveStage label="JapaneseTower" variants={TOWER_COUNTRIES} defaultVariant="japan">
          {({ variant, nonce }) => <JapaneseTowerLandscape key={nonce} country={variant as TowerCountry} />}
        </ThreeUIInteractiveStage>
      )
    case 'landscape':
      return (
        <ThreeUIInteractiveStage label="LandscapeScene" variants={LANDSCAPE_VARIANTS} defaultVariant="sunrise">
          {({ variant, nonce }) => <LandscapeScene key={nonce} variant={variant as LandscapeVariant} />}
        </ThreeUIInteractiveStage>
      )
    case 'temple-night':
      return (
        <ThreeUIInteractiveStage label="TempleNight">
          {({ nonce }) => <TempleNightScene key={nonce} variant="temple-night" />}
        </ThreeUIInteractiveStage>
      )
    case 'kibori-assets':
      return (
        <ThreeUIInteractiveStage label="KiboriAssets" variants={KIBORI_VARIANTS} defaultVariant="asanoha" supportsMode>
          {({ variant, mode, nonce }) => <KiboriAssets key={`${variant}-${mode}-${nonce}`} variant={variant} background={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'dark-souls-holo-card':
      return (
        <ThreeUIInteractiveStage label="DarkSoulsHoloCard" variants={DARK_SOULS_HOLO_CARD_VARIANTS} defaultVariant="ashen-one">
          {({ variant, nonce }) => <DarkSoulsHoloCard key={nonce} variant={variant as DarkSoulsHoloCardVariant} />}
        </ThreeUIInteractiveStage>
      )
    case 'orb-gallery':
      return (
        <ThreeUIInteractiveStage label="OrbGallery">
          {({ nonce }) => <OrbGallery key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'brand-orbs':
      return (
        <ThreeUIInteractiveStage label="BrandOrbs" variants={BRAND_ORB_VARIANTS} defaultVariant="claude" supportsMode>
          {({ variant, mode, nonce }) => <BrandOrbs key={nonce} variant={variant as BrandOrbVariant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'character-carousel':
      return (
        <ThreeUIInteractiveStage label="CharacterCarousel" variants={CHARACTER_VARIANTS} defaultVariant="filmstrip">
          {({ variant, nonce }) => <CharacterCarousel key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'energy-orb':
      return (
        <ThreeUIInteractiveStage label="EnergyOrb & Globes" variants={GLOBE_VARIANTS} defaultVariant="energy-orb">
          {({ variant, nonce }) => <GlobeCollection key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'constellation-field':
      return (
        <ThreeUIInteractiveStage label="ConstellationField" variants={CONSTELLATION_VARIANTS} defaultVariant="constellation-field" supportsMode>
          {({ variant, mode, nonce }) => <ConstellationField key={nonce} variant={variant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'portal-field':
      return (
        <ThreeUIInteractiveStage label="PortalField" variants={PORTAL_VARIANTS} defaultVariant="portal-field">
          {({ variant, nonce }) => <PortalFieldCollection key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'predictive-arc':
      return (
        <ThreeUIInteractiveStage label="PredictiveArc" variants={PREDICTIVE_VARIANTS} defaultVariant="predictive">
          {({ variant, nonce }) => <PredictiveArcCanvas key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'matrix-field':
      return (
        <ThreeUIInteractiveStage label="MatrixField Lasers" variants={LASER_VARIANTS} defaultVariant="matrix-field">
          {({ variant, nonce }) => <LaserCollection key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'crt':
      return (
        <ThreeUIInteractiveStage label="CRT Shader" variants={CRT_VARIANTS} defaultVariant="terminal">
          {({ variant, nonce }) => <CrtBackground key={nonce} variant={variant as CrtVariant} />}
        </ThreeUIInteractiveStage>
      )
    case 'liquid-form':
      return (
        <ThreeUIInteractiveStage label="LiquidForm">
          {({ nonce }) => <LiquidFormBackground key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'elements':
      return (
        <ThreeUIInteractiveStage label="ElementsCollection" variants={ELEMENT_VARIANTS_ALL} defaultVariant="water">
          {({ variant, nonce }) => <ElementsCollection key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'skeuomorphic-toggle':
      return (
        <ThreeUIInteractiveStage label="SkeuomorphicToggle" variants={SKEUOMORPHIC_TOGGLE_VARIANTS} defaultVariant="glass" supportsMode>
          {({ variant, mode, nonce }) => <SkeuomorphicToggleCollection key={nonce} variant={variant as SkeuomorphicToggleVariant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'glass-ai-button':
      return (
        <ThreeUIInteractiveStage label="GlassAiButton">
          {({ nonce }) => <GlassAiButton key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'eclipse-descent-button':
      return (
        <ThreeUIInteractiveStage label="EclipseDescentButton">
          {({ nonce }) => <EclipseDescentButton key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'pocket-quest-cta-button':
      return (
        <ThreeUIInteractiveStage label="PocketQuestCtaButton">
          {({ nonce }) => <PocketQuestCtaButton key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'circle-buttons':
      return (
        <ThreeUIInteractiveStage label="CircleButtons" variants={CIRCLE_VARIANTS} defaultVariant="play" supportsMode>
          {({ variant, mode, nonce }) => (
            <div className="flex h-full w-full items-center justify-center bg-[#0c0d12]">
              <CircleButtons key={nonce} variant={variant} mode={mode} />
            </div>
          )}
        </ThreeUIInteractiveStage>
      )
    case 'sign-up-button':
      return (
        <ThreeUIInteractiveStage label="SignUpButton">
          {({ nonce }) => <SignUpButton key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'forma-ai-cta-button':
      return (
        <ThreeUIInteractiveStage label="FormaAiCtaButton">
          {({ nonce }) => <FormaAiCtaButton key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'vanta-rift-expedition-button':
      return (
        <ThreeUIInteractiveStage label="VantaRiftExpeditionButton">
          {({ nonce }) => <VantaRiftExpeditionButton key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'marcus-book-a-shoot':
      return (
        <ThreeUIInteractiveStage label="MarcusBookAShoot">
          {({ nonce }) => <MarcusBookAShoot key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'animated-top-dock':
      return (
        <ThreeUIInteractiveStage label="AnimatedTopDock" variants={ANIMATED_TOP_DOCK_VARIANTS} defaultVariant="sable">
          {({ variant, nonce }) => <AnimatedTopDock key={nonce} variant={variant as AnimatedTopDockVariant} />}
        </ThreeUIInteractiveStage>
      )
    case 'performance-gauges':
      return (
        <ThreeUIInteractiveStage label="PerformanceGauges" variants={GAUGE_VARIANTS} defaultVariant="tachometer" supportsMode>
          {({ variant, mode, nonce }) => <PerformanceGauges key={nonce} variant={variant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'uplink-loader':
      return (
        <ThreeUIInteractiveStage label="UplinkLoader">
          {({ nonce }) => <UplinkLoader key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'koi-studies':
      return (
        <ThreeUIInteractiveStage label="KoiStudies">
          {({ nonce }) => <KoiStudies key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'sketchbook':
      return (
        <ThreeUIInteractiveStage label="Sketchbook">
          {({ nonce }) => <Sketchbook key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'globe-study':
      return (
        <ThreeUIInteractiveStage label="TextPathStudies" variants={TEXT_PATH_VARIANTS} defaultVariant="globe-study" supportsMode>
          {({ variant, mode, nonce }) => <TextPathStudies key={nonce} variant={variant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'article-headings':
      return (
        <ThreeUIInteractiveStage label="TextAnimationCollection" variants={TEXT_ANIM_VARIANTS} defaultVariant="article-headings">
          {({ variant, nonce }) => <TextAnimationCollection key={nonce} variant={variant} />}
        </ThreeUIInteractiveStage>
      )
    case 'gallery-heading':
      return (
        <ThreeUIInteractiveStage label="GalleryHeading" supportsMode>
          {({ mode, nonce }) => <GalleryHeading key={nonce} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'semantic-bloom':
      return (
        <ThreeUIInteractiveStage label="SemanticBloom" supportsMode>
          {({ mode, nonce }) => <SemanticBloom key={nonce} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'diagnostics-panel':
      return (
        <ThreeUIInteractiveStage label="DiagnosticsPanel" variants={DIAG_VARIANTS} defaultVariant="layers" supportsMode>
          {({ variant, mode, nonce }) => <DiagnosticsPanel key={nonce} variant={variant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'engraved-certificate':
      return (
        <ThreeUIInteractiveStage label="EngravedCertificate">
          {({ nonce }) => <EngravedCertificate key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'wireframe-forms':
      return (
        <ThreeUIInteractiveStage label="WireframeForms" variants={WIREFRAME_VARIANTS} defaultVariant="cube" supportsMode>
          {({ variant, mode, nonce }) => <WireframeForms key={nonce} variant={variant} mode={mode} />}
        </ThreeUIInteractiveStage>
      )
    case 'section-pocket-heroes':
      return (
        <ThreeUIInteractiveStage label="SectionPocketHeroes">
          {({ nonce }) => <SectionPocketHeroes key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    case 'etale-numeral-plates':
      return (
        <ThreeUIInteractiveStage label="EtaleNumeralPlates">
          {({ nonce }) => <EtaleNumeralPlates key={nonce} />}
        </ThreeUIInteractiveStage>
      )
    default:
      return null
  }
}
