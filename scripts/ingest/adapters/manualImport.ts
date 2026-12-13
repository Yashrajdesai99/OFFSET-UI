import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { checkSourceIngestionPermission } from '../licenseGuard.ts'
import { saveIngestedComponent } from '../storage.ts'
import type { AdapterResult, IngestedComponentRecord } from '../types.ts'

export async function ingestManualSource(options: {
  sourceSlug: string
  slug: string
  name: string
  filePaths: string[]
  sourceWebsite: string
  sourceUrl: string
  author: string
  license: string
  category?: string
  description?: string
  installReference?: string
  framework?: IngestedComponentRecord['framework']
}): Promise<AdapterResult> {
  const perm = checkSourceIngestionPermission({
    sourceWebsite: options.sourceWebsite,
    license: options.license,
    isManualAuthorized: true,
  })

  const result: AdapterResult = {
    sourceSlug: options.sourceSlug,
    ingested: [],
    skipped: [],
  }

  if (!perm.allowed) {
    result.skipped.push({
      slug: options.slug,
      reason: perm.reason,
      status: 'Unavailable',
    })
    return result
  }

  const files: Array<{ relativePath: string; targetPath: string; type: string; content: string }> = []
  for (const fp of options.filePaths) {
    const abs = path.isAbsolute(fp) ? fp : path.join(process.cwd(), fp)
    const info = await stat(abs)
    if (!info.isFile()) continue
    const content = await readFile(abs, 'utf8')
    files.push({
      relativePath: path.basename(abs),
      targetPath: fp.replace(/\\/g, '/'),
      type: 'registry:component',
      content,
    })
  }

  if (files.length === 0) {
    result.skipped.push({
      slug: options.slug,
      reason: 'No valid local source files found for manual import.',
      status: 'Unavailable',
    })
    return result
  }

  const record = await saveIngestedComponent(
    {
      slug: options.slug,
      name: options.name,
      category: options.category,
      description: options.description,
      author: options.author,
      sourceWebsite: options.sourceWebsite,
      sourceSlug: options.sourceSlug,
      sourceUrl: options.sourceUrl,
      ingestionType: 'manual-import',
      installReference: options.installReference ?? options.sourceUrl,
      framework: options.framework ?? 'React',
      license: options.license,
      files,
    },
    'Needs Testing'
  )

  result.ingested.push(record)
  return result
}
