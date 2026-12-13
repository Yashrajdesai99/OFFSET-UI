import path from 'node:path'
import { checkSourceIngestionPermission } from '../licenseGuard.ts'
import { saveIngestedComponent } from '../storage.ts'
import type { AdapterResult } from '../types.ts'

interface GitHubContentItem {
  name: string
  path: string
  type: 'file' | 'dir'
  download_url: string | null
  html_url: string
}

async function fetchGitHubJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'universal-ui-ingestor/1.0',
      Accept: 'application/vnd.github+json',
    },
  })
  if (res.status === 401 || res.status === 403) {
    throw new Error(`GITHUB_RESTRICTED (${res.status}): ${url}`)
  }
  if (!res.ok) {
    throw new Error(`GITHUB_HTTP_${res.status}: ${url}`)
  }
  return (await res.json()) as T
}

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'universal-ui-ingestor/1.0' },
  })
  if (!res.ok) {
    throw new Error(`HTTP_${res.status}: Failed to download raw file ${url}`)
  }
  return await res.text()
}

async function detectRepoLicense(repo: string, ref: string, targetPath: string): Promise<string> {
  // Check subdirectory license first (important for monorepos like cosscom/coss apps/ui/LICENSE)
  const parts = targetPath.replace(/^\/+|\/+$/g, '').split('/')
  const candidates: string[] = []
  for (let i = parts.length; i >= 1; i--) {
    candidates.push(`${parts.slice(0, i).join('/')}/LICENSE`)
  }
  candidates.push('LICENSE', 'LICENSE.md')

  for (const cand of candidates) {
    const rawUrl = `https://raw.githubusercontent.com/${repo}/${ref}/${cand}`
    try {
      const txt = await fetchText(rawUrl)
      if (/MIT License|Permission is hereby granted, free of charge/i.test(txt)) return 'MIT'
      if (/Apache License\s*Version 2\.0/i.test(txt)) return 'Apache-2.0'
      if (/Commons Clause/i.test(txt)) return 'MIT + Commons Clause'
      if (/GNU AFFERO GENERAL PUBLIC LICENSE/i.test(txt)) return 'AGPL-3.0'
      return 'Custom / Inspect LICENSE'
    } catch {
      // try next candidate
    }
  }
  return 'Unverified'
}

export async function ingestFromGitHubRepo(options: {
  sourceSlug: string
  repo: string
  repoPath: string
  ref?: string
  sourceWebsite: string
  author?: string
  filesFilter?: string[]
  limit?: number
}): Promise<AdapterResult> {
  const ref = options.ref ?? 'main'
  const cleanPath = options.repoPath.replace(/^\/+|\/+$/g, '')
  const detectedLicense = await detectRepoLicense(options.repo, ref, cleanPath)

  const perm = checkSourceIngestionPermission({
    sourceWebsite: options.sourceWebsite,
    license: detectedLicense,
    repoPath: cleanPath,
  })

  const result: AdapterResult = {
    sourceSlug: options.sourceSlug,
    ingested: [],
    skipped: [],
  }

  if (!perm.allowed) {
    result.skipped.push({
      slug: path.basename(cleanPath),
      reason: perm.reason,
      status: 'Unavailable',
    })
    return result
  }

  const apiUrl = `https://api.github.com/repos/${options.repo}/contents/${cleanPath}?ref=${encodeURIComponent(ref)}`
  const listing = await fetchGitHubJson<GitHubContentItem | GitHubContentItem[]>(apiUrl)
  const entries = Array.isArray(listing) ? listing : [listing]
  let codeFiles = entries.filter(
    (e) => e.type === 'file' && e.download_url && /\.(tsx|jsx|ts|css)$/i.test(e.name) && !/\.test\.|\.stories\./i.test(e.name)
  )

  if (options.filesFilter && options.filesFilter.length > 0) {
    const wanted = new Set(options.filesFilter.map((f) => f.toLowerCase()))
    codeFiles = codeFiles.filter((e) => wanted.has(e.name.toLowerCase()) || wanted.has(e.name.replace(/\.(tsx|jsx|ts|css)$/i, '').toLowerCase()))
  }

  const slice = typeof options.limit === 'number' && options.limit > 0
    ? codeFiles.slice(0, options.limit)
    : codeFiles

  for (const item of slice) {
    if (!item.download_url) continue
    const content = await fetchText(item.download_url)
    const slug = item.name.replace(/\.(tsx|jsx|ts|css)$/i, '')
    const record = await saveIngestedComponent(
      {
        slug,
        name: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        author: options.author ?? options.repo.split('/')[0],
        sourceWebsite: options.sourceWebsite,
        sourceSlug: options.sourceSlug,
        sourceUrl: item.html_url,
        ingestionType: 'github-repo',
        installReference: `github:${options.repo}/${item.path}`,
        framework: 'React',
        license: detectedLicense,
        files: [
          {
            relativePath: item.name,
            targetPath: item.path,
            type: 'registry:component',
            content,
          },
        ],
      },
      'Needs Testing'
    )
    result.ingested.push(record)
  }

  return result
}
