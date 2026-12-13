import path from 'node:path'
import { saveInstallableComponent } from '../import-core/index.ts'
import type { InstallableComponentRecord } from '../catalog-schema/index.ts'

interface GitHubEntry {
  name: string
  path: string
  type: 'file' | 'dir'
  download_url: string | null
  html_url: string
}

async function detectRepoSpdx(repo: string): Promise<string> {
  const res = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { 'User-Agent': 'universal-ui-github-adapter/1.0' },
  })
  if (!res.ok) throw new Error(`GitHub repo lookup failed (${res.status}) for ${repo}`)
  const data = (await res.json()) as { license?: { spdx_id?: string } }
  return data.license?.spdx_id ?? 'Unverified'
}

export async function importFromGitHubRepo(opts: {
  sourceId: string
  repo: string
  repoPath: string
  ref?: string
  sourceWebsite: string
  author?: string
  filesFilter?: string[]
  limit?: number
}): Promise<{
  imported: InstallableComponentRecord[]
  skipped: Array<{ name: string; reason: string }>
}> {
  const ref = opts.ref ?? 'main'
  const spdx = await detectRepoSpdx(opts.repo)
  if (!['MIT', 'Apache-2.0', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause'].includes(spdx)) {
    return {
      imported: [],
      skipped: [
        {
          name: opts.repoPath,
          reason: `GitHub repo ${opts.repo} license "${spdx}" is not verified permissive (MIT/Apache/ISC/BSD).`,
        },
      ],
    }
  }

  const cleanPath = opts.repoPath.replace(/^\/+|\/+$/g, '')
  const apiRes = await fetch(
    `https://api.github.com/repos/${opts.repo}/contents/${cleanPath}?ref=${encodeURIComponent(ref)}`,
    { headers: { 'User-Agent': 'universal-ui-github-adapter/1.0' } }
  )
  if (!apiRes.ok) {
    throw new Error(`GitHub contents HTTP ${apiRes.status} for ${opts.repo}/${cleanPath}`)
  }

  const raw = (await apiRes.json()) as GitHubEntry | GitHubEntry[]
  let entries = (Array.isArray(raw) ? raw : [raw]).filter(
    (e) =>
      e.type === 'file' &&
      e.download_url &&
      /\.(tsx|jsx|ts|css)$/i.test(e.name) &&
      !/\.test\.|\.stories\./i.test(e.name)
  )

  if (opts.filesFilter && opts.filesFilter.length > 0) {
    const wanted = new Set(opts.filesFilter.map((f) => f.toLowerCase()))
    entries = entries.filter(
      (e) =>
        wanted.has(e.name.toLowerCase()) ||
        wanted.has(e.name.replace(/\.(tsx|jsx|ts|css)$/i, '').toLowerCase())
    )
  }

  if (typeof opts.limit === 'number' && opts.limit > 0) {
    entries = entries.slice(0, opts.limit)
  }

  const imported: InstallableComponentRecord[] = []
  for (const entry of entries) {
    if (!entry.download_url) continue
    const txtRes = await fetch(entry.download_url)
    if (!txtRes.ok) continue
    const content = await txtRes.text()
    const slug = entry.name.replace(/\.(tsx|jsx|ts|css)$/i, '')

    const rec = await saveInstallableComponent({
      slug,
      name: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      description: `${slug} imported verbatim from ${opts.repo}/${entry.path}.`,
      sourceId: opts.sourceId,
      sourceWebsite: opts.sourceWebsite,
      author: opts.author ?? opts.repo.split('/')[0],
      sourceUrl: entry.html_url,
      distributionMethod: 'github-repo',
      installCommand: `github:${opts.repo}/${entry.path}`,
      license: spdx,
      files: [
        {
          relativePath: path.basename(entry.name),
          targetPath: entry.path,
          type: 'registry:component',
          content,
        },
      ],
    })
    imported.push(rec)
  }

  return { imported, skipped: [] }
}
