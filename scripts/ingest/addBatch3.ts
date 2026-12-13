import { ingestFromGitHubRepo } from './adapters/githubRepo.ts'
import { ingestFromShadcnRegistry } from './adapters/shadcnRegistry.ts'
import { rebuildCatalogIndex, saveReferenceOnlyEntry } from './storage.ts'

async function run() {
  // 1. Eldora UI (MIT, public shadcn registry)
  for (const slug of ['blur-in-text', 'wavy-text', 'marquee', 'animated-badge']) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'eldoraui',
      url: `https://eldoraui.site/r/${slug}.json`,
      sourceWebsite: 'https://eldoraui.site',
      defaultLicense: 'MIT',
      cliTemplate: 'npx shadcn@latest add https://eldoraui.site/r/{name}.json',
    })
    console.log(`[eldoraui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 2. Coss UI (MIT apps/ui, public shadcn registry)
  for (const slug of ['badge', 'card', 'accordion']) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'coss-ui',
      url: `https://coss.com/ui/r/${slug}.json`,
      sourceWebsite: 'https://coss.com/ui',
      defaultLicense: 'MIT',
      cliTemplate: 'npx shadcn@latest add https://coss.com/ui/r/{name}.json',
    })
    console.log(`[coss-ui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 3. SmoothUI AI Primitives (MIT)
  for (const slug of ['ai-context-meter', 'ai-citation', 'ai-approval']) {
    const res = await ingestFromShadcnRegistry({
      sourceSlug: 'smoothui',
      url: 'https://smoothui.dev/r/registry.json',
      sourceWebsite: 'https://smoothui.dev',
      itemFilter: slug,
      cliTemplate: 'npx shadcn@latest add https://smoothui.dev/r/{name}.json',
    })
    console.log(`[smoothui] ${slug}: ingested=${res.ingested.length} skipped=${res.skipped.length}`)
  }

  // 4. Jakub Antalik Border Beam & Thinking Orbs (MIT GitHub)
  const beamRes = await ingestFromGitHubRepo({
    sourceSlug: 'border-beam',
    repo: 'Jakubantalik/Libraries.dev',
    repoPath: 'packages/border-beam/src',
    sourceWebsite: 'https://beam.jakubantalik.com',
    author: 'Jakub Antalik',
  })
  console.log(`[border-beam] ingested=${beamRes.ingested.length} skipped=${beamRes.skipped.length}`)

  const orbRes = await ingestFromGitHubRepo({
    sourceSlug: 'thinking-orbs',
    repo: 'Jakubantalik/Libraries.dev',
    repoPath: 'packages/thinking-orbs/src',
    sourceWebsite: 'https://orbs.jakubantalik.com',
    author: 'Jakub Antalik',
  })
  console.log(`[thinking-orbs] ingested=${orbRes.ingested.length} skipped=${orbRes.skipped.length}`)

  // 5. Additional Reference-Only Records from SOURCE_INVENTORY.md
  const refs = [
    {
      sourceSlug: '21st-dev',
      slug: '21st-dev-registry',
      name: '21st.dev Community Registry',
      category: 'UI Components',
      sourceWebsite: 'https://21st.dev',
      author: '21st.dev Community',
      sourceUrl: 'https://21st.dev/community/components',
      framework: 'React' as const,
      animationLibrary: 'Motion / Tailwind CSS',
      interactionDetails: 'Community marketplace of React components with live sandboxes and AI prompt copy.',
      license: 'MIT (tooling) / Per-Author Components',
      description: 'Open-source npm for design engineers and community shadcn registry marketplace.',
    },
    {
      sourceSlug: '60fps-design',
      slug: '60fps-motion-archive',
      name: '60fps.design Motion Archive',
      category: 'Motion & Transitions',
      sourceWebsite: 'https://60fps.design',
      author: '60fps.design',
      sourceUrl: 'https://60fps.design',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Video Teardowns',
      interactionDetails: 'Curated motion & micro-interaction showcase (Reference Only — no source code).',
      license: 'Proprietary Gallery',
      description: 'Curated archive of high-framerate UI animations and transitions.',
    },
    {
      sourceSlug: 'refero',
      slug: 'refero-design-archive',
      name: 'Refero Design Flows',
      category: 'Dashboard Designs',
      sourceWebsite: 'https://refero.design',
      author: 'Refero',
      sourceUrl: 'https://refero.design',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Archive',
      interactionDetails: 'Real-world web app dashboards, onboarding, and user flow captures.',
      license: 'Proprietary / Freemium',
      description: 'UI/UX design reference archive mapping real product pages and flows.',
    },
    {
      sourceSlug: 'godly',
      slug: 'godly-website',
      name: 'Godly.website Showcase',
      category: 'Design Inspiration',
      sourceWebsite: 'https://godly.website',
      author: 'Godly',
      sourceUrl: 'https://godly.website',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'WebGL / GSAP / Motion Showcase',
      interactionDetails: 'Daily curated showcase linking to experimental live sites.',
      license: 'Proprietary Showcase',
      description: 'Curated gallery of top interactive and visual websites.',
    },
    {
      sourceSlug: 'land-book',
      slug: 'land-book-gallery',
      name: 'Land-book Landing Pages',
      category: 'Landing Pages',
      sourceWebsite: 'https://land-book.com',
      author: 'Land-book',
      sourceUrl: 'https://land-book.com',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Showcase',
      interactionDetails: 'Hand-picked SaaS, portfolio, and startup landing pages.',
      license: 'Proprietary Gallery',
      description: 'Curated gallery of website landing pages.',
    },
    {
      sourceSlug: 'supahero',
      slug: 'supahero-heroes',
      name: 'Supahero Hero Archive',
      category: 'Hero Sections',
      sourceWebsite: 'https://supahero.io',
      author: 'Supahero',
      sourceUrl: 'https://supahero.io',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Showcase',
      interactionDetails: 'Focused gallery of above-the-fold hero section layouts.',
      license: 'Proprietary Gallery',
      description: 'Curated inspiration gallery dedicated to hero sections.',
    },
    {
      sourceSlug: 'cta-gallery',
      slug: 'cta-gallery-sections',
      name: 'CTA Gallery',
      category: 'Website Sections',
      sourceWebsite: 'https://cta.gallery',
      author: 'CTA Gallery',
      sourceUrl: 'https://cta.gallery',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Showcase',
      interactionDetails: 'Call-to-action sections and conversion forms from across the web.',
      license: 'Proprietary Gallery',
      description: 'Dedicated showcase of website call-to-action sections.',
    },
    {
      sourceSlug: 'footer-design',
      slug: 'footer-design-archive',
      name: 'Footer.design',
      category: 'Website Sections',
      sourceWebsite: 'https://footer.design',
      author: 'Footer.design',
      sourceUrl: 'https://footer.design',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Reference Showcase',
      interactionDetails: 'Curated index dedicated exclusively to creative website footers.',
      license: 'Proprietary Gallery',
      description: 'Curated collection of website footer structures.',
    },
    {
      sourceSlug: 'oversight-supply',
      slug: 'oversight-supply-templates',
      name: 'Oversight Supply',
      category: 'Complete Templates',
      sourceWebsite: 'https://supply.madebyoversight.com',
      author: 'Oversight',
      sourceUrl: 'https://supply.madebyoversight.com',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Webflow / Framer',
      interactionDetails: '192+ design references, 51 sections, and AI video kits (commercial license).',
      license: 'Commercial Template License',
      description: 'Commercial Webflow/Framer template & section marketplace.',
    },
    {
      sourceSlug: 'reactdrops',
      slug: 'reactdrops-webgl',
      name: 'ReactDrops',
      category: '3D Components',
      sourceWebsite: 'https://reactdrops.dev',
      author: '@_crisjav',
      sourceUrl: 'https://reactdrops.dev',
      framework: 'React' as const,
      animationLibrary: 'WebGL / Motion',
      interactionDetails: 'Source-available React/WebGL components (ReactDrops Component License 1.0).',
      license: 'ReactDrops Component License 1.0',
      description: 'Advanced React/WebGL components (Reference Only — redistribution restricted).',
    },
    {
      sourceSlug: 'canvasui',
      slug: 'canvasui-shaders',
      name: 'CanvasUI',
      category: 'Background Effects',
      sourceWebsite: 'https://canvasui.dev',
      author: 'David Haz',
      sourceUrl: 'https://canvasui.dev',
      framework: 'React' as const,
      animationLibrary: 'WebGL Shaders',
      interactionDetails: 'WebGL effects over live HTML (MIT + Commons Clause v1.0).',
      license: 'MIT + Commons Clause v1.0',
      description: 'WebGL effects layered over HTML (Reference Only — Commons Clause).',
    },
    {
      sourceSlug: 'component-gallery',
      slug: 'component-gallery-systems',
      name: 'The Component Gallery',
      category: 'Design Inspiration',
      sourceWebsite: 'https://component.gallery',
      author: 'Iain Bean',
      sourceUrl: 'https://component.gallery',
      framework: 'Framework-Agnostic' as const,
      animationLibrary: 'Design Systems Index',
      interactionDetails: 'Pattern comparison across 95+ public design systems.',
      license: 'All Rights Reserved',
      description: 'Reference index of UI patterns across 95+ design systems.',
    },
  ]

  for (const r of refs) {
    await saveReferenceOnlyEntry(r)
  }
  console.log(`[references] Saved ${refs.length} Reference Only entries.`)

  const idx = await rebuildCatalogIndex()
  console.log(`\nBatch 3 catalog total: ${idx.count} records`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
