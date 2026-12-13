import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { saveInstallableComponent } from '../import-core/index.ts'
import type { InstallableComponentRecord } from '../catalog-schema/index.ts'

export async function importFromNpmPackage(opts: {
  sourceId: string
  packageName: string
}): Promise<{
  imported: InstallableComponentRecord[]
  skipped: Array<{ name: string; reason: string }>
}> {
  const res = await fetch(`https://registry.npmjs.org/${encodeURIComponent(opts.packageName)}`)
  if (!res.ok) {
    return {
      imported: [],
      skipped: [{ name: opts.packageName, reason: `npm registry returned HTTP ${res.status}` }],
    }
  }

  const meta = (await res.json()) as {
    name: string
    description?: string
    license?: string | { type?: string }
    homepage?: string
    author?: string | { name?: string }
    dependencies?: Record<string, string>
    peerDependencies?: Record<string, string>
    'dist-tags'?: { latest?: string }
  }

  const license = typeof meta.license === 'string' ? meta.license : meta.license?.type ?? 'Unverified'
  if (!['MIT', 'Apache-2.0', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause'].includes(license)) {
    return {
      imported: [],
      skipped: [
        { name: opts.packageName, reason: `License "${license}" is not permissive MIT/Apache/ISC/BSD.` },
      ],
    }
  }

  const nmDir = path.join(process.cwd(), 'node_modules', ...opts.packageName.split('/'))
  const files: Array<{ relativePath: string; targetPath: string; type: string; content: string }> = []
  try {
    const dirEntries = await readdir(nmDir)
    for (const candidate of ['package.json', 'README.md', 'LICENSE']) {
      if (dirEntries.includes(candidate)) {
        files.push({
          relativePath: candidate,
          targetPath: `${opts.packageName}/${candidate}`,
          type: 'registry:package-meta',
          content: await readFile(path.join(nmDir, candidate), 'utf8'),
        })
      }
    }
  } catch {
    files.push({
      relativePath: 'npm-manifest.json',
      targetPath: `${opts.packageName}/npm-manifest.json`,
      type: 'registry:package-meta',
      content: JSON.stringify(
        {
          name: meta.name,
          latest: meta['dist-tags']?.latest ?? 'latest',
          license,
          homepage: meta.homepage,
          dependencies: meta.dependencies ?? {},
        },
        null,
        2
      ),
    })
  }

  const rec = await saveInstallableComponent({
    slug: opts.packageName.replace(/^@/, '').replace(/\//g, '-'),
    name: meta.name,
    description: meta.description ?? `${meta.name} npm package`,
    sourceId: opts.sourceId,
    sourceWebsite: meta.homepage ?? `https://www.npmjs.com/package/${opts.packageName}`,
    author: typeof meta.author === 'string' ? meta.author : meta.author?.name ?? opts.sourceId,
    sourceUrl: `https://www.npmjs.com/package/${opts.packageName}`,
    distributionMethod: 'npm-package',
    installCommand: `npm install ${opts.packageName}`,
    dependencies: [...Object.keys(meta.dependencies ?? {}), ...Object.keys(meta.peerDependencies ?? {})],
    license,
    files,
  })

  return { imported: [rec], skipped: [] }
}
