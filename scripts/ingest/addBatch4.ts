import { ingestFromShadcnRegistry } from './adapters/shadcnRegistry.ts'
import { rebuildCatalogIndex, saveReferenceOnlyEntry } from './storage.ts'

async function run() {
  // 1. Kokonut UI (8 MIT interactive/canvas/motion gems)
  const kokonutSlugs = [
    'detent-dial',
    'liquid-slider',
    'shape-hero',
    'dot-field',
    'flow-field',
    'topo-background',
    'cradle-text',
    'currency-transfer',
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

  // 2. Cult UI (6 MIT high-craft canvas/3D/motion components)
  const cultSlugs = [
    'canvas-fractal-grid',
    'cosmic-button',
    'lightboard',
    'rolling-number',
    'three-d-carousel',
    'gradient-heading',
  ]
  for (const slug of cultSlugs) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'cult-ui',
      url: `https://www.cult-ui.com/r/${slug}.json`,
      sourceWebsite: 'https://cult-ui.com',
      defaultLicense: 'MIT',
      cliTemplate: 'npx shadcn@latest add @cult-ui/{name}',
    })
    console.log(`[cult-ui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 3. Eldora UI (4 MIT text/mockup/ripple components)
  const eldoraSlugs = [
    'svg-ripple-effect',
    'letter-pull-up-text',
    'gradual-spacing-text',
    'safari-browser',
  ]
  for (const slug of eldoraSlugs) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'eldoraui',
      url: `https://eldoraui.site/r/${slug}.json`,
      sourceWebsite: 'https://eldoraui.site',
      defaultLicense: 'MIT',
      cliTemplate: 'npx shadcn@latest add https://eldoraui.site/r/{name}.json',
    })
    console.log(`[eldoraui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 4. React Bits & React Bits Pro (Reference Only per MIT+Commons Clause & Commercial Pro terms)
  await saveReferenceOnlyEntry({
    sourceSlug: 'react-bits',
    slug: 'react-bits-library',
    name: 'React Bits (110+ Animated Components)',
    category: 'Background Effects',
    sourceWebsite: 'https://reactbits.dev',
    author: 'David Haz (DavidHDev)',
    sourceUrl: 'https://github.com/DavidHDev/react-bits',
    framework: 'React',
    animationLibrary: 'GSAP / Framer Motion / OGL WebGL',
    interactionDetails:
      '110+ animated React text effects, WebGL backgrounds, and interactive components. Install directly into your own app via npx shadcn@latest add @react-bits/<ComponentName>.',
    license: 'MIT + Commons Clause v1.0',
    description:
      'Official React Bits open-app library (Reference Only in public catalogs due to Commons Clause redistribution clause).',
  })

  await saveReferenceOnlyEntry({
    sourceSlug: 'react-bits-pro',
    slug: 'react-bits-pro',
    name: 'React Bits Pro (Templates & Blocks)',
    category: 'Complete Templates',
    sourceWebsite: 'https://pro.reactbits.dev',
    author: 'David Haz',
    sourceUrl: 'https://pro.reactbits.dev',
    framework: 'React',
    animationLibrary: 'Motion / GSAP / WebGL',
    interactionDetails:
      'Commercial Pro blocks, marketing sections, and AI agent kits requiring a paid developer license.',
    license: 'Commercial Pro License',
    description:
      'Commercial Pro tier of React Bits (Reference Only — requires paid Pro license at pro.reactbits.dev).',
  })

  const idx = await rebuildCatalogIndex()
  console.log(`\nBatch 4 catalog total: ${idx.count} records`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
