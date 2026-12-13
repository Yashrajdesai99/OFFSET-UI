import { checkSourceIngestionPermission, extractDomain } from '../licenseGuard.ts'
import { saveIngestedComponent } from '../storage.ts'
import type { AdapterResult } from '../types.ts'

/**
 * Extracts explicit fenced code blocks (tsx/jsx/ts/css) from official public docs
 * (e.g. raw .mdx/.md documentation pages) when the source license permits ingestion.
 * Never reconstructs code from screenshots or HTML visuals.
 */
export async function ingestFromOfficialDocs(options: {
  sourceSlug: string
  slug: string
  name: string
  docsUrl: string
  license: string
  author?: string
  sourceWebsite?: string
}): Promise<AdapterResult> {
  const website = options.sourceWebsite ?? `https://${extractDomain(options.docsUrl)}`
  const perm = checkSourceIngestionPermission({
    sourceWebsite: website,
    license: options.license,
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
      status: 'Reference Only',
    })
    return result
  }

  const res = await fetch(options.docsUrl, {
    headers: { 'User-Agent': 'universal-ui-ingestor/1.0' },
  })
  if (res.status === 401 || res.status === 403) {
    result.skipped.push({
      slug: options.slug,
      reason: `Access restricted (${res.status}) at ${options.docsUrl}.`,
      status: 'Reference Only',
    })
    return result
  }
  if (!res.ok) {
    result.skipped.push({
      slug: options.slug,
      reason: `Failed to fetch docs (${res.status}).`,
      status: 'Unavailable',
    })
    return result
  }

  const body = await res.text()
  const codeBlockRe = /```(tsx|jsx|ts|css)\b[^\n]*\n([\s\S]*?)```/gi
  const files: Array<{ relativePath: string; targetPath: string; type: string; content: string }> = []
  let idx = 0
  let m: RegExpExecArray | null

  while ((m = codeBlockRe.exec(body)) !== null) {
    const ext = m[1].toLowerCase()
    const content = m[2]
    if (!content.trim()) continue
    files.push({
      relativePath: `${options.slug}${idx > 0 ? `-${idx}` : ''}.${ext}`,
      targetPath: `${options.slug}.${ext}`,
      type: 'registry:component',
      content,
    })
    idx++
  }

  if (files.length === 0) {
    result.skipped.push({
      slug: options.slug,
      reason: 'No explicit fenced tsx/jsx/ts/css code blocks found in official doc page.',
      status: 'Reference Only',
    })
    return result
  }

  const record = await saveIngestedComponent(
    {
      slug: options.slug,
      name: options.name,
      author: options.author ?? options.sourceSlug,
      sourceWebsite: website,
      sourceSlug: options.sourceSlug,
      sourceUrl: options.docsUrl,
      ingestionType: 'official-docs',
      installReference: options.docsUrl,
      framework: 'React',
      license: options.license,
      files,
    },
    'Needs Testing'
  )

  result.ingested.push(record)
  return result
}
