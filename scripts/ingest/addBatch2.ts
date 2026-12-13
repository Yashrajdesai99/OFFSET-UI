import { ingestFromShadcnRegistry } from './adapters/shadcnRegistry.ts'
import { rebuildCatalogIndex } from './storage.ts'

async function run() {
  const kokonutSlugs = [
    'action-search-bar',
    'apple-activity-card',
    'background-paths',
    'bento-grid',
    'morphic-navbar',
    'split-flap-text',
    'type-writer',
    'slide-to-confirm',
    'v0-button',
    'gradient-button',
    'metric-card',
    'uptime-card',
    'spending-ring',
    'ai-voice',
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

  const smoothSlugs = [
    'aurora-curtain',
    'expandable-cards',
    'scrollable-card-stack',
    'power-off-slide',
    'animated-tags',
    'magnetic-button',
    'scramble-hover',
    'wave-text',
    'price-flow',
    'contribution-graph',
    'header-2',
    'reviews-carousel',
  ]

  for (const slug of smoothSlugs) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'smoothui',
      url: 'https://smoothui.dev/r/registry.json',
      sourceWebsite: 'https://smoothui.dev',
      itemFilter: slug,
      cliTemplate: 'npx shadcn@latest add @smoothui/{name}',
    })
    console.log(`[smoothui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  const idx = await rebuildCatalogIndex()
  console.log(`\nBatch 2 catalog total: ${idx.count} records`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
