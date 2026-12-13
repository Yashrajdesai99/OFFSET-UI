import { ingestFromGitHubRepo } from './adapters/githubRepo.ts'
import { ingestManualSource } from './adapters/manualImport.ts'
import { ingestFromNpmPackage } from './adapters/npmPackage.ts'
import { ingestFromOfficialDocs } from './adapters/officialDocs.ts'
import { ingestFromShadcnRegistry } from './adapters/shadcnRegistry.ts'
import { rebuildCatalogIndex } from './storage.ts'
import type { AdapterResult } from './types.ts'

function parseArgs(argv: string[]): { command: string; flags: Record<string, string> } {
  const [command = 'help', ...rest] = argv
  const flags: Record<string, string> = {}
  for (let i = 0; i < rest.length; i++) {
    const token = rest[i]
    if (token.startsWith('--')) {
      const key = token.slice(2)
      const val = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : 'true'
      flags[key] = val
    }
  }
  return { command, flags }
}

function printSummary(res: AdapterResult) {
  console.log(`\n[ingest:${res.sourceSlug}] Ingested: ${res.ingested.length}, Skipped: ${res.skipped.length}`)
  for (const item of res.ingested) {
    console.log(`  + ${item.id} (${item.license}, ${item.verificationStatus}) -> ${item.originalFiles.map((f) => f.relativePath).join(', ')}`)
  }
  for (const skip of res.skipped) {
    console.log(`  - ${skip.slug} [${skip.status}]: ${skip.reason}`)
  }
}

async function main() {
  const { command, flags } = parseArgs(process.argv.slice(2))

  if (command === 'shadcn') {
    if (!flags.source || !flags.url) {
      throw new Error('Usage: ingest shadcn --source <slug> --url <registry-url> [--item <name>] [--limit <n>] [--website <url>] [--license <MIT>]')
    }
    const res = await ingestFromShadcnRegistry({
      sourceSlug: flags.source,
      url: flags.url,
      sourceWebsite: flags.website,
      itemFilter: flags.item,
      limit: flags.limit ? Number(flags.limit) : undefined,
      defaultLicense: flags.license,
      cliTemplate: flags.cli,
    })
    printSummary(res)
    const idx = await rebuildCatalogIndex()
    console.log(`Catalog index updated: ${idx.count} total components (${idx.indexPath})`)
    return
  }

  if (command === 'github') {
    if (!flags.source || !flags.repo || !flags.path || !flags.website) {
      throw new Error('Usage: ingest github --source <slug> --repo <owner/repo> --path <dir-or-file> --website <url> [--ref main] [--limit <n>]')
    }
    const res = await ingestFromGitHubRepo({
      sourceSlug: flags.source,
      repo: flags.repo,
      repoPath: flags.path,
      ref: flags.ref,
      sourceWebsite: flags.website,
      author: flags.author,
      filesFilter: flags.files ? flags.files.split(',').map((s) => s.trim()) : undefined,
      limit: flags.limit ? Number(flags.limit) : undefined,
    })
    printSummary(res)
    const idx = await rebuildCatalogIndex()
    console.log(`Catalog index updated: ${idx.count} total components (${idx.indexPath})`)
    return
  }

  if (command === 'npm') {
    if (!flags.source || !flags.package) {
      throw new Error('Usage: ingest npm --source <slug> --package <pkg-name>')
    }
    const res = await ingestFromNpmPackage({
      sourceSlug: flags.source,
      packageName: flags.package,
    })
    printSummary(res)
    const idx = await rebuildCatalogIndex()
    console.log(`Catalog index updated: ${idx.count} total components (${idx.indexPath})`)
    return
  }

  if (command === 'docs') {
    if (!flags.source || !flags.slug || !flags.name || !flags.url || !flags.license) {
      throw new Error('Usage: ingest docs --source <slug> --slug <item> --name "<Name>" --url <docs-url> --license <MIT>')
    }
    const res = await ingestFromOfficialDocs({
      sourceSlug: flags.source,
      slug: flags.slug,
      name: flags.name,
      docsUrl: flags.url,
      license: flags.license,
      author: flags.author,
      sourceWebsite: flags.website,
    })
    printSummary(res)
    const idx = await rebuildCatalogIndex()
    console.log(`Catalog index updated: ${idx.count} total components (${idx.indexPath})`)
    return
  }

  if (command === 'manual') {
    if (!flags.source || !flags.slug || !flags.name || !flags.file || !flags.website || !flags.url || !flags.author || !flags.license) {
      throw new Error('Usage: ingest manual --source <slug> --slug <item> --name "<Name>" --file <path1,path2> --website <url> --url <source-url> --author "<Author>" --license <license>')
    }
    const res = await ingestManualSource({
      sourceSlug: flags.source,
      slug: flags.slug,
      name: flags.name,
      filePaths: flags.file.split(',').map((s) => s.trim()),
      sourceWebsite: flags.website,
      sourceUrl: flags.url,
      author: flags.author,
      license: flags.license,
      category: flags.category,
      description: flags.description,
      installReference: flags.install,
    })
    printSummary(res)
    const idx = await rebuildCatalogIndex()
    console.log(`Catalog index updated: ${idx.count} total components (${idx.indexPath})`)
    return
  }

  if (command === 'rebuild-index') {
    const idx = await rebuildCatalogIndex()
    console.log(`Catalog index rebuilt: ${idx.count} total components (${idx.indexPath})`)
    return
  }

  console.log(`Universal UI Component Ingestion Engine (Phase 2)

Commands:
  shadcn         Import from official shadcn-compatible registry JSON
  github         Import from public GitHub repo (verifies LICENSE automatically)
  npm            Inspect & import permitted MIT/Apache npm package metadata/files
  docs           Extract explicit fenced TSX/CSS blocks from permitted official docs
  manual         Authorized local source import (preserves SHA-256 & attribution)
  rebuild-index  Rebuild registry/catalog/index.json
`)
}

main().catch((err) => {
  console.error('Ingestion failed:', err instanceof Error ? err.message : err)
  process.exit(1)
})
