import { readFile } from 'node:fs/promises'
import type { IngestedComponentRecord } from './types.ts'

async function main() {
  const raw = await readFile('registry/catalog/index.json', 'utf8')
  const index = JSON.parse(raw) as { items: IngestedComponentRecord[] }
  const npmDeps = new Set<string>()
  const aliasImports = new Set<string>()
  const relativeImports = new Set<string>()

  for (const item of index.items) {
    for (const f of item.originalFiles) {
      const code = await readFile(f.relativePath, 'utf8')
      const re = /from\s+['"]([^'"]+)['"]/g
      let m: RegExpExecArray | null
      while ((m = re.exec(code)) !== null) {
        const spec = m[1]
        if (spec.startsWith('@/')) aliasImports.add(`${item.id} -> ${spec}`)
        else if (spec.startsWith('.')) relativeImports.add(`${item.id} -> ${spec}`)
        else {
          const pkg = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]
          npmDeps.add(pkg)
        }
      }
    }
  }

  console.log('=== NPM PACKAGES IMPORTED ===')
  console.log([...npmDeps].sort().join('\n'))
  console.log('\n=== @/ ALIAS IMPORTS ===')
  console.log([...aliasImports].sort().join('\n'))
  console.log('\n=== RELATIVE IMPORTS ===')
  console.log([...relativeImports].sort().join('\n'))
}

main()
