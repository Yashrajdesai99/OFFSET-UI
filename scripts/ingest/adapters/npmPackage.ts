import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { checkSourceIngestionPermission } from '../licenseGuard.ts'
import { saveIngestedComponent } from '../storage.ts'
import type { AdapterResult } from '../types.ts'

interface NpmPackageMetadata {
  name: string
  description?: string
  license?: string | { type?: string }
  homepage?: string
  author?: string | { name?: string }
  repository?: string | { url?: string }
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  'dist-tags'?: { latest?: string }
}

export async function ingestFromNpmPackage(options: {
  sourceSlug: string
  packageName: string
  localNodeModulesRoot?: string
}): Promise<AdapterResult> {
  const result: AdapterResult = {
    sourceSlug: options.sourceSlug,
    ingested: [],
    skipped: [],
  }

  const res = await fetch(`https://registry.npmjs.org/${encodeURIComponent(options.packageName)}`, {
    headers: { Accept: 'application/json' },
  })
  if (res.status === 401 || res.status === 403 || res.status === 404) {
    result.skipped.push({
      slug: options.packageName,
      reason: `npm package lookup returned HTTP ${res.status}.`,
      status: 'Unavailable',
    })
    return result
  }

  const meta = (await res.json()) as NpmPackageMetadata
  const licenseStr = typeof meta.license === 'string' ? meta.license : meta.license?.type ?? 'Unverified'
  const website = meta.homepage ?? `https://www.npmjs.com/package/${options.packageName}`
  const authorName = typeof meta.author === 'string' ? meta.author : meta.author?.name ?? options.sourceSlug

  const perm = checkSourceIngestionPermission({
    sourceWebsite: website,
    license: licenseStr,
  })

  if (!perm.allowed) {
    result.skipped.push({
      slug: options.packageName,
      reason: perm.reason,
      status: 'Unavailable',
    })
    return result
  }

  const latest = meta['dist-tags']?.latest ?? 'latest'
  const files: Array<{ relativePath: string; targetPath: string; type: string; content: string }> = []

  // If the package is already installed locally in node_modules, preserve its public entrypoint/types verbatim
  const nmBase = options.localNodeModulesRoot ?? path.join(process.cwd(), 'node_modules')
  const pkgDir = path.join(nmBase, ...options.packageName.split('/'))
  try {
    const pkgFiles = await readdir(pkgDir)
    for (const candidate of ['package.json', 'README.md', 'LICENSE', 'LICENSE.md']) {
      if (pkgFiles.includes(candidate)) {
        const content = await readFile(path.join(pkgDir, candidate), 'utf8')
        files.push({
          relativePath: candidate,
          targetPath: `${options.packageName}/${candidate}`,
          type: 'registry:package-meta',
          content,
        })
      }
    }
  } catch {
    // Package not installed locally; store verified registry manifest metadata only
  }

  if (files.length === 0) {
    files.push({
      relativePath: 'npm-manifest.json',
      targetPath: `${options.packageName}/npm-manifest.json`,
      type: 'registry:package-meta',
      content: JSON.stringify(
        {
          name: meta.name,
          version: latest,
          license: licenseStr,
          homepage: website,
          repository: meta.repository,
          dependencies: meta.dependencies ?? {},
          peerDependencies: meta.peerDependencies ?? {},
        },
        null,
        2
      ),
    })
  }

  const deps = [
    ...Object.keys(meta.dependencies ?? {}),
    ...Object.keys(meta.peerDependencies ?? {}),
  ]

  const record = await saveIngestedComponent(
    {
      slug: options.packageName.replace(/^@/, '').replace(/\//g, '-'),
      name: meta.name,
      description: meta.description,
      author: authorName,
      sourceWebsite: website,
      sourceSlug: options.sourceSlug,
      sourceUrl: `https://www.npmjs.com/package/${options.packageName}`,
      ingestionType: 'npm-package',
      installReference: `npm install ${options.packageName}`,
      framework: 'React',
      dependencies: deps,
      license: licenseStr,
      files,
    },
    'Needs Testing'
  )

  result.ingested.push(record)
  return result
}
