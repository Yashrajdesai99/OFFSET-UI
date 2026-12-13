import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { rebuildCatalogIndex, REGISTRY_CATALOG_DIR, REGISTRY_ORIGINAL_DIR } from './storage.ts'

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { 'User-Agent': 'universal-ui-ingestor/1.0' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  return (await res.json()) as T
}

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, { headers: { 'User-Agent': 'universal-ui-ingestor/1.0' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  return await res.text()
}

async function installGitHubPackageTree(
  repo: string,
  srcPrefix: string,
  destBase: string
) {
  async function walk(apiPath: string) {
    const entries = await fetchJson<
      Array<{ type: string; path: string; download_url: string | null }>
    >(`https://api.github.com/repos/${repo}/contents/${apiPath}`)
    for (const entry of entries) {
      if (entry.type === 'dir') {
        await walk(entry.path)
      } else if (entry.type === 'file' && entry.download_url) {
        const rel = entry.path.slice(srcPrefix.length).replace(/^\/+/, '')
        const dest = path.join(destBase, rel)
        await mkdir(path.dirname(dest), { recursive: true })
        await writeFile(dest, await fetchText(entry.download_url), 'utf8')
        console.log(`  + ${path.relative(process.cwd(), dest).replace(/\\/g, '/')}`)
      }
    }
  }
  await walk(srcPrefix)
}

async function main() {
  // Remove stray sub-file catalog records created by flat directory scan
  for (const f of ['index.json', 'pulsedriver.json', 'styles.json', 'types.json']) {
    await rm(path.join(REGISTRY_CATALOG_DIR, 'border-beam', f), { force: true })
  }
  for (const d of ['index', 'pulsedriver', 'styles', 'types']) {
    await rm(path.join(REGISTRY_ORIGINAL_DIR, 'border-beam', d), { recursive: true, force: true })
  }

  for (const f of ['gravity.json', 'index.json', 'presets.json', 'theme.json', 'types.json']) {
    await rm(path.join(REGISTRY_CATALOG_DIR, 'thinking-orbs', f), { force: true })
  }
  for (const d of ['gravity', 'index', 'presets', 'theme', 'types']) {
    await rm(path.join(REGISTRY_ORIGINAL_DIR, 'thinking-orbs', d), { recursive: true, force: true })
  }

  console.log('Installing full MIT tree for BorderBeam...')
  await installGitHubPackageTree(
    'Jakubantalik/Libraries.dev',
    'packages/border-beam/src',
    path.join(REGISTRY_ORIGINAL_DIR, 'border-beam', 'borderbeam')
  )

  console.log('Installing full MIT tree for ThinkingOrb...')
  await installGitHubPackageTree(
    'Jakubantalik/Libraries.dev',
    'packages/thinking-orbs/src',
    path.join(REGISTRY_ORIGINAL_DIR, 'thinking-orbs', 'thinkingorb')
  )

  const idx = await rebuildCatalogIndex()
  console.log(`Rebuilt catalog index: ${idx.count} total records`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
