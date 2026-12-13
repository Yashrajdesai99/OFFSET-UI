import React, { lazy } from 'react'
import { Home, Layers, Sparkles, Terminal, Zap } from 'lucide-react'

const fullFillStyle: React.CSSProperties = {
  minWidth: 0,
  minHeight: 0,
  width: '100%',
  height: '100%',
}

// OriginKit (7 authorized local original files)
const OKBloomWaveText = lazy(() => import('@registry/originkit/bloom-wave-text/bloom-wave-text'))
const OKCrystalGlow = lazy(() => import('@registry/originkit/crystal-glow/crystal-glow'))
const OKHexagonHyperspace = lazy(() => import('@registry/originkit/hexagon-hyperspace/hexagon-hyperspace'))
const OKHoloFlipBadge = lazy(() => import('@registry/originkit/holo-flip-badge/holo-flip-badge'))
const OKQRCodeAssemble = lazy(() => import('@registry/originkit/qr-code-assemble/qr-code-assemble'))
const OKSatinCrescent = lazy(() => import('@registry/originkit/satin-crescent-bloom/satin-crescent-bloom'))
const OKStatusDotPicker = lazy(() => import('@registry/originkit/status-dot-picker/status-dot-picker'))
const ThreeUISparkBadge = lazy(() => import('../inspo/SparkBadgeShowcase'))
const ThreeUIShaderButtons = lazy(() => import('../inspo/ShaderButtonsShowcase'))
const ThreeUIGetStartedButton = lazy(() => import('../inspo/GetStartedButtonShowcase'))
const ThreeUILiquidMetalButton = lazy(() => import('../inspo/LiquidMetalButtonShowcase'))
const ThreeUITypographyVortex = lazy(() => import('../inspo/TypographyVortexShowcase'))
const ThreeUIAshenPress = lazy(() => import('../inspo/AshenPressShowcase'))
const ThreeUIWovenCloth = lazy(() => import('../inspo/WovenClothShowcase'))
const ThreeUIWarpField = lazy(() => import('../inspo/WarpFieldShowcase'))
const ThreeUISylvaLivingWorld = lazy(() => import('../inspo/SylvaLivingWorldShowcase'))
const ThreeUIBookshelf = lazy(() => import('../inspo/BookshelfShowcase'))
const ThreeUIStructureFlow = lazy(() => import('../inspo/StructureFlowShowcase'))
import { THREEUI_40_SLUGS } from '@/data/threeUi40Slugs'
const ThreeUI40Showcase = lazy(() =>
  import('../inspo/ThreeUI40Showcases').then((m) => ({ default: m.ThreeUI40Showcase }))
)
const THREEUI_40_SLUG_SET = new Set<string>(THREEUI_40_SLUGS)

// Kokonut UI (30 MIT original components)
const KokonutParticleButton = lazy(() => import('@registry/kokonutui/particle-button/particle-button'))
const KokonutAttractButton = lazy(() => import('@registry/kokonutui/attract-button/attract-button'))
const KokonutHoldButton = lazy(() => import('@registry/kokonutui/hold-button/hold-button'))
const KokonutCardFlip = lazy(() => import('@registry/kokonutui/card-flip/card-flip'))
const KokonutSmoothTab = lazy(() => import('@registry/kokonutui/smooth-tab/smooth-tab'))
const KokonutDynamicText = lazy(() => import('@registry/kokonutui/dynamic-text/dynamic-text'))
const KokonutAIPrompt = lazy(() => import('@registry/kokonutui/ai-prompt/ai-prompt'))
const KokonutAIReasoning = lazy(() => import('@registry/kokonutui/ai-reasoning/ai-reasoning'))
const KokonutActionSearchBar = lazy(
  () => import('@registry/kokonutui/action-search-bar/action-search-bar')
)
const KokonutAppleActivityCard = lazy(
  () => import('@registry/kokonutui/apple-activity-card/apple-activity-card')
)
const KokonutBackgroundPaths = lazy(
  () => import('@registry/kokonutui/background-paths/background-paths')
)
const KokonutBentoGrid = lazy(() => import('@registry/kokonutui/bento-grid/bento-grid'))
const KokonutMorphicNavbar = lazy(() =>
  import('@registry/kokonutui/morphic-navbar/morphic-navbar').then((m) => ({
    default: m.MorphicNavbar,
  }))
)
const KokonutSplitFlapText = lazy(
  () => import('@registry/kokonutui/split-flap-text/split-flap-text')
)
const KokonutTypeWriter = lazy(() => import('@registry/kokonutui/type-writer/type-writer'))
const KokonutSlideToConfirm = lazy(
  () => import('@registry/kokonutui/slide-to-confirm/slide-to-confirm')
)
const KokonutV0Button = lazy(() => import('@registry/kokonutui/v0-button/v0-button'))
const KokonutGradientButton = lazy(
  () => import('@registry/kokonutui/gradient-button/gradient-button')
)
const KokonutMetricCard = lazy(() => import('@registry/kokonutui/metric-card/metric-card'))
const KokonutUptimeCard = lazy(() => import('@registry/kokonutui/uptime-card/uptime-card'))
const KokonutSpendingRing = lazy(() => import('@registry/kokonutui/spending-ring/spending-ring'))
const KokonutAIVoice = lazy(() => import('@registry/kokonutui/ai-voice/ai-voice'))
const KokonutDetentDial = lazy(() => import('@registry/kokonutui/detent-dial/detent-dial'))
const KokonutLiquidSlider = lazy(() => import('@registry/kokonutui/liquid-slider/liquid-slider'))
const KokonutShapeHero = lazy(() => import('@registry/kokonutui/shape-hero/shape-hero'))
const KokonutDotField = lazy(() => import('@registry/kokonutui/dot-field/dot-field'))
const KokonutFlowField = lazy(() => import('@registry/kokonutui/flow-field/flow-field'))
const KokonutTopoBackground = lazy(() => import('@registry/kokonutui/topo-background/topo-background'))
const KokonutCradleText = lazy(() => import('@registry/kokonutui/cradle-text/cradle-text'))
const KokonutCurrencyTransfer = lazy(() => import('@registry/kokonutui/currency-transfer/currency-transfer'))

// SmoothUI (20 MIT original blocks & components)
const SmoothCta1 = lazy(() =>
  import('@registry/smoothui/cta-1/index').then((m) => ({ default: m.CtaCentered }))
)
const SmoothCta2 = lazy(() =>
  import('@registry/smoothui/cta-2/index').then((m) => ({ default: m.CtaSplit }))
)
const SmoothCta3 = lazy(() =>
  import('@registry/smoothui/cta-3/index').then((m) => ({ default: m.CtaBanner }))
)
const SmoothFaq1 = lazy(() =>
  import('@registry/smoothui/faq-1/index').then((m) => ({ default: m.FaqsGrid }))
)
const SmoothFeatures1 = lazy(() =>
  import('@registry/smoothui/features-1/index').then((m) => ({ default: m.FeaturesGrid }))
)
const SmoothFooter1 = lazy(() =>
  import('@registry/smoothui/footer-1/index').then((m) => ({ default: m.FooterSimple }))
)
const SmoothHeader1 = lazy(() =>
  import('@registry/smoothui/header-1/index').then((m) => ({ default: m.HeroGrid }))
)
const SmoothHeader2 = lazy(() =>
  import('@registry/smoothui/header-2/index').then((m) => ({ default: m.HeroProduct }))
)
const SmoothLogoCloud1 = lazy(() =>
  import('@registry/smoothui/logo-cloud-1/index').then((m) => ({ default: m.LogoCloudSimple }))
)
const SmoothAuroraCurtain = lazy(() => import('@registry/smoothui/aurora-curtain/index'))
const SmoothExpandableCards = lazy(() => import('@registry/smoothui/expandable-cards/index'))
const SmoothScrollableCardStack = lazy(
  () => import('@registry/smoothui/scrollable-card-stack/index')
)
const SmoothPowerOffSlide = lazy(() => import('@registry/smoothui/power-off-slide/index'))
const SmoothAnimatedTags = lazy(() => import('@registry/smoothui/animated-tags/index'))
const SmoothMagneticButton = lazy(() => import('@registry/smoothui/magnetic-button/index'))
const SmoothScrambleHover = lazy(() => import('@registry/smoothui/scramble-hover/index'))
const SmoothWaveText = lazy(() => import('@registry/smoothui/wave-text/index'))
const SmoothPriceFlow = lazy(() => import('@registry/smoothui/price-flow/index'))
const SmoothContributionGraph = lazy(() =>
  import('@registry/smoothui/contribution-graph/index').then((m) => ({
    default: m.ContributionGraph,
  }))
)
const SmoothReviewsCarousel = lazy(() => import('@registry/smoothui/reviews-carousel/index'))

// Cult UI (6 MIT original components)
const CultDynamicIslandPreview = lazy(() =>
  import('@registry/cult-ui/dynamic-island/dynamic-island').then((m) => ({
    default: function CultDynamicIslandHost() {
      const {
        DynamicIslandProvider,
        DynamicIsland,
        DynamicContainer,
        DynamicTitle,
        DynamicDescription,
        SIZE_PRESETS,
        useDynamicIslandSize,
      } = m
      function Controls() {
        const { setSize, state } = useDynamicIslandSize()
        return (
          <div className="flex flex-col items-center gap-4">
            <DynamicIsland id="cult-island-preview">
              <DynamicContainer className="flex h-full w-full flex-col justify-center px-4 text-white">
                <DynamicTitle className="text-xs font-semibold">
                  {state.size === SIZE_PRESETS.DEFAULT ? 'Dynamic Island' : 'Active Build'}
                </DynamicTitle>
                {state.size !== SIZE_PRESETS.DEFAULT && (
                  <DynamicDescription className="text-[11px] text-zinc-300">
                    Cult UI spring preset: {state.size}
                  </DynamicDescription>
                )}
              </DynamicContainer>
            </DynamicIsland>
            <div className="flex flex-wrap justify-center gap-1.5">
              {(
                [
                  { label: 'Default', preset: SIZE_PRESETS.DEFAULT },
                  { label: 'Compact', preset: SIZE_PRESETS.COMPACT_LONG },
                  { label: 'Medium', preset: SIZE_PRESETS.MEDIUM },
                  { label: 'Tall', preset: SIZE_PRESETS.TALL },
                ] as const
              ).map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => setSize(b.preset)}
                  className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-muted cursor-pointer"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        )
      }
      return (
        <DynamicIslandProvider initialSize={SIZE_PRESETS.DEFAULT}>
          <Controls />
        </DynamicIslandProvider>
      )
    },
  }))
)

const CultMorphSurface = lazy(() =>
  import('@registry/cult-ui/morph-surface/morph-surface').then((m) => ({
    default: function CultMorphSurfaceHost() {
      return <m.MorphSurface triggerLabel="Feedback" />
    },
  }))
)

const CultTextureCard = lazy(() =>
  import('@registry/cult-ui/texture-card/texture-card').then((m) => ({
    default: function CultTextureCardHost() {
      return (
        <m.TextureCardStyled className="w-72">
          <m.TextureCardHeader className="p-4">
            <m.TextureCardTitle className="text-sm">Texture Card</m.TextureCardTitle>
            <m.TextureCardDescription className="text-xs">
              Original Cult UI layered bezel card
            </m.TextureCardDescription>
          </m.TextureCardHeader>
          <m.TextureCardContent className="px-4 pb-4 text-xs">
            Nested tactile borders with zero approximation.
          </m.TextureCardContent>
        </m.TextureCardStyled>
      )
    },
  }))
)

const CultTextureButton = lazy(() =>
  import('@registry/cult-ui/texture-button/texture-button').then((m) => ({
    default: function CultTextureButtonHost() {
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <m.TextureButton variant="primary" className="w-auto">
            <span className="px-4 py-1.5">Primary Action</span>
          </m.TextureButton>
          <m.TextureButton variant="accent" className="w-auto">
            <span className="px-4 py-1.5">Accent CTA</span>
          </m.TextureButton>
        </div>
      )
    },
  }))
)

const CultDirectionAwareTabs = lazy(() =>
  import('@registry/cult-ui/direction-aware-tabs/direction-aware-tabs').then((m) => ({
    default: function CultDirectionTabsHost() {
      const tabs = [
        {
          id: 0,
          label: 'Overview',
          content: (
            <div className="rounded-xl border border-border bg-card p-3 text-xs text-card-foreground">
              Original Cult UI DirectionAwareTabs content panel 1.
            </div>
          ),
        },
        {
          id: 1,
          label: 'Motion',
          content: (
            <div className="rounded-xl border border-border bg-card p-3 text-xs text-card-foreground">
              Directional slide springs powered by react-use-measure + motion/react.
            </div>
          ),
        },
        {
          id: 2,
          label: 'Code',
          content: (
            <div className="rounded-xl border border-border bg-card p-3 text-xs text-card-foreground">
              Preserved verbatim from nolly-studio/cult-ui (MIT).
            </div>
          ),
        },
      ]
      return <m.DirectionAwareTabs tabs={tabs} />
    },
  }))
)

const CultDock = lazy(() =>
  import('@registry/cult-ui/dock/dock').then((m) => ({
    default: function CultDockHost() {
      const items = [
        { icon: Home, color: '%230055ff' },
        { icon: Layers, color: '%238b5cf6' },
        { icon: Sparkles, color: '%23ec4899' },
        { icon: Terminal, color: '%2310b981' },
        { icon: Zap, color: '%23f59e0b' },
      ]
      return (
        <m.Dock>
          {items.map((item, idx) => {
            const Icon = item.icon
            const svgSrc = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" rx="24" fill="${item.color}"/></svg>`
            return (
              <m.DockCard key={idx} id={String(idx)}>
                <m.DockCardInner id={String(idx)} src={svgSrc}>
                  <Icon className="h-5 w-5 text-white" />
                </m.DockCardInner>
              </m.DockCard>
            )
          })}
        </m.Dock>
      )
    },
  }))
)

// Animata (4 MIT original components)
const AnimataAiButton = lazy(() => import('@registry/animata/ai-button/ai-button'))
const AnimataShiningButton = lazy(() => import('@registry/animata/shining-button/shining-button'))
const AnimataSlideArrowButton = lazy(() => import('@registry/animata/slide-arrow-button/slide-arrow-button'))
const AnimataWorkButton = lazy(() => import('@registry/animata/work-button/work-button'))

// Metal FX (MIT original WebGL/Canvas metallic border component)
const JakubMetalFx = lazy(() =>
  import('@registry/metal-fx/metalfx/MetalFx').then((m) => ({
    default: function MetalFxHost() {
      return (
        <m.MetalFx variant="button" preset="chromatic" theme="dark">
          <button
            type="button"
            className="relative flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-xs font-semibold tracking-wide text-white cursor-pointer"
          >
            Liquid Metal FX
          </button>
        </m.MetalFx>
      )
    },
  }))
)

// BorderBeam & ThinkingOrb (Jakub Antalik MIT)
const JakubBorderBeam = lazy(() =>
  import('@registry/border-beam/borderbeam/BorderBeam').then((m) => ({
    default: function BorderBeamHost() {
      return (
        <m.BorderBeam>
          <div className="rounded-xl bg-zinc-950 px-6 py-4 text-xs font-medium text-white">
            Jakub Antalik BorderBeam
          </div>
        </m.BorderBeam>
      )
    },
  }))
)

const JakubThinkingOrb = lazy(() =>
  import('@registry/thinking-orbs/thinkingorb/ThinkingOrb').then((m) => ({
    default: function ThinkingOrbHost() {
      return (
        <div className="flex flex-col items-center gap-2">
          <m.ThinkingOrb state="working" size={64} />
          <span className="font-mono text-[11px] text-muted">ThinkingOrb · working</span>
        </div>
      )
    },
  }))
)

const CultRollingNumberHost = lazy(() =>
  import('@registry/cult-ui/rolling-number/rolling-number').then((m) => ({
    default: function RollingNumberDemo() {
      const [val, setVal] = React.useState(1240)
      return (
        <div className="flex flex-col items-center gap-3">
          <div className="font-mono text-3xl font-bold text-primary">
            <m.RollingNumber value={val} />
          </div>
          <button
            type="button"
            onClick={() => setVal((v) => v + 250)}
            className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-medium text-primary hover:border-strong cursor-pointer"
          >
            +250 Increment
          </button>
        </div>
      )
    },
  }))
)
const CultCanvasFractalGrid = lazy(() => import('@registry/cult-ui/canvas-fractal-grid/canvas-fractal-grid'))
const CultCosmicButtonHost = lazy(() =>
  import('@registry/cult-ui/cosmic-button/cosmic-button').then((m) => ({
    default: function CosmicBtnDemo() {
      return (
        <m.CosmicButton as="button" type="button">
          Cosmic Action
        </m.CosmicButton>
      )
    },
  }))
)
const CultLightBoardHost = lazy(() =>
  import('@registry/cult-ui/lightboard/lightboard').then((m) => ({
    default: function LightBoardDemo() {
      return (
        <div className="w-full overflow-hidden rounded-xl bg-zinc-950 p-3">
          <m.LightBoard text="UNIVERSAL UI" rows={7} gap={2} lightSize={4} />
        </div>
      )
    },
  }))
)
const CultThreeDCarousel = lazy(() => import('@registry/cult-ui/three-d-carousel/three-d-carousel'))
const CultGradientHeadingHost = lazy(() =>
  import('@registry/cult-ui/gradient-heading/gradient-heading').then((m) => ({
    default: function GradientHeadingDemo() {
      return (
        <m.GradientHeading variant="pink" size="lg">
          Cult Gradient Heading
        </m.GradientHeading>
      )
    },
  }))
)

// Eldora UI (8 MIT original components)
const EldoraSvgRipple = lazy(() => import('@registry/eldoraui/svg-ripple-effect/svg-ripple-effect'))
const EldoraLetterPullUp = lazy(() =>
  import('@registry/eldoraui/letter-pull-up-text/letter-pull-up-text').then((m) => ({
    default: function LetterPullHost() {
      return <m.LetterPullUpText text="Letter Pull Up" className="text-2xl sm:text-3xl text-primary" />
    },
  }))
)
const EldoraGradualSpacing = lazy(() =>
  import('@registry/eldoraui/gradual-spacing-text/gradual-spacing-text').then((m) => ({
    default: function GradualHost() {
      return <m.GradualSpacingText text="Gradual Spacing" className="text-2xl sm:text-3xl text-primary" />
    },
  }))
)
const EldoraSafariHost = lazy(() =>
  import('@registry/eldoraui/safari-browser/safari-browser').then((m) => ({
    default: function SafariDemo() {
      return <m.Safari url="https://21st.dev" className="h-52 w-full max-w-md" />
    },
  }))
)
const EldoraAnimatedBadge = lazy(() =>
  import('@registry/eldoraui/animated-badge/animated-badge').then((m) => ({
    default: function EldoraBadgeHost() {
      return <m.default text="Introducing Eldora UI" color="#22d3ee" />
    },
  }))
)
const EldoraBlurInText = lazy(() =>
  import('@registry/eldoraui/blur-in-text/blur-in-text').then((m) => ({
    default: function EldoraBlurHost() {
      return <m.BlurInText text="Blur In Text" className="text-2xl sm:text-3xl text-primary" />
    },
  }))
)
const EldoraWavyText = lazy(() =>
  import('@registry/eldoraui/wavy-text/wavy-text').then((m) => ({
    default: function EldoraWavyHost() {
      return <m.WavyText text="WavyText" className="text-primary [&>h1]:text-3xl" />
    },
  }))
)
const EldoraMarquee = lazy(() =>
  import('@registry/eldoraui/marquee/marquee').then((m) => ({
    default: function EldoraMarqueeHost() {
      return (
        <div className="w-full overflow-hidden">
          <m.Marquee pauseOnHover className="[--duration:18s]">
            {['React', 'Tailwind v4', 'Motion', 'Eldora UI', 'MIT'].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-primary"
              >
                {item}
              </span>
            ))}
          </m.Marquee>
        </div>
      )
    },
  }))
)

// Coss UI (3 MIT Base UI primitives)
const CossBadgeHost = lazy(() =>
  import('@registry/coss-ui/badge/badge').then((m) => ({
    default: function CossBadgeDemo() {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <m.Badge>Default</m.Badge>
          <m.Badge variant="secondary">MIT License</m.Badge>
          <m.Badge variant="outline">Base UI</m.Badge>
          <m.Badge variant="info">Verified</m.Badge>
        </div>
      )
    },
  }))
)
const CossCardHost = lazy(() =>
  import('@registry/coss-ui/card/card').then((m) => ({
    default: function CossCardDemo() {
      return (
        <m.Card className="w-72">
          <m.CardHeader>
            <m.CardTitle>Coss Card</m.CardTitle>
            <m.CardDescription>Cal.com MIT Base UI card primitive</m.CardDescription>
          </m.CardHeader>
          <m.CardPanel className="text-xs text-secondary">
            Zero-approximation imported card layout.
          </m.CardPanel>
        </m.Card>
      )
    },
  }))
)
const CossAccordionHost = lazy(() =>
  import('@registry/coss-ui/accordion/accordion').then((m) => ({
    default: function CossAccordionDemo() {
      return (
        <m.Accordion defaultValue={['coss-1']} className="w-72">
          <m.AccordionItem value="coss-1">
            <m.AccordionTrigger>Original Source</m.AccordionTrigger>
            <m.AccordionPanel>
              Imported directly from coss.com/ui public MIT registry.
            </m.AccordionPanel>
          </m.AccordionItem>
          <m.AccordionItem value="coss-2">
            <m.AccordionTrigger>Base UI Primitives</m.AccordionTrigger>
            <m.AccordionPanel>
              Full keyboard accessibility and ARIA support preserved.
            </m.AccordionPanel>
          </m.AccordionItem>
        </m.Accordion>
      )
    },
  }))
)

// SmoothUI AI Primitives (3 MIT)
const SmoothAIContextMeterHost = lazy(() =>
  import('@registry/smoothui/ai-context-meter/index').then((m) => ({
    default: function SmoothMeterDemo() {
      return (
        <m.default
          used={42000}
          limit={128000}
          breakdown={[
            { label: 'System', tokens: 12000 },
            { label: 'Context', tokens: 30000 },
          ]}
        />
      )
    },
  }))
)
const SmoothAICitationHost = lazy(() =>
  import('@registry/smoothui/ai-citation/index').then((m) => ({
    default: function SmoothCitationDemo() {
      return (
        <div className="text-xs text-primary">
          Verified component source{' '}
          <m.default
            label={1}
            title="SmoothUI MIT Registry"
            url="https://smoothui.dev"
            description="Original interactive citation popover from SmoothUI."
          />
        </div>
      )
    },
  }))
)
const SmoothAIApprovalHost = lazy(() =>
  import('@registry/smoothui/ai-approval/index').then((m) => ({
    default: function SmoothApprovalDemo() {
      return (
        <div className="w-full max-w-xs">
          <m.default
            question="Sync registry catalog?"
            options={[
              { id: 'sync', label: 'Approve & sync' },
              { id: 'abort', label: 'Abort run', destructive: true },
            ]}
          />
        </div>
      )
    },
  }))
)

// Eldora UI New Proof & Interactive Additions (MIT)
const EldoraClerkOtp = lazy(() => import('@registry/eldoraui/clerk-otp/clerk-otp'))
const EldoraHackerBg = lazy(() =>
  import('@registry/eldoraui/hacker-background/hacker-background').then((m) => ({
    default: function HackerBgHost() {
      return (
        <div className="relative h-[220px] w-full overflow-hidden rounded-xl bg-black">
          <m.HackerBackground color="#22c55e" fontSize={13} speed={1} />
          <div className="pointer-events-none relative z-10 flex h-full items-center justify-center">
            <span className="rounded-full border border-emerald-500/40 bg-black/75 px-3 py-1 font-mono text-xs text-emerald-400">
              Eldora Hacker Background
            </span>
          </div>
        </div>
      )
    },
  }))
)

export function renderOriginalComponentById(id: string): React.ReactNode | null {
  switch (id) {
    // OriginKit
    case 'originkit--satin-crescent-bloom':
      return (
        <div className="h-[340px] w-full overflow-hidden rounded-xl bg-black">
          <OKSatinCrescent style={fullFillStyle} />
        </div>
      )
    case 'originkit--hexagon-hyperspace':
      return (
        <div className="h-[340px] w-full overflow-hidden rounded-xl bg-black">
          <OKHexagonHyperspace style={fullFillStyle} />
        </div>
      )
    case 'originkit--holo-flip-badge':
      return (
        <div className="h-[360px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <OKHoloFlipBadge style={fullFillStyle} />
        </div>
      )
    case 'originkit--status-dot-picker':
      return (
        <div className="h-[260px] w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
          <OKStatusDotPicker style={fullFillStyle} />
        </div>
      )
    case 'originkit--qr-code-assemble':
      return (
        <div className="h-[320px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <OKQRCodeAssemble style={fullFillStyle} />
        </div>
      )
    case 'originkit--crystal-glow':
      return (
        <div className="flex h-[220px] w-full items-center justify-center rounded-xl bg-zinc-950">
          <OKCrystalGlow text="CRYSTAL GLOW" shadowColor="#4f46e5" fontSize={30} />
        </div>
      )
    case 'originkit--bloom-wave-text':
      return (
        <div className="h-[240px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <OKBloomWaveText text="Hover Me" style={fullFillStyle} />
        </div>
      )

    // Kokonut UI
    case 'kokonutui--particle-button':
      return <KokonutParticleButton>Click for Particles</KokonutParticleButton>
    case 'kokonutui--attract-button':
      return <KokonutAttractButton />
    case 'kokonutui--hold-button':
      return <KokonutHoldButton />
    case 'kokonutui--card-flip':
      return <KokonutCardFlip />
    case 'kokonutui--smooth-tab':
      return (
        <div className="w-full max-w-md">
          <KokonutSmoothTab />
        </div>
      )
    case 'kokonutui--dynamic-text':
      return <KokonutDynamicText />
    case 'kokonutui--ai-prompt':
      return (
        <div className="w-full max-w-md">
          <KokonutAIPrompt />
        </div>
      )
    case 'kokonutui--ai-reasoning':
      return (
        <div className="w-full max-w-md">
          <KokonutAIReasoning />
        </div>
      )
    case 'kokonutui--action-search-bar':
      return (
        <div className="w-full max-w-md">
          <KokonutActionSearchBar />
        </div>
      )
    case 'kokonutui--apple-activity-card':
      return <KokonutAppleActivityCard />
    case 'kokonutui--background-paths':
      return (
        <div className="h-[240px] w-full overflow-hidden rounded-xl">
          <KokonutBackgroundPaths />
        </div>
      )
    case 'kokonutui--bento-grid':
      return (
        <div className="w-full overflow-x-auto">
          <KokonutBentoGrid />
        </div>
      )
    case 'kokonutui--morphic-navbar':
      return (
        <div className="w-full overflow-x-auto">
          <KokonutMorphicNavbar />
        </div>
      )
    case 'kokonutui--split-flap-text':
      return <KokonutSplitFlapText text="UNIVERSAL UI" />
    case 'kokonutui--type-writer':
      return <KokonutTypeWriter />
    case 'kokonutui--slide-to-confirm':
      return <KokonutSlideToConfirm />
    case 'kokonutui--v0-button':
      return <KokonutV0Button />
    case 'kokonutui--gradient-button':
      return <KokonutGradientButton />
    case 'kokonutui--metric-card':
      return <KokonutMetricCard />
    case 'kokonutui--uptime-card':
      return <KokonutUptimeCard />
    case 'kokonutui--spending-ring':
      return <KokonutSpendingRing />
    case 'kokonutui--ai-voice':
      return <KokonutAIVoice />

    // SmoothUI
    case 'smoothui--cta-1':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothCta1 />
        </div>
      )
    case 'smoothui--cta-2':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothCta2 />
        </div>
      )
    case 'smoothui--cta-3':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothCta3 />
        </div>
      )
    case 'smoothui--faq-1':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothFaq1 />
        </div>
      )
    case 'smoothui--features-1':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothFeatures1 />
        </div>
      )
    case 'smoothui--footer-1':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothFooter1 />
        </div>
      )
    case 'smoothui--header-1':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothHeader1 />
        </div>
      )
    case 'smoothui--header-2':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothHeader2 />
        </div>
      )
    case 'smoothui--logo-cloud-1':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothLogoCloud1 />
        </div>
      )
    case 'smoothui--aurora-curtain':
      return (
        <SmoothAuroraCurtain className="flex h-[240px] w-full items-center justify-center rounded-xl bg-zinc-950">
          <span className="relative z-10 font-display text-lg font-bold text-white">
            Aurora Curtain
          </span>
        </SmoothAuroraCurtain>
      )
    case 'smoothui--expandable-cards':
      return (
        <SmoothExpandableCards
          cards={[
            {
              id: 1,
              title: 'Motion Primitives',
              image:
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%234f46e5"/><stop offset="100%" stop-color="%2306b6d4"/></linearGradient></defs><rect width="400" height="300" fill="url(%23g1)"/></svg>',
              content: 'Spring-based expandable showcase cards from SmoothUI (MIT).',
              author: {
                name: 'Eduardo Calvo',
                role: 'Creator of SmoothUI',
                image:
                  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="32" fill="%233b82f6"/></svg>',
              },
            },
            {
              id: 2,
              title: 'Fluid Physics',
              image:
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23ec4899"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient></defs><rect width="400" height="300" fill="url(%23g2)"/></svg>',
              content: 'Original interactive animations preserved verbatim.',
            },
          ]}
        />
      )
    case 'smoothui--scrollable-card-stack':
      return (
        <SmoothScrollableCardStack
          cardHeight={220}
          items={[
            {
              id: 's1',
              name: 'SmoothUI Stack',
              handle: '@smoothui',
              href: 'https://smoothui.dev',
              avatar:
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" rx="24" fill="%233b82f6"/></svg>',
              image:
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="%23111827"/></svg>',
              imageAlt: 'SmoothUI Card 1',
            },
            {
              id: 's2',
              name: 'Original Code',
              handle: '@educlopez',
              href: 'https://smoothui.dev',
              avatar:
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" rx="24" fill="%2310b981"/></svg>',
              image:
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="%231f2937"/></svg>',
              imageAlt: 'SmoothUI Card 2',
            },
          ]}
        />
      )
    case 'smoothui--power-off-slide':
      return <SmoothPowerOffSlide />
    case 'smoothui--animated-tags':
      return <SmoothAnimatedTags />
    case 'smoothui--magnetic-button':
      return <SmoothMagneticButton>Magnetic Button</SmoothMagneticButton>
    case 'smoothui--scramble-hover':
      return (
        <SmoothScrambleHover className="font-mono text-lg font-bold text-primary cursor-pointer">
          Hover to Scramble
        </SmoothScrambleHover>
      )
    case 'smoothui--wave-text':
      return (
        <SmoothWaveText className="font-display text-xl font-bold text-primary">
          Smooth Wave Motion
        </SmoothWaveText>
      )
    case 'smoothui--price-flow':
      return (
        <div className="flex items-baseline gap-1 text-3xl font-bold text-primary">
          <span>$</span>
          <SmoothPriceFlow value={49} />
          <span className="text-xs font-normal text-muted">/mo</span>
        </div>
      )
    case 'smoothui--contribution-graph':
      return (
        <div className="w-full overflow-x-auto">
          <SmoothContributionGraph />
        </div>
      )
    case 'smoothui--reviews-carousel':
      return (
        <div className="w-full max-w-md">
          <SmoothReviewsCarousel
            height="210px"
            reviews={[
              {
                id: 1,
                author: 'Eduardo Calvo',
                title: 'SmoothUI Author',
                body: 'Original MIT component imported directly from the SmoothUI registry.',
              },
              {
                id: 2,
                author: 'Design Engineer',
                title: 'Verified Build',
                body: 'Preserves full spring transitions, keyboard controls, and CSS tokens.',
              },
            ]}
          />
        </div>
      )

    // Cult UI
    case 'cult-ui--dynamic-island':
      return <CultDynamicIslandPreview />
    case 'cult-ui--morph-surface':
      return <CultMorphSurface />
    case 'cult-ui--texture-card':
      return <CultTextureCard />
    case 'cult-ui--texture-button':
      return <CultTextureButton />
    case 'cult-ui--direction-aware-tabs':
      return <CultDirectionAwareTabs />
    case 'cult-ui--dock':
      return <CultDock />

    // Animata
    case 'animata--ai-button':
      return <AnimataAiButton />
    case 'animata--shining-button':
      return <AnimataShiningButton />
    case 'animata--slide-arrow-button':
      return <AnimataSlideArrowButton />
    case 'animata--work-button':
      return <AnimataWorkButton />

    // Metal FX, BorderBeam, ThinkingOrb
    case 'metal-fx--metalfx':
      return <JakubMetalFx />
    case 'border-beam--borderbeam':
      return <JakubBorderBeam />
    case 'thinking-orbs--thinkingorb':
      return <JakubThinkingOrb />

    // Eldora UI
    case 'eldoraui--animated-badge':
      return <EldoraAnimatedBadge />
    case 'eldoraui--blur-in-text':
      return <EldoraBlurInText />
    case 'eldoraui--wavy-text':
      return <EldoraWavyText />
    case 'eldoraui--marquee':
      return <EldoraMarquee />
    case 'eldoraui--svg-ripple-effect':
      return (
        <div className="h-[260px] w-full overflow-hidden rounded-xl">
          <EldoraSvgRipple />
        </div>
      )
    case 'eldoraui--letter-pull-up-text':
      return <EldoraLetterPullUp />
    case 'eldoraui--gradual-spacing-text':
      return <EldoraGradualSpacing />
    case 'eldoraui--safari-browser':
      return <EldoraSafariHost />

    // Additional Kokonut UI
    case 'kokonutui--detent-dial':
      return <KokonutDetentDial />
    case 'kokonutui--liquid-slider':
      return (
        <div className="w-full max-w-xs">
          <KokonutLiquidSlider />
        </div>
      )
    case 'kokonutui--shape-hero':
      return (
        <div className="h-[320px] w-full overflow-hidden rounded-xl">
          <KokonutShapeHero />
        </div>
      )
    case 'kokonutui--dot-field':
      return (
        <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <KokonutDotField />
        </div>
      )
    case 'kokonutui--flow-field':
      return (
        <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <KokonutFlowField />
        </div>
      )
    case 'kokonutui--topo-background':
      return (
        <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <KokonutTopoBackground />
        </div>
      )
    case 'kokonutui--cradle-text':
      return <KokonutCradleText text="KINETIX" />
    case 'kokonutui--currency-transfer':
      return <KokonutCurrencyTransfer />

    // Additional Cult UI
    case 'cult-ui--canvas-fractal-grid':
      return (
        <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-zinc-950">
          <CultCanvasFractalGrid />
        </div>
      )
    case 'cult-ui--cosmic-button':
      return <CultCosmicButtonHost />
    case 'cult-ui--lightboard':
      return <CultLightBoardHost />
    case 'cult-ui--rolling-number':
      return <CultRollingNumberHost />
    case 'cult-ui--three-d-carousel':
      return (
        <div className="h-[300px] w-full overflow-hidden">
          <CultThreeDCarousel />
        </div>
      )
    case 'cult-ui--gradient-heading':
      return <CultGradientHeadingHost />
    case 'eldoraui--clerk-otp':
      return <EldoraClerkOtp />
    case 'eldoraui--hacker-background':
      return <EldoraHackerBg />

    // Coss UI
    case 'coss-ui--badge':
      return <CossBadgeHost />
    case 'coss-ui--card':
      return <CossCardHost />
    case 'coss-ui--accordion':
      return <CossAccordionHost />

    // SmoothUI AI
    case 'smoothui--ai-context-meter':
      return <SmoothAIContextMeterHost />
    case 'smoothui--ai-citation':
      return <SmoothAICitationHost />
    case 'smoothui--ai-approval':
      return <SmoothAIApprovalHost />

    // ThreeUI
    case 'threeui--spark-badge':
      return <ThreeUISparkBadge />
    case 'threeui--shader-buttons':
      return <ThreeUIShaderButtons />
    case 'threeui--get-started-button':
      return <ThreeUIGetStartedButton />
    case 'threeui--liquid-metal-button':
      return <ThreeUILiquidMetalButton />
    case 'threeui--typography-vortex':
      return <ThreeUITypographyVortex />
    case 'threeui--ashen-press':
      return <ThreeUIAshenPress />
    case 'threeui--woven-cloth':
      return <ThreeUIWovenCloth />
    case 'threeui--warp-field':
      return <ThreeUIWarpField />
    case 'threeui--sylva-living-world':
      return <ThreeUISylvaLivingWorld />
    case 'threeui--bookshelf':
      return <ThreeUIBookshelf />
    case 'threeui--structure-flow':
      return <ThreeUIStructureFlow />

    default: {
      if (id.startsWith('threeui--')) {
        const slug = id.slice('threeui--'.length)
        if (THREEUI_40_SLUG_SET.has(slug)) {
          return <ThreeUI40Showcase slug={slug} />
        }
      }
      return null
    }
  }
}
