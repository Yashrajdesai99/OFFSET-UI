import { cp, readFile } from 'node:fs/promises'
import path from 'node:path'
import { importFromShadcnRegistry } from '../packages/adapter-registry/index.ts'
import { recordDesignReference } from '../packages/adapter-reference/index.ts'
import {
  saveInstallableComponent,
  saveSourceRecord,
  writeUnifiedCatalogIndex,
} from '../packages/import-core/index.ts'
import {
  verifyFullCatalog,
  writeImportStatusDoc,
} from '../packages/component-verifier/index.ts'
import type { SourceRecord } from '../packages/catalog-schema/index.ts'
import type { IngestedComponentRecord } from './ingest/types.ts'
import { rebuildCatalogIndex, saveIngestedComponent } from './ingest/storage.ts'

const SOURCES: SourceRecord[] = [
  {
    id: 'eldoraui',
    name: 'Eldora UI',
    website: 'https://www.eldoraui.site',
    recordKind: 'installable-component',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://www.eldoraui.site/r/registry.json',
    githubRepo: 'karthikmudunuri/eldoraui',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license and public shadcn registry JSON.',
  },
  {
    id: 'kokonutui',
    name: 'Kokonut UI',
    website: 'https://kokonutui.com',
    recordKind: 'installable-component',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://kokonutui.com/r/{name}.json',
    githubRepo: 'kokonut-labs/kokonutui',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license and public shadcn registry.',
  },
  {
    id: 'smoothui',
    name: 'SmoothUI',
    website: 'https://smoothui.dev',
    recordKind: 'installable-component',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://smoothui.dev/r/registry.json',
    githubRepo: 'educlopez/smoothui',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license and public shadcn registry.',
  },
  {
    id: 'cult-ui',
    name: 'Cult UI',
    website: 'https://www.cult-ui.com',
    recordKind: 'installable-component',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://www.cult-ui.com/r/registry.json',
    githubRepo: 'nolly-studio/cult-ui',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license on core components.',
  },
  {
    id: 'animata',
    name: 'Animata',
    website: 'https://animata.design',
    recordKind: 'installable-component',
    distributionMethod: 'github-repo',
    githubRepo: 'codse/animata',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license.',
  },
  {
    id: 'coss-ui',
    name: 'coss.com/ui',
    website: 'https://coss.com/ui',
    recordKind: 'installable-component',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://coss.com/ui/r/registry.json',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Public @coss UI primitives registry.',
  },
  {
    id: 'originkit',
    name: 'OriginKit',
    website: 'https://originkit.dev',
    recordKind: 'installable-component',
    distributionMethod: 'manual-import',
    authRequired: true,
    authEnvVar: 'ORIGINKIT_API_KEY',
    license: 'Custom OriginKit (Authorized Local)',
    redistributionAllowed: false,
    notes: '7 local authorized files preserved in workspace.',
  },
  {
    id: 'metal-fx',
    name: 'Liquid Metal FX',
    website: 'https://metal.jakubantalik.com',
    recordKind: 'installable-component',
    distributionMethod: 'github-repo',
    githubRepo: 'Jakubantalik/metal-fx',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license.',
  },
  {
    id: 'border-beam',
    name: 'Border Beam',
    website: 'https://beam.jakubantalik.com',
    recordKind: 'installable-component',
    distributionMethod: 'github-repo',
    githubRepo: 'Jakubantalik/Libraries.dev',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license.',
  },
  {
    id: 'thinking-orbs',
    name: 'Thinking Orbs',
    website: 'https://orbs.jakubantalik.com',
    recordKind: 'installable-component',
    distributionMethod: 'github-repo',
    githubRepo: 'Jakubantalik/Libraries.dev',
    authRequired: false,
    license: 'MIT',
    redistributionAllowed: true,
    notes: 'Verified MIT license.',
  },
  {
    id: 'breeze-ui',
    name: 'Breeze UI',
    website: 'https://www.breezeui.com',
    recordKind: 'hybrid',
    distributionMethod: 'private-shadcn-registry',
    registryUrl: 'https://www.breezeui.com/r/{name}.json',
    authRequired: true,
    authEnvVar: 'BREEZE_TOKEN',
    license: 'Proprietary Commercial',
    redistributionAllowed: false,
    notes: 'Requires paid BREEZE_TOKEN (bz_*). Never mirror source publicly.',
  },
  {
    id: '21st-dev',
    name: '21st.dev',
    website: 'https://21st.dev',
    recordKind: 'hybrid',
    distributionMethod: 'private-shadcn-registry',
    registryUrl: 'https://21st.dev/r/{style}/{name}.json',
    authRequired: true,
    authEnvVar: '21ST_API_KEY',
    license: 'MIT (tooling) / Per-Author Components',
    redistributionAllowed: false,
    notes: 'Membership & API key required for protected registry installs.',
  },
  {
    id: 'mobbin',
    name: 'Mobbin',
    website: 'https://mobbin.com',
    recordKind: 'design-reference',
    distributionMethod: 'design-gallery',
    authRequired: true,
    license: 'Proprietary Design Archive',
    redistributionAllowed: false,
    notes: 'Design screenshots & flows only; no component code.',
  },
  {
    id: 'aceternity-ui',
    name: 'Aceternity UI',
    website: 'https://ui.aceternity.com',
    recordKind: 'hybrid',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://ui.aceternity.com/registry/{name}.json',
    authRequired: false,
    authEnvVar: 'ACETERNITY_PRO_TOKEN',
    license: 'Custom Proprietary',
    redistributionAllowed: false,
    notes: 'Free registry usable in end apps; kit redistribution restricted.',
  },
  {
    id: 'animate-ui',
    name: 'Animate UI',
    website: 'https://animate-ui.com',
    recordKind: 'design-reference',
    distributionMethod: 'shadcn-registry',
    registryUrl: 'https://animate-ui.com/r/registry.json',
    githubRepo: 'imskyleen/animate-ui',
    authRequired: false,
    license: 'MIT + Commons Clause',
    redistributionAllowed: false,
    notes: 'Commons Clause prohibits mirroring as a competing UI kit.',
  },
]

async function main() {
  for (const s of SOURCES) {
    await saveSourceRecord(s)
  }

  // Task 2 + Task 3: Import Eldora UI proof & bonus MIT components into BOTH catalog/ and registry/
  const eldoraProofSlugs = ['clerk-otp', 'hacker-background', 'svg-ripple-effect']
  for (const slug of eldoraProofSlugs) {
    const res = await importFromShadcnRegistry({
      sourceId: 'eldoraui',
      sourceWebsite: 'https://www.eldoraui.site',
      registryUrl: `https://www.eldoraui.site/r/${slug}.json`,
      license: 'MIT',
      redistributionAllowed: true,
      cliTemplate: 'npx shadcn@latest add https://www.eldoraui.site/r/{name}.json',
    })
    for (const item of res.imported) {
      const files = await Promise.all(
        item.originalFiles.map(async (f) => ({
          relativePath: path.basename(f.relativePath),
          targetPath: f.targetPath,
          type: f.type,
          content: await readFile(f.relativePath, 'utf8'),
        }))
      )
      await saveIngestedComponent(
        {
          slug: item.slug,
          name: item.name,
          category: item.category,
          description: item.description,
          author: item.author,
          sourceWebsite: item.sourceWebsite,
          sourceSlug: 'eldoraui',
          sourceUrl: item.sourceUrl,
          ingestionType: 'shadcn-registry',
          installReference: item.installCommand,
          dependencies: item.dependencies,
          registryDependencies: item.registryDependencies,
          license: 'MIT',
          files,
        },
        'Needs Testing'
      )
      console.log(`[eldoraui] imported ${item.id} -> bucket=${item.bucket}`)
    }
  }

  await rebuildCatalogIndex()

  // Mirror all registry/catalog records into structured catalog/{components,blocks,animations,references,original}
  const legacyIdx = JSON.parse(await readFile('registry/catalog/index.json', 'utf8')) as {
    items: IngestedComponentRecord[]
  }

  for (const item of legacyIdx.items) {
    if (item.verificationStatus === 'Reference Only' || item.originalFiles.length === 0) {
      await recordDesignReference({
        id: item.id,
        slug: item.slug,
        name: item.name,
        category: item.category,
        sourceId: item.sourceSlug,
        sourceWebsite: item.sourceWebsite,
        author: item.author,
        referenceUrl: item.sourceUrl,
        externalDemoUrl: item.sourceWebsite,
        designDescription: item.description,
        screenshotOrPreviewNote: item.interactionDetails,
        license: item.license,
        attribution: `${item.author} (${item.sourceWebsite})`,
      })
      continue
    }

    const files = await Promise.all(
      item.originalFiles.map(async (f) => ({
        relativePath: path.basename(f.relativePath),
        targetPath: f.targetPath,
        type: f.type,
        content: await readFile(f.relativePath, 'utf8'),
      }))
    )

    await saveInstallableComponent({
      slug: item.slug,
      name: item.name,
      category: item.category,
      sourceId: item.sourceSlug,
      sourceWebsite: item.sourceWebsite,
      author: item.author,
      sourceUrl: item.sourceUrl,
      distributionMethod:
        item.ingestionType === 'github-repo'
          ? 'github-repo'
          : item.ingestionType === 'npm-package'
          ? 'npm-package'
          : item.ingestionType === 'official-docs'
          ? 'official-docs'
          : item.ingestionType === 'manual-import'
          ? 'manual-import'
          : 'shadcn-registry',
      installCommand: item.installReference,
      framework: item.framework,
      dependencies: item.dependencies,
      registryDependencies: item.registryDependencies,
      interactionDetails: item.interactionDetails,
      license: item.license,
      description: item.description,
      verificationStatus: item.verificationStatus === 'Verified' ? 'Verified' : 'Needs Testing',
      files,
    })

    // Ensure multi-file sibling modules (e.g., engine/, styles.ts, types.ts, CSS modules) are mirrored into catalog/original/
    const srcFolder = path.join(process.cwd(), 'registry', 'original', item.sourceSlug, item.slug)
    const dstFolder = path.join(process.cwd(), 'catalog', 'original', item.sourceSlug, item.slug)
    await cp(srcFolder, dstFolder, { recursive: true, force: true })
  }

  await writeUnifiedCatalogIndex()
  const report = await verifyFullCatalog()
  await writeImportStatusDoc(report)

  console.log('\n=== Structured Catalog & Verifier Summary ===')
  console.log(`Sources: ${report.totalSources}`)
  console.log(`Installables: ${report.totalInstallables} (SHA ok: ${report.shaPassed}, Deps ok: ${report.depsPassed})`)
  console.log(`Design References: ${report.totalReferences}`)
  console.log(`Failures: ${report.failures.length}`)
  if (report.failures.length > 0) {
    console.error(report.failures)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
