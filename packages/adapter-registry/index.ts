import path from 'node:path'
import { loadLocalEnvVars, saveInstallableComponent } from '../import-core/index.ts'
import type { InstallableComponentRecord } from '../catalog-schema/index.ts'

export interface RegistryAdapterOptions {
  sourceId: string
  sourceWebsite: string
  registryUrl: string
  itemName?: string
  limit?: number
  license: string
  authEnvVar?: string
  cliTemplate?: string
  redistributionAllowed: boolean
}

interface ShadcnFile {
  path?: string
  target?: string
  type?: string
  content?: string
}

interface ShadcnItem {
  name: string
  type?: string
  title?: string
  description?: string
  author?: string
  license?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: ShadcnFile[]
}

export async function importFromShadcnRegistry(opts: RegistryAdapterOptions): Promise<{
  imported: InstallableComponentRecord[]
  skipped: Array<{ name: string; reason: string }>
}> {
  if (!opts.redistributionAllowed) {
    return {
      imported: [],
      skipped: [
        {
          name: opts.itemName ?? opts.sourceId,
          reason: `Redistribution disabled by policy for ${opts.sourceWebsite} (${opts.license}). Record as design-reference or install directly into end-app via user CLI.`,
        },
      ],
    }
  }

  const headers: Record<string, string> = {
    'User-Agent': 'universal-ui-registry-adapter/1.0',
    Accept: 'application/json',
  }

  if (opts.authEnvVar) {
    const env = loadLocalEnvVars()
    const token = env[opts.authEnvVar]
    if (!token) {
      return {
        imported: [],
        skipped: [
          {
            name: opts.itemName ?? opts.sourceId,
            reason: `Authentication token env var ${opts.authEnvVar} is not set. Never bypass auth.`,
          },
        ],
      }
    }
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(opts.registryUrl, { headers })
  if (res.status === 401 || res.status === 403) {
    return {
      imported: [],
      skipped: [
        {
          name: opts.itemName ?? opts.sourceId,
          reason: `HTTP ${res.status} Unauthorized/Forbidden from ${opts.registryUrl}. Check ${opts.authEnvVar ?? 'credentials'}.`,
        },
      ],
    }
  }
  if (!res.ok) {
    throw new Error(`Registry HTTP ${res.status} at ${opts.registryUrl}`)
  }

  const payload = (await res.json()) as { items?: ShadcnItem[] } | ShadcnItem
  const allItems = Array.isArray((payload as { items?: ShadcnItem[] }).items)
    ? (payload as { items: ShadcnItem[] }).items
    : [payload as ShadcnItem]

  const uiItems = allItems.filter(
    (item) =>
      item.name &&
      item.name !== 'cli' &&
      item.name !== 'index' &&
      Array.isArray(item.files) &&
      item.files.some((f) => typeof f.content === 'string' && f.content.trim().length > 0) &&
      (!item.type ||
        ['registry:component', 'registry:ui', 'registry:block', 'registry:hook'].includes(item.type))
  )

  const filtered = opts.itemName
    ? uiItems.filter((i) => i.name.toLowerCase() === opts.itemName!.toLowerCase())
    : uiItems

  const slice = typeof opts.limit === 'number' && opts.limit > 0 ? filtered.slice(0, opts.limit) : filtered

  const imported: InstallableComponentRecord[] = []
  const skipped: Array<{ name: string; reason: string }> = []

  for (const item of slice) {
    const files = (item.files ?? [])
      .filter((f): f is Required<Pick<ShadcnFile, 'content'>> & ShadcnFile => typeof f.content === 'string' && f.content.trim().length > 0)
      .map((f, idx) => {
        const fallback = `${item.name}${idx > 0 ? `-${idx}` : ''}.tsx`
        return {
          relativePath: f.path ? path.basename(f.path) : fallback,
          targetPath: f.target ?? f.path ?? fallback,
          type: f.type ?? item.type ?? 'registry:component',
          content: f.content,
        }
      })

    if (files.length === 0) {
      skipped.push({ name: item.name, reason: 'No inline file content in registry payload.' })
      continue
    }

    const record = await saveInstallableComponent({
      slug: item.name,
      name: item.title ?? item.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      description: item.description ?? `${item.name} imported verbatim from ${opts.sourceWebsite}.`,
      sourceId: opts.sourceId,
      sourceWebsite: opts.sourceWebsite,
      author: item.author ?? opts.sourceId,
      sourceUrl: opts.registryUrl,
      distributionMethod: opts.authEnvVar ? 'private-shadcn-registry' : 'shadcn-registry',
      installCommand: opts.cliTemplate
        ? opts.cliTemplate.replace('{name}', item.name)
        : `npx shadcn@latest add @${opts.sourceId}/${item.name}`,
      dependencies: item.dependencies ?? [],
      registryDependencies: item.registryDependencies ?? [],
      license: item.license ?? opts.license,
      files,
    })
    imported.push(record)
  }

  return { imported, skipped }
}
