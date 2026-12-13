import { createHash } from 'node:crypto'
import { access, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { readAllCatalogRecords } from '../import-core/index.ts'
import type { InstallableComponentRecord } from '../catalog-schema/index.ts'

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
  const candidates = [rel, `${rel}.ts`, `${rel}.tsx`, path.join(rel, 'index.ts'), path.join(rel, 'index.tsx')]
  for (const c of candidates) {
    if (await exists(c)) return true
  }
  return false
}

async function resolveRelative(fromFile: string, specifier: string): Promise<boolean> {
  const base = path.resolve(path.dirname(fromFile), specifier)
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.css`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')]
  for (const c of candidates) {
    if (await exists(c)) return true
  }
  return false
}

export interface VerificationReport {
  totalInstallables: number
  totalReferences: number
  totalSources: number
  shaPassed: number
  depsPassed: number
  failures: Array<{ id: string; reason: string }>
  installables: InstallableComponentRecord[]
}

export async function verifyFullCatalog(): Promise<VerificationReport> {
  const pkg = JSON.parse(await readFile('package.json', 'utf8')) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }
  const installed = new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
  ])

  const { sources, installables, references } = await readAllCatalogRecords()
  const failures: Array<{ id: string; reason: string }> = []
  let shaPassed = 0
  let depsPassed = 0

  for (const item of installables) {
    if (item.originalFiles.length === 0) {
      failures.push({ id: item.id, reason: 'Installable record has 0 original files.' })
      continue
    }

    let hashOk = true
    let depOk = true

    for (const file of item.originalFiles) {
      if (!(await exists(file.relativePath))) {
        failures.push({ id: item.id, reason: `Missing file ${file.relativePath}` })
        hashOk = false
        continue
      }
      const content = await readFile(file.relativePath, 'utf8')
      const actual = createHash('sha256').update(content, 'utf8').digest('hex')
      if (actual !== file.sha256) {
        failures.push({ id: item.id, reason: `SHA-256 mismatch on ${file.relativePath}` })
        hashOk = false
      }

      const re = /from\s+['"]([^'"]+)['"]/g
      let m: RegExpExecArray | null
      while ((m = re.exec(content)) !== null) {
        const spec = m[1]
        if (spec.startsWith('@/')) {
          if (!(await resolveAlias(spec))) {
            failures.push({ id: item.id, reason: `Unresolved alias ${spec}` })
            depOk = false
          }
        } else if (spec.startsWith('.')) {
          if (!(await resolveRelative(file.relativePath, spec))) {
            failures.push({ id: item.id, reason: `Unresolved relative import ${spec}` })
            depOk = false
          }
        } else if (spec === 'next/link' || spec === 'next/navigation') {
          const shim = spec === 'next/link' ? 'src/lib/next-link-shim.tsx' : 'src/lib/next-navigation-shim.ts'
          if (!(await exists(shim))) {
            failures.push({ id: item.id, reason: `Missing Vite shim ${shim}` })
            depOk = false
          }
        } else {
          const pkgName = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]
          if (!installed.has(pkgName)) {
            failures.push({ id: item.id, reason: `Missing npm package ${pkgName}` })
            depOk = false
          }
        }
      }
    }

    if (hashOk) shaPassed++
    if (depOk) depsPassed++
  }

  return {
    totalInstallables: installables.length,
    totalReferences: references.length,
    totalSources: sources.length,
    shaPassed,
    depsPassed,
    failures,
    installables,
  }
}

export async function writeImportStatusDoc(report: VerificationReport): Promise<void> {
  const { references } = await readAllCatalogRecords()
  const lines: string[] = [
    '# IMPORT-STATUS.md — Catalog Verification & Import Ledger',
    '',
    `**Updated:** ${new Date().toISOString()}`,
    `**Sources Tracked:** ${report.totalSources}`,
    `**Installable Components:** ${report.totalInstallables} (SHA-256 verified: ${report.shaPassed}, Dependencies resolved: ${report.depsPassed})`,
    `**Design References (Reference Only):** ${report.totalReferences}`,
    `**Integrity Failures:** ${report.failures.length}`,
    '',
    '## Installable Components (Original Source Preserved)',
    '',
    '| ID | Name | Bucket | Source | License | Animation | Status |',
    '| :--- | :--- | :--- | :--- | :--- | :--- | :--- |',
  ]

  for (const item of report.installables) {
    lines.push(
      `| \`${item.id}\` | ${item.name} | \`${item.bucket}\` | ${item.sourceId} | ${item.license} | ${item.animationLibrary} | **${item.verificationStatus}** |`
    )
  }

  lines.push('', '## Design References (Never Falsely Labeled as Installable)', '', '| ID | Name | Source Website | License | Status |', '| :--- | :--- | :--- | :--- | :--- |')
  for (const ref of references) {
    lines.push(`| \`${ref.id}\` | ${ref.name} | ${ref.sourceWebsite} | ${ref.license} | **${ref.verificationStatus}** |`)
  }

  await writeFile(path.join(process.cwd(), 'docs', 'IMPORT-STATUS.md'), lines.join('\n') + '\n', 'utf8')
}
