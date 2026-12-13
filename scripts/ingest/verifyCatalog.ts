import { createHash } from 'node:crypto'
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import type { IngestedComponentRecord } from './types.ts'

async function exists(p: string): Promise<boolean> {
  try {
    await access(p)
    return true
  } catch {
    return false
  }
}

async function resolveAlias(specifier: string): Promise<boolean> {
  const rel = specifier.replace(/^@\//, 'src/')
  const candidates = [
    rel,
    `${rel}.ts`,
    `${rel}.tsx`,
    `${rel}.js`,
    `${rel}.jsx`,
    path.join(rel, 'index.ts'),
    path.join(rel, 'index.tsx'),
  ]
  for (const c of candidates) {
    if (await exists(c)) return true
  }
  return false
}

async function resolveRelative(fromFile: string, specifier: string): Promise<boolean> {
  const base = path.resolve(path.dirname(fromFile), specifier)
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.js`,
    `${base}.jsx`,
    `${base}.css`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ]
  for (const c of candidates) {
    if (await exists(c)) return true
  }
  return false
}

async function main() {
  const pkg = JSON.parse(await readFile('package.json', 'utf8')) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }
  const installedPkgs = new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
  ])

  const previewReg = await readFile('src/components/preview/originalPreviewRegistry.tsx', 'utf8')
  const index = JSON.parse(await readFile('registry/catalog/index.json', 'utf8')) as {
    items: IngestedComponentRecord[]
  }

  let shaOk = 0
  let depsOk = 0
  let failures = 0

  for (const item of index.items) {
    if (item.verificationStatus === 'Reference Only') {
      if (item.originalFiles.length > 0 || item.previewAvailable) {
        console.error(`[FAIL] Reference Only item ${item.id} has originalFiles or previewAvailable=true`)
        failures++
      }
      continue
    }

    if (item.originalFiles.length === 0) {
      console.error(`[FAIL] ${item.id} has no originalFiles`)
      failures++
      continue
    }

    if (!previewReg.includes(`case '${item.id}':`)) {
      console.error(`[FAIL] ${item.id} missing preview host in originalPreviewRegistry.tsx`)
      failures++
    }

    let itemHashPass = true
    let itemDepsPass = true

    for (const f of item.originalFiles) {
      if (!(await exists(f.relativePath))) {
        console.error(`[FAIL] Missing original file: ${f.relativePath}`)
        itemHashPass = false
        failures++
        continue
      }

      const content = await readFile(f.relativePath, 'utf8')
      const actualSha = createHash('sha256').update(content, 'utf8').digest('hex')
      if (actualSha !== f.sha256) {
        console.error(`[FAIL] SHA-256 mismatch on ${f.relativePath}`)
        itemHashPass = false
        failures++
      }

      const re = /from\s+['"]([^'"]+)['"]/g
      let m: RegExpExecArray | null
      while ((m = re.exec(content)) !== null) {
        const spec = m[1]
        if (spec.startsWith('@/')) {
          if (!(await resolveAlias(spec))) {
            console.error(`[FAIL] Unresolved alias ${spec} in ${f.relativePath}`)
            itemDepsPass = false
            failures++
          }
        } else if (spec.startsWith('.')) {
          if (!(await resolveRelative(f.relativePath, spec))) {
            console.error(`[FAIL] Unresolved relative ${spec} in ${f.relativePath}`)
            itemDepsPass = false
            failures++
          }
        } else {
          if (spec === 'next/link' || spec === 'next/navigation') {
            const shimPath =
              spec === 'next/link' ? 'src/lib/next-link-shim.tsx' : 'src/lib/next-navigation-shim.ts'
            if (!(await exists(shimPath))) {
              console.error(`[FAIL] Missing Vite shim ${shimPath} for ${item.id}`)
              itemDepsPass = false
              failures++
            }
            continue
          }
          const pkgName = spec.startsWith('@')
            ? spec.split('/').slice(0, 2).join('/')
            : spec.split('/')[0]
          if (!installedPkgs.has(pkgName)) {
            console.error(`[FAIL] Missing npm dependency "${pkgName}" in package.json for ${item.id}`)
            itemDepsPass = false
            failures++
          }
        }
      }
    }

    if (itemHashPass) shaOk++
    if (itemDepsPass) depsOk++
  }

  console.log(`\n=== Catalog Static Verification ===`)
  console.log(`Total records: ${index.items.length}`)
  console.log(`Source SHA-256 verified: ${shaOk}`)
  console.log(`Dependencies & imports resolved: ${depsOk}`)
  console.log(`Failures: ${failures}`)

  if (failures > 0) process.exit(1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
