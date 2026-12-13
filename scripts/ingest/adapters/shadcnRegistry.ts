import path from 'node:path'
import { checkSourceIngestionPermission, extractDomain } from '../licenseGuard.ts'
import { saveIngestedComponent } from '../storage.ts'
import type { AdapterResult } from '../types.ts'

interface ShadcnRegistryFile {
  path?: string
  target?: string
  type?: string
  content?: string
}

interface ShadcnRegistryItem {
  name: string
  type?: string
  title?: string
  description?: string
  author?: string
  license?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: ShadcnRegistryFile[]
}

interface ShadcnRegistryIndex {
  homepage?: string
  items?: ShadcnRegistryItem[]
}

function parseJsDocTag(content: string, tag: string): string | undefined {
  const re = new RegExp(`@${tag}:?\\s+([^\\n\\r*]+)`, 'i')
  const m = content.match(re)
  return m ? m[1].trim() : undefined
}

async function fetchJsonStrict<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'universal-ui-ingestor/1.0',
      Accept: 'application/json',
    },
  })
  if (res.status === 401 || res.status === 403) {
    throw new Error(`ACCESS_RESTRICTED (${res.status}): Authentication or paywall required at ${url}. Never bypass.`)
  }
  if (!res.ok) {
    throw new Error(`HTTP_${res.status}: Failed to fetch ${url}`)
  }
  return (await res.json()) as T
}

export async function ingestFromShadcnRegistry(options: {
  sourceSlug: string
  url: string
  sourceWebsite?: string
  itemFilter?: string
  limit?: number
  defaultLicense?: string
  cliTemplate?: string
}): Promise<AdapterResult> {
  const website = options.sourceWebsite ?? `https://${extractDomain(options.url)}`
  const result: AdapterResult = {
    sourceSlug: options.sourceSlug,
    ingested: [],
    skipped: [],
  }

  const raw = await fetchJsonStrict<ShadcnRegistryIndex | ShadcnRegistryItem>(options.url)
  const items: ShadcnRegistryItem[] = Array.isArray((raw as ShadcnRegistryIndex).items)
    ? ((raw as ShadcnRegistryIndex).items ?? [])
    : [raw as ShadcnRegistryItem]

  const uiEligible = items.filter((item) => {
    if (!item.name || !item.files || item.files.length === 0) return false
    if (item.name === 'cli') return false
    if (item.type && !['registry:component', 'registry:ui', 'registry:block', 'registry:hook'].includes(item.type)) {
      return false
    }
    return true
  })

  const filtered = options.itemFilter
    ? uiEligible.filter((i) => i.name.toLowerCase() === options.itemFilter!.toLowerCase())
    : uiEligible

  const slice = typeof options.limit === 'number' && options.limit > 0
    ? filtered.slice(0, options.limit)
    : filtered

  for (const item of slice) {
    const filesWithContent = (item.files ?? []).filter(
      (f): f is Required<Pick<ShadcnRegistryFile, 'content'>> & ShadcnRegistryFile => typeof f.content === 'string' && f.content.trim().length > 0
    )
    const firstContent = filesWithContent[0]?.content ?? ''
    if (!firstContent) {
      result.skipped.push({
        slug: item.name,
        reason: 'Registry item files contain no source code content.',
        status: 'Unavailable',
      })
      continue
    }

    const detectedLicense =
      item.license ?? parseJsDocTag(firstContent, 'license') ?? options.defaultLicense
    const detectedAuthor =
      item.author ?? parseJsDocTag(firstContent, 'author') ?? options.sourceSlug

    const perm = checkSourceIngestionPermission({
      sourceWebsite: website,
      license: detectedLicense,
    })

    if (!perm.allowed) {
      result.skipped.push({
        slug: item.name,
        reason: perm.reason,
        status: perm.policyStatus === 'reference-only' || perm.policyStatus === 'commercial-gated'
          ? 'Reference Only'
          : 'Unavailable',
      })
      continue
    }

    const files = filesWithContent.map((f, idx) => {
      const fallbackName = `${item.name}${idx > 0 ? `-${idx}` : ''}.tsx`
      const rel = f.path ? path.basename(f.path) : fallbackName
      return {
        relativePath: rel,
        targetPath: f.target ?? f.path ?? rel,
        type: f.type ?? item.type ?? 'registry:component',
        content: f.content,
      }
    })

    const installCmd = options.cliTemplate
      ? options.cliTemplate.replace('{name}', item.name)
      : `npx shadcn@latest add @${options.sourceSlug}/${item.name}`

    const record = await saveIngestedComponent(
      {
        slug: item.name,
        name: item.title ?? item.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        description: item.description ?? parseJsDocTag(firstContent, 'description'),
        author: detectedAuthor,
        sourceWebsite: website,
        sourceSlug: options.sourceSlug,
        sourceUrl: options.url,
        ingestionType: 'shadcn-registry',
        installReference: installCmd,
        framework: 'React',
        dependencies: item.dependencies ?? [],
        registryDependencies: item.registryDependencies ?? [],
        license: perm.resolvedLicense,
        files,
      },
      'Needs Testing'
    )

    result.ingested.push(record)
  }

  return result
}
