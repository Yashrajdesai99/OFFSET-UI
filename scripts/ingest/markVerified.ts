import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { rebuildCatalogIndex, REGISTRY_CATALOG_DIR } from './storage.ts'
import type { IngestedComponentRecord } from './types.ts'

async function main() {
  const indexPath = path.join(REGISTRY_CATALOG_DIR, 'index.json')
  const index = JSON.parse(await readFile(indexPath, 'utf8')) as {
    items: IngestedComponentRecord[]
  }

  let updated = 0
  for (const item of index.items) {
    if (item.previewAvailable && item.originalFiles.length > 0) {
      item.verificationStatus = 'Verified'
      const itemPath = path.join(REGISTRY_CATALOG_DIR, item.sourceSlug, `${item.slug}.json`)
      await writeFile(itemPath, JSON.stringify(item, null, 2) + '\n', 'utf8')
      updated++
    }
  }

  const rebuilt = await rebuildCatalogIndex()
  console.log(`Marked ${updated} components as Verified. Rebuilt index (${rebuilt.count} total records).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
