import { rm } from 'node:fs/promises'
import path from 'node:path'
import { ingestFromGitHubRepo } from './adapters/githubRepo.ts'
import { ingestManualSource } from './adapters/manualImport.ts'
import { ingestFromShadcnRegistry } from './adapters/shadcnRegistry.ts'
import {
  rebuildCatalogIndex,
  REGISTRY_CATALOG_DIR,
  REGISTRY_ORIGINAL_DIR,
  saveReferenceOnlyEntry,
} from './storage.ts'

async function cleanSmokeTests() {
  for (const dir of ['npm-clsx', 'smoothui-docs', 'kokonutui-gh']) {
    await rm(path.join(REGISTRY_ORIGINAL_DIR, dir), { recursive: true, force: true })
    await rm(path.join(REGISTRY_CATALOG_DIR, dir), { recursive: true, force: true })
  }
}

async function run() {
  await cleanSmokeTests()

  // 1. OriginKit (7 local authorized original files)
  const originKitItems = [
    {
      slug: 'satin-crescent-bloom',
      name: 'Satin Crescent Bloom Shader',
      category: 'Background Effects',
      file: 'src/components/originkit/satin-crescent-bloom.tsx',
      description: 'Full-frame WebGL shader of four mirrored satin crescents breathing around a dark core.',
    },
    {
      slug: 'hexagon-hyperspace',
      name: 'Hexagon Hyperspace Tunnel',
      category: 'Background Effects',
      file: 'src/components/originkit/hexagon-hyperspace.tsx',
      description: 'WebGL shader background where nested flat-top hexagon lanes stream outward in perspective.',
    },
    {
      slug: 'holo-flip-badge',
      name: 'Holo Flip Trading Badge',
      category: '3D Components',
      file: 'src/components/originkit/holo-flip-badge.tsx',
      description: '3D trading card hanging from a wire with pointer tilt and click-to-flip holographic back.',
    },
    {
      slug: 'status-dot-picker',
      name: 'Morphing Status Dot Picker',
      category: 'Navigation',
      file: 'src/components/originkit/status-dot-picker.tsx',
      description: 'Avatar status indicator morphing smoothly into a three-button presence pill on hover.',
    },
    {
      slug: 'qr-code-assemble',
      name: 'Particle QR Code Assemble',
      category: 'Motion & Transitions',
      file: 'src/components/originkit/qr-code-assemble.tsx',
      description: 'Scannable QR matrix whose modules animate along curved trajectories into place.',
    },
    {
      slug: 'crystal-glow',
      name: 'Crystal Glow Sparkle CTA',
      category: 'Buttons',
      file: 'src/components/originkit/crystal-glow.tsx',
      description: 'Extruded 3D text CTA button with crystalline diagonal glare sweep and sparkle stars.',
    },
    {
      slug: 'bloom-wave-text',
      name: 'Bloom Wave Interactive Text',
      category: 'Text Animations',
      file: 'src/components/originkit/bloom-wave-text.tsx',
      description: 'Interactive text shader/typography bloom ripple responding to cursor hover.',
    },
  ]

  for (const item of originKitItems) {
    const res = await ingestManualSource({
      sourceSlug: 'originkit',
      slug: item.slug,
      name: item.name,
      category: item.category,
      description: item.description,
      filePaths: [item.file],
      sourceWebsite: 'https://originkit.dev',
      sourceUrl: `https://originkit.dev`,
      author: 'OriginKit',
      license: 'Custom OriginKit (Authorized Local)',
      installReference: `npx originkit add ${item.slug}`,
      framework: 'React',
    })
    console.log(`[originkit] ${item.slug}: ingested=${res.ingested.length}`)
  }

  // 2. Kokonut UI (MIT, official shadcn registry)
  const kokonutSlugs = [
    'particle-button',
    'attract-button',
    'hold-button',
    'card-flip',
    'smooth-tab',
    'dynamic-text',
    'ai-prompt',
    'ai-reasoning',
  ]
  for (const slug of kokonutSlugs) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'kokonutui',
      url: `https://kokonutui.com/r/${slug}.json`,
      sourceWebsite: 'https://kokonutui.com',
      cliTemplate: 'npx shadcn@latest add @kokonutui/{name}',
    })
    console.log(`[kokonutui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 3. SmoothUI (MIT, official shadcn registry)
  for (const slug of ['cta-1', 'faq-1', 'features-1', 'footer-1', 'header-1', 'logo-cloud-1']) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'smoothui',
      url: 'https://smoothui.dev/r/registry.json',
      sourceWebsite: 'https://smoothui.dev',
      itemFilter: slug,
      cliTemplate: 'npx shadcn@latest add @smoothui/{name}',
    })
    console.log(`[smoothui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 4. Cult UI (MIT, public GitHub repository)
  const cultRes = await ingestFromGitHubRepo({
    sourceSlug: 'cult-ui',
    repo: 'nolly-studio/cult-ui',
    repoPath: 'apps/www/registry/default/ui',
    sourceWebsite: 'https://cult-ui.com',
    author: 'nolly-studio',
    filesFilter: [
      'dynamic-island.tsx',
      'morph-surface.tsx',
      'texture-card.tsx',
      'texture-button.tsx',
      'direction-aware-tabs.tsx',
      'dock.tsx',
    ],
  })
  console.log(`[cult-ui] ingested=${cultRes.ingested.length} skipped=${cultRes.skipped.length}`)

  // 5. Animata (MIT, public GitHub repository)
  const animataRes = await ingestFromGitHubRepo({
    sourceSlug: 'animata',
    repo: 'codse/animata',
    repoPath: 'animata/button',
    sourceWebsite: 'https://animata.design',
    author: 'codse',
    filesFilter: ['ai-button.tsx', 'shining-button.tsx', 'slide-arrow-button.tsx', 'work-button.tsx'],
  })
  console.log(`[animata] ingested=${animataRes.ingested.length} skipped=${animataRes.skipped.length}`)

  // 6. Jakub Antalik Liquid Metal FX (MIT, public GitHub repository)
  const metalRes = await ingestFromGitHubRepo({
    sourceSlug: 'metal-fx',
    repo: 'Jakubantalik/metal-fx',
    repoPath: 'src',
    sourceWebsite: 'https://metal.jakubantalik.com',
    author: 'Jakub Antalik',
    filesFilter: ['MetalFx.tsx'],
  })
  console.log(`[metal-fx] ingested=${metalRes.ingested.length} skipped=${metalRes.skipped.length}`)

  // 7. Reference-Only entries for commercial / gated / inspiration sources (never imitated!)
  const references = [
    {
      sourceSlug: 'breeze-ui',
      slug: 'breeze-shader-kit',
      name: 'Breeze UI Components & Shaders',
      category: 'Background Effects',
      sourceWebsite: 'https://www.breezeui.com',
      author: 'Breeze UI',
      sourceUrl: 'https://www.breezeui.com',
      framework: 'Next.js / React' as const,
      animationLibrary: 'Motion, WebGL Shaders',
      interactionDetails: 'Commercial gated registry; visit official website for licensing.',
      license: 'Proprietary Commercial',
      description: 'Commercial React, Tailwind CSS, and WebGL shader library distributed via private authenticated shadcn registry.',
    },
    {
      sourceSlug: 'mobbin',
      slug: 'mobbin-app-flows',
      name: 'Mobbin Mobile & Web App Flows',
      category: 'Mobile App Designs',
      sourceWebsite: 'https://mobbin.com',
      author: 'Mobbin Pte. Ltd.',
      sourceUrl: 'https://mobbin.com',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Recorded Product Flows',
      interactionDetails: 'Design reference archive of real shipped apps; no component source code.',
      license: 'Proprietary Design Archive',
      description: 'Searchable design reference library of real iOS, Android, and web product screens and user journeys.',
    },
    {
      sourceSlug: 'aceternity-ui',
      slug: 'aceternity-3d-blocks',
      name: 'Aceternity UI Component Library',
      category: 'UI Components',
      sourceWebsite: 'https://ui.aceternity.com',
      author: 'Manu Arora (Aceternity)',
      sourceUrl: 'https://ui.aceternity.com/components',
      framework: 'Next.js / React' as const,
      animationLibrary: 'motion/react, Three.js',
      interactionDetails: 'Custom proprietary terms restrict UI-kit redistribution; copy directly from official registry.',
      license: 'Custom Proprietary (Free & Pro Tiers)',
      description: '100+ free animated components plus Pro SaaS blocks via official Aceternity registry.',
    },
    {
      sourceSlug: 'animate-ui',
      slug: 'animate-ui-primitives',
      name: 'Animate UI Animated Primitives',
      category: 'Motion & Transitions',
      sourceWebsite: 'https://animate-ui.com',
      author: 'imskyleen',
      sourceUrl: 'https://github.com/imskyleen/animate-ui',
      framework: 'React' as const,
      animationLibrary: 'motion/react',
      interactionDetails: 'MIT + Commons Clause prohibits mirroring as a competing component kit; install directly via @animate-ui/cli.',
      license: 'MIT + Commons Clause',
      description: 'Animated drop-in primitives for Radix UI, Base UI, and React Aria.',
    },
    {
      sourceSlug: 'hover-dev',
      slug: 'hover-dev-motion-kit',
      name: 'Hover.dev Motion Components',
      category: 'Motion & Transitions',
      sourceWebsite: 'https://hover.dev',
      author: 'Tom Is Loading (Hover.dev)',
      sourceUrl: 'https://hover.dev/components',
      framework: 'React' as const,
      animationLibrary: 'framer-motion',
      interactionDetails: 'Free subset and commercial Pro library available directly at hover.dev.',
      license: 'Commercial / Proprietary Pro',
      description: 'Interactive React, Tailwind CSS, and Framer Motion components and SaaS templates.',
    },
    {
      sourceSlug: 'skiper-ui',
      slug: 'skiper-ui-registry',
      name: 'Skiper UI Registry',
      category: 'UI Components',
      sourceWebsite: 'https://skiper-ui.com',
      author: 'gxuri',
      sourceUrl: 'https://skiper-ui.com',
      framework: 'Next.js / React' as const,
      animationLibrary: 'framer-motion',
      interactionDetails: 'Free & token-gated Pro registry via npx shadcn add @skiper-ui/<name>.',
      license: 'Commercial Free/Pro Registry',
      description: 'Interaction-heavy animated components, dynamic islands, and cursor trails.',
    },
    {
      sourceSlug: 'bestsaaswebdesigns',
      slug: 'saas-design-catalog',
      name: 'BestSaaSWebDesigns Reference Gallery',
      category: 'SaaS Designs',
      sourceWebsite: 'https://bestsaaswebdesigns.com',
      author: 'BestSaaSWebDesigns',
      sourceUrl: 'https://bestsaaswebdesigns.com/curated-designs',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Screenshots',
      interactionDetails: '553+ curated real SaaS marketing websites; design reference only.',
      license: 'Proprietary Design Directory',
      description: 'Curated showcase of SaaS landing pages, heroes, pricing tables, FAQs, and footers.',
    },
  ]

  for (const ref of references) {
    await saveReferenceOnlyEntry(ref)
  }
  console.log(`[reference-only] registered=${references.length}`)

  const idx = await rebuildCatalogIndex()
  console.log(`\nPhase 3 catalog ready: ${idx.count} total records in ${idx.indexPath}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
