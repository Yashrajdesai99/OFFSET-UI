import { INGESTED_CATALOG, type IngestedCatalogItem } from './ingestedCatalog'
import { CURATED_RESOURCES } from './directoryData'
import { ICON_ASSETS } from './iconsAndPrompts'
import type { VerificationStatus } from '../../scripts/ingest/types'
import sparkBadgeTsxRaw from '../shaders/spark-badge/SparkBadge.tsx?raw'
import sparkBadgeHtmlRaw from '../shaders/spark-badge/spark-badge.html?raw'
import threeuiCssRaw from '../shaders/threeui.css?raw'
import shaderButtonsTsxRaw from '../shaders/shader-buttons/ShaderButtons.tsx?raw'
import rakingLightPillTsxRaw from '../shaders/shader-buttons/RakingLightPillButton.tsx?raw'
import selectedButtonStudiesTsxRaw from '../shaders/shader-buttons/SelectedButtonStudies.tsx?raw'
import imaginieStarfieldHtmlRaw from '../shaders/neuform-isolated/sources/imaginie-starfield.html?raw'
import getStartedButtonTsxRaw from '../shaders/get-started-button/GetStartedButton.tsx?raw'
import getStartedButtonHtmlRaw from '../shaders/get-started-button/sources/get-started-button.html?raw'
import liquidMetalButtonTsxRaw from '../shaders/liquid-metal-button/LiquidMetalButton.tsx?raw'
import liquidMetalButtonHtmlRaw from '../shaders/liquid-metal-button/liquid-metal-button.html?raw'
import typographyVortexTsxRaw from '../shaders/typography-vortex/TypographyVortexCanvas.tsx?raw'
import typographyVortexRendererTsRaw from '../shaders/typography-vortex/typographyVortexRenderer.ts?raw'
import ashenPressTsxRaw from '../shaders/ashen-press/AshenPress.tsx?raw'
import wovenClothTsxRaw from '../shaders/woven-cloth/WovenCloth.tsx?raw'
import neuformCraftEffectsTsxRaw from '../shaders/neuform-isolated/NeuformCraftEffects.tsx?raw'
import luminaWeaversClothHtmlRaw from '../shaders/neuform-isolated/sources/lumina-weavers-cloth.html?raw'
import warpFieldTsxRaw from '../shaders/warp-field/WarpFieldBackground.tsx?raw'
import warpFieldRendererTsRaw from '../shaders/warp-field/warpFieldRenderer.ts?raw'
import sylvaLivingWorldTsxRaw from '../shaders/sylva-living-world/SylvaLivingWorldScene.tsx?raw'
import bookshelfTsxRaw from '../shaders/bookshelf/BookshelfScene.tsx?raw'
import structureFlowCollectionTsxRaw from '../shaders/structure-flow/StructureFlowCollection.tsx?raw'
import structureFlowBackgroundTsxRaw from '../shaders/structure-flow/StructureFlowBackground.tsx?raw'
import structureFlowRendererTsRaw from '../shaders/structure-flow/structureFlowRenderer.ts?raw'
import { THREEUI_40_RESOURCES } from './threeUi40Catalog'

export const UNIFIED_CATEGORIES = [
  'All',
  'UI Components',
  'Buttons',
  'Cards',
  'Navigation',
  'Hero Sections',
  'Background Effects',
  'Text Animations',
  'Motion & Transitions',
  '3D Components',
  'Icons & Logos',
  'Website Sections',
  'Landing Pages',
  'SaaS Designs',
  'Dashboard Designs',
  'Mobile App Designs',
  'Design Inspiration',
  'Complete Templates',
] as const

export type UnifiedCategory = (typeof UNIFIED_CATEGORIES)[number]
export type UnifiedCategoryItem = Exclude<UnifiedCategory, 'All'>

export interface UserCollection {
  id: string
  name: string
  description: string
  itemIds: string[]
  createdAt: string
}

export interface UnifiedResource extends IngestedCatalogItem {
  unifiedCategory: UnifiedCategoryItem
  tags: string[]
  accent: string
  isOriginalCode: boolean
  svgMarkup?: string
  ingestedRef?: IngestedCatalogItem
}

const INGESTED_CATEGORY_OVERRIDES: Record<string, UnifiedCategoryItem> = {
  'smoothui--header-1': 'Hero Sections',
  'smoothui--header-2': 'Hero Sections',
  'smoothui--cta-1': 'Website Sections',
  'smoothui--cta-2': 'Website Sections',
  'smoothui--cta-3': 'Website Sections',
  'smoothui--faq-1': 'Website Sections',
  'smoothui--features-1': 'Website Sections',
  'smoothui--footer-1': 'Website Sections',
  'smoothui--logo-cloud-1': 'Website Sections',
  'smoothui--price-flow': 'Website Sections',
  'smoothui--reviews-carousel': 'Website Sections',
  'smoothui--aurora-curtain': 'Background Effects',
  'smoothui--expandable-cards': 'Cards',
  'smoothui--scrollable-card-stack': 'Cards',
  'smoothui--power-off-slide': 'Motion & Transitions',
  'smoothui--animated-tags': 'UI Components',
  'smoothui--magnetic-button': 'Buttons',
  'smoothui--scramble-hover': 'Text Animations',
  'smoothui--wave-text': 'Text Animations',
  'smoothui--contribution-graph': 'Dashboard Designs',
  'cult-ui--dynamic-island': 'Motion & Transitions',
  'cult-ui--morph-surface': 'Motion & Transitions',
  'cult-ui--dock': 'Navigation',
  'cult-ui--direction-aware-tabs': 'Navigation',
  'cult-ui--texture-card': 'Cards',
  'cult-ui--texture-button': 'Buttons',
  'kokonutui--particle-button': 'Buttons',
  'kokonutui--attract-button': 'Buttons',
  'kokonutui--hold-button': 'Buttons',
  'kokonutui--slide-to-confirm': 'Buttons',
  'kokonutui--v0-button': 'Buttons',
  'kokonutui--gradient-button': 'Buttons',
  'kokonutui--card-flip': 'Cards',
  'kokonutui--bento-grid': 'Cards',
  'kokonutui--smooth-tab': 'Navigation',
  'kokonutui--action-search-bar': 'Navigation',
  'kokonutui--morphic-navbar': 'Navigation',
  'kokonutui--dynamic-text': 'Text Animations',
  'kokonutui--split-flap-text': 'Text Animations',
  'kokonutui--type-writer': 'Text Animations',
  'kokonutui--background-paths': 'Background Effects',
  'kokonutui--apple-activity-card': 'Dashboard Designs',
  'kokonutui--metric-card': 'Dashboard Designs',
  'kokonutui--uptime-card': 'Dashboard Designs',
  'kokonutui--spending-ring': 'Dashboard Designs',
  'kokonutui--ai-prompt': 'UI Components',
  'kokonutui--ai-reasoning': 'UI Components',
  'kokonutui--ai-voice': 'UI Components',
  'eldoraui--clerk-otp': 'Motion & Transitions',
  'eldoraui--hacker-background': 'Background Effects',
  'eldoraui--svg-ripple-effect': 'Motion & Transitions',
  'metal-fx--metalfx': 'Buttons',
  'border-beam--borderbeam': 'Background Effects',
  'thinking-orbs--thinkingorb': 'UI Components',
  'eldoraui--animated-badge': 'Buttons',
  'eldoraui--blur-in-text': 'Text Animations',
  'eldoraui--wavy-text': 'Text Animations',
  'eldoraui--marquee': 'Motion & Transitions',
  'coss-ui--badge': 'UI Components',
  'coss-ui--card': 'Cards',
  'coss-ui--accordion': 'UI Components',
  'smoothui--ai-context-meter': 'UI Components',
  'smoothui--ai-citation': 'UI Components',
  'smoothui--ai-approval': 'UI Components',
  'kokonutui--detent-dial': 'UI Components',
  'kokonutui--liquid-slider': 'UI Components',
  'kokonutui--shape-hero': 'Hero Sections',
  'kokonutui--dot-field': 'Background Effects',
  'kokonutui--flow-field': 'Background Effects',
  'kokonutui--topo-background': 'Background Effects',
  'kokonutui--cradle-text': 'Text Animations',
  'kokonutui--currency-transfer': 'Cards',
  'cult-ui--canvas-fractal-grid': 'Background Effects',
  'cult-ui--cosmic-button': 'Buttons',
  'cult-ui--lightboard': 'Text Animations',
  'cult-ui--rolling-number': 'Text Animations',
  'cult-ui--three-d-carousel': '3D Components',
  'cult-ui--gradient-heading': 'Text Animations',
  'eldoraui--letter-pull-up-text': 'Text Animations',
  'eldoraui--gradual-spacing-text': 'Text Animations',
  'eldoraui--safari-browser': 'UI Components',
}

const SOURCE_ACCENTS: Record<string, string> = {
  originkit: '#6366f1',
  kokonutui: '#f59e0b',
  smoothui: '#3b82f6',
  'cult-ui': '#ec4899',
  animata: '#f43f5e',
  'metal-fx': '#94a3b8',
  'border-beam': '#3b82f6',
  'thinking-orbs': '#8b5cf6',
  eldoraui: '#a855f7',
  'coss-ui': '#64748b',
  'react-bits': '#06b6d4',
  'react-bits-pro': '#38bdf8',
  'breeze-ui': '#06b6d4',
  mobbin: '#2563eb',
  'aceternity-ui': '#8b5cf6',
  'animate-ui': '#a855f7',
  'hover-dev': '#6366f1',
  'skiper-ui': '#10b981',
  bestsaaswebdesigns: '#4f46e5',
  '21st-dev': '#6366f1',
  '60fps-design': '#f43f5e',
  refero: '#8b5cf6',
  godly: '#f59e0b',
  'land-book': '#10b981',
  supahero: '#f97316',
  'cta-gallery': '#ec4899',
  'footer-design': '#64748b',
  'oversight-supply': '#14b8a6',
  reactdrops: '#38bdf8',
  canvasui: '#ec4899',
  'component-gallery': '#0f172a',
}

function mapResourceCategory(
  resCategory: string,
  name: string,
  desc: string
): UnifiedCategoryItem {
  const s = `${name} ${desc}`.toLowerCase()
  if (s.includes('dashboard') || s.includes('bundui') || s.includes('refero')) return 'Dashboard Designs'
  if (s.includes('mobile') || s.includes('mobbin')) return 'Mobile App Designs'
  if (s.includes('template') || s.includes('easyui') || s.includes('starter')) return 'Complete Templates'
  if (s.includes('hero') || s.includes('supahero')) return 'Hero Sections'
  if (s.includes('cta') || s.includes('footer')) return 'Website Sections'
  if (s.includes('landing') || s.includes('land-book') || s.includes('godly')) return 'Landing Pages'
  if (resCategory === 'Icons & Logos') return 'Icons & Logos'
  if (resCategory === 'Motion & 60fps') return 'Motion & Transitions'
  if (resCategory === 'SaaS & Landing') return 'SaaS Designs'
  if (resCategory === 'UI Libraries') return 'UI Components'
  return 'Design Inspiration'
}

const ALREADY_IN_INGESTED_DOMAINS = new Set([
  'originkit.dev',
  'kokonutui.com',
  'smoothui.dev',
  'cult-ui.com',
  'animata.design',
  'metal.jakubantalik.com',
  'breezeui.com',
  'mobbin.com',
  'ui.aceternity.com',
  'animate-ui.com',
  'hover.dev',
  'skiper-ui.com',
  'bestsaaswebdesigns.com',
])

export const UNIFIED_RESOURCES: UnifiedResource[] = (() => {
  const ingestedItems: UnifiedResource[] = INGESTED_CATALOG.map((item) => {
    const unifiedCat =
      INGESTED_CATEGORY_OVERRIDES[item.id] ??
      (UNIFIED_CATEGORIES.includes(item.category as UnifiedCategory)
        ? (item.category as UnifiedCategoryItem)
        : 'UI Components')

    return {
      ...item,
      unifiedCategory: unifiedCat,
      tags: [
        item.sourceSlug,
        item.ingestionType,
        item.license,
        ...item.animationLibrary.split(',').map((t) => t.trim().toLowerCase()),
      ].filter(Boolean),
      accent: SOURCE_ACCENTS[item.sourceSlug] ?? '#3b82f6',
      isOriginalCode: item.originalFiles.length > 0,
      ingestedRef: item,
    }
  })

  const directoryItems: UnifiedResource[] = CURATED_RESOURCES.filter(
    (r) => !ALREADY_IN_INGESTED_DOMAINS.has(r.domain.replace(/^www\./, '').toLowerCase())
  ).map((r) => {
    const cat = mapResourceCategory(r.category, r.name, r.description)
    const status: VerificationStatus = 'Reference Only'
    return {
      id: r.id,
      slug: r.id.replace(/^res-/, ''),
      name: r.name,
      category: cat,
      unifiedCategory: cat,
      sourceWebsite: r.url,
      sourceSlug: r.domain.split('.')[0],
      author: r.name,
      sourceUrl: r.url,
      ingestionType: 'reference-only',
      installReference: r.url,
      framework: r.category === 'UI Libraries' ? 'React' : 'Framework-Agnostic',
      dependencies: [],
      registryDependencies: [],
      animationLibrary: r.category === 'Motion & 60fps' ? 'Motion / WebGL' : 'Reference Gallery',
      interactionDetails:
        'External design resource or directory. Open original source link to inspect or check licensing.',
      license: 'See Original Source Terms',
      licenseStatus: 'reference-only',
      previewAvailable: false,
      verificationStatus: status,
      description: r.description,
      originalFiles: [],
      filesContent: [],
      ingestedAt: '2026-12-10T00:00:00.000Z',
      tags: r.highlights.map((h) => h.toLowerCase()),
      accent: r.accent,
      isOriginalCode: false,
    }
  })

  const svgItems: UnifiedResource[] = ICON_ASSETS.slice(0, 6).map((icon) => ({
    id: icon.id,
    slug: icon.id,
    name: `${icon.name} SVG`,
    category: 'Icons & Logos',
    unifiedCategory: 'Icons & Logos',
    sourceWebsite: 'https://svgl.app',
    sourceSlug: 'local-svg',
    author: 'Local Registry SVG',
    sourceUrl: 'https://svgl.app',
    ingestionType: 'manual-import',
    installReference: 'Copy SVG markup directly',
    framework: 'Framework-Agnostic',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Static Vector SVG',
    interactionDetails: 'Inline crisp SVG vector asset ready to copy.',
    license: 'MIT',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description: `Vector SVG asset (${icon.category}) ready for dark and light interfaces.`,
    originalFiles: [],
    filesContent: [
      {
        relativePath: `${icon.id}.svg`,
        targetPath: `public/icons/${icon.id}.svg`,
        sha256: 'inline-svg',
        content: icon.svg,
      },
    ],
    ingestedAt: '2026-12-10T00:00:00.000Z',
    tags: icon.tags,
    accent: '#f59e0b',
    isOriginalCode: true,
    svgMarkup: icon.svg,
  }))

  const threeUiSparkBadge: UnifiedResource = {
    id: 'threeui--spark-badge',
    slug: 'spark-badge',
    name: 'Spark Badge',
    category: 'Background Effects',
    unifiedCategory: 'Background Effects',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/spark-badge.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/spark-badge.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Canvas 2D Curl-Noise + Rain',
    interactionDetails:
      'Sandboxed Canvas 2D simulation driven by curl-noise embers, luminous rain streaks, puddle waterline reflections, and live postMessage controls (speed, particleAmount, rainAmount, turbulence, spread, variant).',
    license: 'MIT (ThreeUI Source SHA-256 a8eefdee0d87)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'The original Codex credential assembled from luminous rain and curl-noise embers (Badge variant, Canvas 2D runtime).',
    originalFiles: [
      {
        relativePath: 'src/shaders/spark-badge/SparkBadge.tsx',
        targetPath: 'src/shaders/spark-badge/SparkBadge.tsx',
        type: 'tsx',
        bytes: 3960,
        sha256: '2968baef448957765473ccd031f4337d376dbace5e8ec5434d0a57299ffecdda',
      },
      {
        relativePath: 'src/shaders/spark-badge/spark-badge.html',
        targetPath: 'public/spark-badge.html',
        type: 'html',
        bytes: 38119,
        sha256: 'a8eefdee0d87deefae9b8b8dac4d79c0ee41447578a78090cad9c956e33ccf90',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/spark-badge/SparkBadge.tsx',
        targetPath: 'src/shaders/spark-badge/SparkBadge.tsx',
        sha256: '2968baef448957765473ccd031f4337d376dbace5e8ec5434d0a57299ffecdda',
        content: sparkBadgeTsxRaw,
      },
      {
        relativePath: 'src/shaders/spark-badge/spark-badge.html',
        targetPath: 'public/spark-badge.html',
        sha256: 'a8eefdee0d87deefae9b8b8dac4d79c0ee41447578a78090cad9c956e33ccf90',
        content: sparkBadgeHtmlRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:10:00.000Z',
    tags: ['threeui', 'spark-badge', 'canvas-2d', 'curl-noise', 'rain', 'badge'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiShaderButtons: UnifiedResource = {
    id: 'threeui--shader-buttons',
    slug: 'shader-buttons',
    name: 'Shader Buttons (Star Portal)',
    category: 'Buttons',
    unifiedCategory: 'Buttons',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/star-portal.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/star-portal.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Raw WebGL + WebGL2 + Three.js + Canvas 2D + CSS',
    interactionDetails:
      'Two drifting Canvas 2D star fields with an authored holographic pill button (star-portal variant) plus bundled Ignition, Induction, Plasma, Tactile, Thinking, Raking Light Pill, and SelectedButtonStudies.',
    license: 'MIT (ThreeUI Source SHA-256 6f56c4f91814)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'Two drifting Canvas 2D star fields with an authored holographic pill button (Star Portal variant).',
    originalFiles: [
      {
        relativePath: 'src/shaders/shader-buttons/ShaderButtons.tsx',
        targetPath: 'src/shaders/shader-buttons/ShaderButtons.tsx',
        type: 'tsx',
        bytes: 3627,
        sha256: '2639e5e40c0a204bb369e3cda875eaf0dbd43e88518399df0d7750d81da0084e',
      },
      {
        relativePath: 'src/shaders/shader-buttons/RakingLightPillButton.tsx',
        targetPath: 'src/shaders/shader-buttons/RakingLightPillButton.tsx',
        type: 'tsx',
        bytes: 10022,
        sha256: '1069b29edc532f9bffcdfce7ca072387096fae3b99368ccab04deb6190b1ad94',
      },
      {
        relativePath: 'src/shaders/shader-buttons/SelectedButtonStudies.tsx',
        targetPath: 'src/shaders/shader-buttons/SelectedButtonStudies.tsx',
        type: 'tsx',
        bytes: 5103,
        sha256: 'eca43b8c727b42508cd1fb997f1d96a9571c1c01e5b46de437d2493d2edda573',
      },
      {
        relativePath: 'src/shaders/neuform-isolated/sources/imaginie-starfield.html',
        targetPath: 'src/shaders/neuform-isolated/sources/imaginie-starfield.html',
        type: 'html',
        bytes: 18018,
        sha256: '002199215e124a85177585fc5cb84333f471562176f94c8d8e4456c79d721295',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/shader-buttons/ShaderButtons.tsx',
        targetPath: 'src/shaders/shader-buttons/ShaderButtons.tsx',
        sha256: '2639e5e40c0a204bb369e3cda875eaf0dbd43e88518399df0d7750d81da0084e',
        content: shaderButtonsTsxRaw,
      },
      {
        relativePath: 'src/shaders/shader-buttons/RakingLightPillButton.tsx',
        targetPath: 'src/shaders/shader-buttons/RakingLightPillButton.tsx',
        sha256: '1069b29edc532f9bffcdfce7ca072387096fae3b99368ccab04deb6190b1ad94',
        content: rakingLightPillTsxRaw,
      },
      {
        relativePath: 'src/shaders/shader-buttons/SelectedButtonStudies.tsx',
        targetPath: 'src/shaders/shader-buttons/SelectedButtonStudies.tsx',
        sha256: 'eca43b8c727b42508cd1fb997f1d96a9571c1c01e5b46de437d2493d2edda573',
        content: selectedButtonStudiesTsxRaw,
      },
      {
        relativePath: 'src/shaders/neuform-isolated/sources/imaginie-starfield.html',
        targetPath: 'src/shaders/neuform-isolated/sources/imaginie-starfield.html',
        sha256: '002199215e124a85177585fc5cb84333f471562176f94c8d8e4456c79d721295',
        content: imaginieStarfieldHtmlRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:18:00.000Z',
    tags: ['threeui', 'shader-buttons', 'star-portal', 'canvas-2d', 'webgl', 'button'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiGetStartedButton: UnifiedResource = {
    id: 'threeui--get-started-button',
    slug: 'get-started-button',
    name: 'Get Started Button',
    category: 'Buttons',
    unifiedCategory: 'Buttons',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/get-started-button.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/get-started-button.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'WebGL 2 + DOM/CSS + Embedded Geist Mono',
    interactionDetails:
      'Tactile liquid-chrome Sign Up button with offscreen WebGL2 FBO pointer-drawn fading scratches, refractive spectral ring, floating particles, and crystal knob.',
    license: 'MIT (ThreeUI Source SHA-256 b1dcac0a1e4c)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'A tactile liquid-chrome Sign Up control with a refractive spectral ring, crystal center, floating particles, and pointer-drawn light scratches.',
    originalFiles: [
      {
        relativePath: 'src/shaders/get-started-button/GetStartedButton.tsx',
        targetPath: 'src/shaders/get-started-button/GetStartedButton.tsx',
        type: 'tsx',
        bytes: 2453,
        sha256: '4fc5759702cfd1a5a3e127e6c6125ba942af338b5e5bcdaabfe86cc42e0fa0e5',
      },
      {
        relativePath: 'src/shaders/get-started-button/sources/get-started-button.html',
        targetPath: 'src/shaders/get-started-button/sources/get-started-button.html',
        type: 'html',
        bytes: 30306,
        sha256: 'b1dcac0a1e4cabb2031271842b370ce42f6f8cf579ff4208be312fa98e4cf9ff',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/get-started-button/GetStartedButton.tsx',
        targetPath: 'src/shaders/get-started-button/GetStartedButton.tsx',
        sha256: '4fc5759702cfd1a5a3e127e6c6125ba942af338b5e5bcdaabfe86cc42e0fa0e5',
        content: getStartedButtonTsxRaw,
      },
      {
        relativePath: 'src/shaders/get-started-button/sources/get-started-button.html',
        targetPath: 'src/shaders/get-started-button/sources/get-started-button.html',
        sha256: 'b1dcac0a1e4cabb2031271842b370ce42f6f8cf579ff4208be312fa98e4cf9ff',
        content: getStartedButtonHtmlRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:25:00.000Z',
    tags: ['threeui', 'get-started-button', 'webgl2', 'liquid-chrome', 'button'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiLiquidMetalButton: UnifiedResource = {
    id: 'threeui--liquid-metal-button',
    slug: 'liquid-metal-button',
    name: 'Liquid Metal Button (Play Circle)',
    category: 'Buttons',
    unifiedCategory: 'Buttons',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/liquid-metal-button.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/liquid-metal-button.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Raw WebGL 2 + DOM/CSS',
    interactionDetails:
      'Compact Play Circle WebGL2 liquid-metal outline shader with chromatic aberration ripples on click, pointer trail rim lift, configurable diameter, strokeWidth, rendering finish, and aria-label.',
    license: 'MIT (ThreeUI Source SHA-256 76624e881a3a)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'A compact icon-only play control with configurable finish, diameter, outline, and accessible label (Play Circle variant).',
    originalFiles: [
      {
        relativePath: 'src/shaders/liquid-metal-button/LiquidMetalButton.tsx',
        targetPath: 'src/shaders/liquid-metal-button/LiquidMetalButton.tsx',
        type: 'tsx',
        bytes: 8973,
        sha256: '89b940bab445f17fafb444a7833b3c785d24c86a28156d8ad231e18de9503e11',
      },
      {
        relativePath: 'src/shaders/liquid-metal-button/liquid-metal-button.html',
        targetPath: 'src/shaders/liquid-metal-button/liquid-metal-button.html',
        type: 'html',
        bytes: 38589,
        sha256: '76624e881a3aecbd79b473d9c51f53c7157d47052abd0f9dc28fefd223b0a819',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/liquid-metal-button/LiquidMetalButton.tsx',
        targetPath: 'src/shaders/liquid-metal-button/LiquidMetalButton.tsx',
        sha256: '89b940bab445f17fafb444a7833b3c785d24c86a28156d8ad231e18de9503e11',
        content: liquidMetalButtonTsxRaw,
      },
      {
        relativePath: 'src/shaders/liquid-metal-button/liquid-metal-button.html',
        targetPath: 'src/shaders/liquid-metal-button/liquid-metal-button.html',
        sha256: '76624e881a3aecbd79b473d9c51f53c7157d47052abd0f9dc28fefd223b0a819',
        content: liquidMetalButtonHtmlRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:28:00.000Z',
    tags: ['threeui', 'liquid-metal-button', 'play-circle', 'webgl2', 'button'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiTypographyVortex: UnifiedResource = {
    id: 'threeui--typography-vortex',
    slug: 'typography-vortex',
    name: 'Typography Vortex Canvas',
    category: 'Text Animations',
    unifiedCategory: 'Text Animations',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/typography-vortex.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/typography-vortex.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Canvas 2D + Fragment Mono Font Asset',
    interactionDetails:
      'Rotating typography vortex with crisp prerendered bitmap rings, drifting stray glyphs, pointer hover dissolution field, particle dust, and click suction implosion across dark and light modes.',
    license: 'MIT (ThreeUI Source SHA-256 5a736cd3c1f6)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'Sable’s complete rotating typography vortex with crisp prerendered rings, drifting glyphs, pointer dissolution, particle dust, and click suction — with dark and light surfaces.',
    originalFiles: [
      {
        relativePath: 'src/shaders/typography-vortex/TypographyVortexCanvas.tsx',
        targetPath: 'src/shaders/typography-vortex/TypographyVortexCanvas.tsx',
        type: 'tsx',
        bytes: 1740,
        sha256: 'cf347075dcc6254aeeb3b7f373c02ae90566923b04f1fcd223093fb1b6a587b1',
      },
      {
        relativePath: 'src/shaders/typography-vortex/typographyVortexRenderer.ts',
        targetPath: 'src/shaders/typography-vortex/typographyVortexRenderer.ts',
        type: 'ts',
        bytes: 20303,
        sha256: 'b82c8321564f841334c109910bff3a7f629d9f2f7750c91d537b65912a17baff',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
      {
        relativePath: 'src/shaders/fonts/fragment-mono.woff2',
        targetPath: 'src/shaders/fonts/fragment-mono.woff2',
        type: 'font/woff2',
        bytes: 15176,
        sha256: '4f4dc27f4a770c0d02fde800daa836c8adc0d1e423b28da74baaf0d1cc3ab96c',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/typography-vortex/TypographyVortexCanvas.tsx',
        targetPath: 'src/shaders/typography-vortex/TypographyVortexCanvas.tsx',
        sha256: 'cf347075dcc6254aeeb3b7f373c02ae90566923b04f1fcd223093fb1b6a587b1',
        content: typographyVortexTsxRaw,
      },
      {
        relativePath: 'src/shaders/typography-vortex/typographyVortexRenderer.ts',
        targetPath: 'src/shaders/typography-vortex/typographyVortexRenderer.ts',
        sha256: 'b82c8321564f841334c109910bff3a7f629d9f2f7750c91d537b65912a17baff',
        content: typographyVortexRendererTsRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:30:00.000Z',
    tags: ['threeui', 'typography-vortex', 'canvas-2d', 'text-animation', 'vortex'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiAshenPress: UnifiedResource = {
    id: 'threeui--ashen-press',
    slug: 'ashen-press',
    name: 'Ashen Press',
    category: '3D Components',
    unifiedCategory: '3D Components',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/ashen-press.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/ashen-press.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Three.js r181 + custom GLSL + CanvasTexture',
    interactionDetails:
      'Tactile 3D art-book shelf with ten clothbound volumes, embedded illustrated plates, reflective oak furniture, torn-paper detail reveal, and direct hover, select, flip, and drag interactions.',
    license: 'MIT (ThreeUI Source SHA-256 5fe2554e578a)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'A tactile 3D art-book shelf with ten clothbound volumes, embedded illustrated plates, reflective oak furniture, a torn-paper detail reveal, and direct hover, select, flip, and drag interactions.',
    originalFiles: [
      {
        relativePath: 'src/shaders/ashen-press/AshenPress.tsx',
        targetPath: 'src/shaders/ashen-press/AshenPress.tsx',
        type: 'tsx',
        bytes: 2405,
        sha256: '36b365f7a69223f1c3347bfcb3f2d1aa1ab20d30f2c31e5efb248e62ab4ddc90',
      },
      {
        relativePath: 'src/shaders/ashen-press/sources/ashen-press.html',
        targetPath: 'src/shaders/ashen-press/sources/ashen-press.html',
        type: 'html',
        bytes: 1156000,
        sha256: '5fe2554e578acac5d55cb466a9564440e7767e38797981f8e829dfd2de0bc90f',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/ashen-press/AshenPress.tsx',
        targetPath: 'src/shaders/ashen-press/AshenPress.tsx',
        sha256: '36b365f7a69223f1c3347bfcb3f2d1aa1ab20d30f2c31e5efb248e62ab4ddc90',
        content: ashenPressTsxRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:34:00.000Z',
    tags: ['threeui', 'ashen-press', 'threejs', '3d-shelf', 'glsl', 'canvas-texture'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiWovenCloth: UnifiedResource = {
    id: 'threeui--woven-cloth',
    slug: 'woven-cloth',
    name: 'Woven Cloth',
    category: '3D Components',
    unifiedCategory: '3D Components',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/woven-cloth.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/woven-cloth.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Three.js r160 + Verlet Textile Physics',
    interactionDetails:
      'Pinned ivory Verlet cloth banner with crimson hem and embedded Woven Cloth wordmark, plus Iridescent Silk, Atelier Flag, and Washi Noren textile variants and live hue/saturation/brightness controls.',
    license: 'MIT (ThreeUI Source SHA-256 9bfd56ef7579)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'The packaged Neuform export, untouched: an ivory banner with a crimson hem and the Woven Cloth wordmark printed into the weave, pinned along its top edge.',
    originalFiles: [
      {
        relativePath: 'src/shaders/woven-cloth/WovenCloth.tsx',
        targetPath: 'src/shaders/woven-cloth/WovenCloth.tsx',
        type: 'tsx',
        bytes: 2993,
        sha256: '5a89ff035bdf33dbc642d2916b56dbe94e89cb0af184474c139ffbfe5a720550',
      },
      {
        relativePath: 'src/shaders/neuform-isolated/NeuformCraftEffects.tsx',
        targetPath: 'src/shaders/neuform-isolated/NeuformCraftEffects.tsx',
        type: 'tsx',
        bytes: 10720,
        sha256: '0a1680c3c119dba8c61d946322afa0b64d36dfd80956fb5e7c3fd017d7bfa450',
      },
      {
        relativePath: 'src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html',
        targetPath: 'src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html',
        type: 'html',
        bytes: 17470,
        sha256: '9bfd56ef7579a92cb6385b3e93866bc3ff54fa4489a0febb9809b720e2946fb6',
      },
      {
        relativePath: 'src/shaders/woven-cloth/woven-cloth-iridescent.html',
        targetPath: 'src/shaders/woven-cloth/woven-cloth-iridescent.html',
        type: 'html',
        bytes: 21728,
        sha256: 'e3b14adac39dfef04ed0bb0df99e86a1aa0aaf7cea4f8ecc4d5e0931b48bee7b',
      },
      {
        relativePath: 'src/shaders/woven-cloth/woven-cloth-atelier.html',
        targetPath: 'src/shaders/woven-cloth/woven-cloth-atelier.html',
        type: 'html',
        bytes: 18979,
        sha256: 'f9be15756ff385db9cd3b7082b139d10b84a4eba0b3c4f19749b305570a7191f',
      },
      {
        relativePath: 'src/shaders/woven-cloth/woven-cloth-washi.html',
        targetPath: 'src/shaders/woven-cloth/woven-cloth-washi.html',
        type: 'html',
        bytes: 18332,
        sha256: '00e5971f139e5427e56a062c12d7e8e3590938b9a400753693b360d1e4d1a5c1',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/woven-cloth/WovenCloth.tsx',
        targetPath: 'src/shaders/woven-cloth/WovenCloth.tsx',
        sha256: '5a89ff035bdf33dbc642d2916b56dbe94e89cb0af184474c139ffbfe5a720550',
        content: wovenClothTsxRaw,
      },
      {
        relativePath: 'src/shaders/neuform-isolated/NeuformCraftEffects.tsx',
        targetPath: 'src/shaders/neuform-isolated/NeuformCraftEffects.tsx',
        sha256: '0a1680c3c119dba8c61d946322afa0b64d36dfd80956fb5e7c3fd017d7bfa450',
        content: neuformCraftEffectsTsxRaw,
      },
      {
        relativePath: 'src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html',
        targetPath: 'src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html',
        sha256: '9bfd56ef7579a92cb6385b3e93866bc3ff54fa4489a0febb9809b720e2946fb6',
        content: luminaWeaversClothHtmlRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:36:00.000Z',
    tags: ['threeui', 'woven-cloth', 'threejs', 'cloth', 'verlet', 'textile'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiWarpField: UnifiedResource = {
    id: 'threeui--warp-field',
    slug: 'warp-field',
    name: 'Warp Field Background',
    category: 'Background Effects',
    unifiedCategory: 'Background Effects',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/warp-field.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/warp-field.json',
    framework: 'React',
    dependencies: ['three'],
    registryDependencies: [],
    animationLibrary: 'Three.js r128 + FogExp2 Corridor',
    interactionDetails:
      '400 emerald LineSegments streaks and 40 luminous tiles streaming through deep-space FogExp2, plus Glyph Corridor, Keycaps, and Hyperspace variants and live speed/opacity/FOV/color controls.',
    license: 'MIT (ThreeUI Source SHA-256 bd7c486164d8)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'The original hero warp: 400 emerald streaks and 40 luminous tiles through deep-space fog.',
    originalFiles: [
      {
        relativePath: 'src/shaders/warp-field/WarpFieldBackground.tsx',
        targetPath: 'src/shaders/warp-field/WarpFieldBackground.tsx',
        type: 'tsx',
        bytes: 1831,
        sha256: 'c78637ee3419deed6c364f4252ed77adfda3a215eb1b82510450a9b7fadefcbe',
      },
      {
        relativePath: 'src/shaders/warp-field/warpFieldRenderer.ts',
        targetPath: 'src/shaders/warp-field/warpFieldRenderer.ts',
        type: 'ts',
        bytes: 22681,
        sha256: 'c9872c53dd505dea2d87c79e34b9eedd358b5dc32b385d48280fe252f595a44e',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/warp-field/WarpFieldBackground.tsx',
        targetPath: 'src/shaders/warp-field/WarpFieldBackground.tsx',
        sha256: 'c78637ee3419deed6c364f4252ed77adfda3a215eb1b82510450a9b7fadefcbe',
        content: warpFieldTsxRaw,
      },
      {
        relativePath: 'src/shaders/warp-field/warpFieldRenderer.ts',
        targetPath: 'src/shaders/warp-field/warpFieldRenderer.ts',
        sha256: 'c9872c53dd505dea2d87c79e34b9eedd358b5dc32b385d48280fe252f595a44e',
        content: warpFieldRendererTsRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:38:00.000Z',
    tags: ['threeui', 'warp-field', 'threejs', 'streaks', 'background'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiSylvaLivingWorld: UnifiedResource = {
    id: 'threeui--sylva-living-world',
    slug: 'sylva-living-world',
    name: 'Sylva Living World Scene',
    category: '3D Components',
    unifiedCategory: '3D Components',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/sylva-living-world.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/sylva-living-world.json',
    framework: 'React',
    dependencies: [],
    registryDependencies: [],
    animationLibrary: 'Three.js r149 + Procedural Flora & Butterfly',
    interactionDetails:
      'Procedural moss-root bough world with pale flowers, ferns, drifting pollen, scan light, pointer response, landing butterfly, and four seasonal biome variants (living-green, sakura-sunset, maple-autumn, sequoia-mist).',
    license: 'MIT (ThreeUI Source SHA-256 fd922291297d)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'The original procedural moss-root world with pale flowers, ferns, drifting pollen, scan light, and a landing butterfly.',
    originalFiles: [
      {
        relativePath: 'src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx',
        targetPath: 'src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx',
        type: 'tsx',
        bytes: 79242,
        sha256: 'e29b92a16596bc9383e1dbd4630e83b70ec2a59dbae48de1d3b7ddc48c0b2082',
      },
      {
        relativePath: 'src/shaders/sylva-living-world/sources/inner-green-3d.html',
        targetPath: 'src/shaders/sylva-living-world/sources/inner-green-3d.html',
        type: 'html',
        bytes: 197914,
        sha256: '69c3694bd63f44ef9f007ebe4dac57a83e4402e0cdf6b54dd10b96dd4f05e197',
      },
      {
        relativePath: 'src/shaders/sylva-living-world/sources/inner-green-assets/three.min.js',
        targetPath: 'src/shaders/sylva-living-world/sources/inner-green-assets/three.min.js',
        type: 'js',
        bytes: 608081,
        sha256: '8a5f7249903b54d30f79f708699d2fed2d6a1d0741a4cd41377d1f01bb5a2271',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx',
        targetPath: 'src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx',
        sha256: 'e29b92a16596bc9383e1dbd4630e83b70ec2a59dbae48de1d3b7ddc48c0b2082',
        content: sylvaLivingWorldTsxRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:42:00.000Z',
    tags: ['threeui', 'sylva-living-world', 'threejs', '3d-botanical', 'living-green'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiBookshelf: UnifiedResource = {
    id: 'threeui--bookshelf',
    slug: 'bookshelf',
    name: 'Bookshelf Scene',
    category: '3D Components',
    unifiedCategory: '3D Components',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/bookshelf.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/bookshelf.json',
    framework: 'React',
    dependencies: ['three'],
    registryDependencies: [],
    animationLibrary: 'Three.js r165 + OrbitControls + RoomEnvironment',
    interactionDetails:
      'Seven-volume 3D Bookshelf collection (Codex, Claude Code, Cursor, Antigravity, Figma, Framer, Xcode) with carousel shelf, custom foil covers, openable pages, inspection, and page turning.',
    license: 'MIT (ThreeUI Source 6ef16625e670)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'The exact seven-volume Bookshelf collection with its authored room, carousel shelf, individual cover artwork, foil, pages, inspection, opening, and page-turn system.',
    originalFiles: [
      {
        relativePath: 'src/shaders/bookshelf/BookshelfScene.tsx',
        targetPath: 'src/shaders/bookshelf/BookshelfScene.tsx',
        type: 'tsx',
        bytes: 3645,
        sha256: '919856487ff38d66aa49548e70e5461e587a502b1642cf9f0d819f3b70acb516',
      },
      {
        relativePath: 'src/shaders/bookshelf/bookshelfRenderer.js',
        targetPath: 'src/shaders/bookshelf/bookshelfRenderer.js',
        type: 'js',
        bytes: 863153,
        sha256: '94c5141ecf3aa154dcb3208262dff2da20f1f85f9f3987eaa811d0d5512016a8',
      },
      {
        relativePath: 'src/shaders/bookshelf/three165/OrbitControls.js',
        targetPath: 'src/shaders/bookshelf/three165/OrbitControls.js',
        type: 'js',
        bytes: 32586,
        sha256: 'd55c9c1593dd2f89722065b00bbb8a510895a6afc8f68517b9ea88452571be16',
      },
      {
        relativePath: 'src/shaders/bookshelf/three165/RoomEnvironment.js',
        targetPath: 'src/shaders/bookshelf/three165/RoomEnvironment.js',
        type: 'js',
        bytes: 3965,
        sha256: 'ac34881abcacd5f728aea3c4abbcab13da3dbc9a95dc03c32432a05f87799b30',
      },
      {
        relativePath: 'src/shaders/bookshelf/three165/RoundedBoxGeometry.js',
        targetPath: 'src/shaders/bookshelf/three165/RoundedBoxGeometry.js',
        type: 'js',
        bytes: 4983,
        sha256: '453681bf9c792a83d527c78a66025f7188accdac3a36e26d74b4382a7e41e933',
      },
      {
        relativePath: 'src/shaders/bookshelf/three165/RectAreaLightUniformsLib.js',
        targetPath: 'src/shaders/bookshelf/three165/RectAreaLightUniformsLib.js',
        type: 'js',
        bytes: 314232,
        sha256: 'a6728b0e9f5b5adae258cc0596106cd7e1a96ae8b2ec6450e80db6eb12586c59',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/bookshelf/BookshelfScene.tsx',
        targetPath: 'src/shaders/bookshelf/BookshelfScene.tsx',
        sha256: '919856487ff38d66aa49548e70e5461e587a502b1642cf9f0d819f3b70acb516',
        content: bookshelfTsxRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:55:00.000Z',
    tags: ['threeui', 'bookshelf', 'threejs', '3d-shelf', 'books', 'orbit-controls'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  const threeUiStructureFlow: UnifiedResource = {
    id: 'threeui--structure-flow',
    slug: 'structure-flow',
    name: 'Structure Flow Collection',
    category: 'Background Effects',
    unifiedCategory: 'Background Effects',
    sourceWebsite: 'https://threeui.com',
    sourceSlug: 'threeui',
    author: '@designcodeio/threeui',
    sourceUrl: 'https://threeui.com/source-code/structure-flow.json',
    ingestionType: 'manual-import',
    installReference: 'https://threeui.com/source-code/structure-flow.json',
    framework: 'React',
    dependencies: ['three'],
    registryDependencies: [],
    animationLibrary: 'Three.js r128–r160 + Masked Additive Points',
    interactionDetails:
      'Masked 15,000-particle white dome drifting over a dark field with live speed, pointSize, opacity, maskStart, and maskSolid gradient controls.',
    license: 'MIT (ThreeUI Source SHA-256 40eb5bac81e3)',
    licenseStatus: 'permitted-mit',
    previewAvailable: true,
    verificationStatus: 'Verified',
    description:
      'A masked white particle dome drifting across a dark field (structure-flow variant).',
    originalFiles: [
      {
        relativePath: 'src/shaders/structure-flow/StructureFlowCollection.tsx',
        targetPath: 'src/shaders/structure-flow/StructureFlowCollection.tsx',
        type: 'tsx',
        bytes: 6508,
        sha256: '658c5ade6ab0460a606a2dccedeb85c875f434db57472ca2f512670e7b23f6f6',
      },
      {
        relativePath: 'src/shaders/structure-flow/StructureFlowBackground.tsx',
        targetPath: 'src/shaders/structure-flow/StructureFlowBackground.tsx',
        type: 'tsx',
        bytes: 2020,
        sha256: 'd051be3b69d543b4a5b50b114d6e106137d01dc1eed6ce07367000b208f1a743',
      },
      {
        relativePath: 'src/shaders/structure-flow/structureFlowRenderer.ts',
        targetPath: 'src/shaders/structure-flow/structureFlowRenderer.ts',
        type: 'ts',
        bytes: 2212,
        sha256: '55abf8a55293fbd3e1a5d3dab1ed02d51e1baf854b8ff86287d8348f51e7ed92',
      },
      {
        relativePath: 'src/shaders/structure-flow/three128.d.ts',
        targetPath: 'src/shaders/structure-flow/three128.d.ts',
        type: 'd.ts',
        bytes: 87,
        sha256: '8324c6614057aee8cde81db247a34bc4d3e5c93cec89c6753874ba94ace5fe71',
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        type: 'css',
        bytes: 40715,
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
      },
    ],
    filesContent: [
      {
        relativePath: 'src/shaders/structure-flow/StructureFlowCollection.tsx',
        targetPath: 'src/shaders/structure-flow/StructureFlowCollection.tsx',
        sha256: '658c5ade6ab0460a606a2dccedeb85c875f434db57472ca2f512670e7b23f6f6',
        content: structureFlowCollectionTsxRaw,
      },
      {
        relativePath: 'src/shaders/structure-flow/StructureFlowBackground.tsx',
        targetPath: 'src/shaders/structure-flow/StructureFlowBackground.tsx',
        sha256: 'd051be3b69d543b4a5b50b114d6e106137d01dc1eed6ce07367000b208f1a743',
        content: structureFlowBackgroundTsxRaw,
      },
      {
        relativePath: 'src/shaders/structure-flow/structureFlowRenderer.ts',
        targetPath: 'src/shaders/structure-flow/structureFlowRenderer.ts',
        sha256: '55abf8a55293fbd3e1a5d3dab1ed02d51e1baf854b8ff86287d8348f51e7ed92',
        content: structureFlowRendererTsRaw,
      },
      {
        relativePath: 'src/shaders/threeui.css',
        targetPath: 'src/shaders/threeui.css',
        sha256: 'efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf',
        content: threeuiCssRaw,
      },
    ],
    ingestedAt: '2026-12-12T06:58:00.000Z',
    tags: ['threeui', 'structure-flow', 'threejs', 'particles', 'background'],
    accent: '#5227ff',
    isOriginalCode: true,
  }

  return [
    ...THREEUI_40_RESOURCES,
    threeUiStructureFlow,
    threeUiBookshelf,
    threeUiSylvaLivingWorld,
    threeUiWarpField,
    threeUiWovenCloth,
    threeUiAshenPress,
    threeUiTypographyVortex,
    threeUiLiquidMetalButton,
    threeUiGetStartedButton,
    threeUiShaderButtons,
    threeUiSparkBadge,
    ...ingestedItems,
    ...directoryItems,
    ...svgItems,
  ].map((item) =>
    item.previewAvailable && item.isOriginalCode && !item.ingestedRef
      ? { ...item, ingestedRef: item }
      : item
  )
})()
