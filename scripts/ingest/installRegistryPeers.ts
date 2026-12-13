import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

async function fetchJson(url: string) {
  const res = await fetch(url, { headers: { 'User-Agent': 'universal-ui-ingestor/1.0' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  return await res.json()
}

async function fetchText(url: string) {
  const res = await fetch(url, { headers: { 'User-Agent': 'universal-ui-ingestor/1.0' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  return await res.text()
}

async function writeTarget(targetRel: string, content: string) {
  const clean = targetRel.replace(/^\/+/, '')
  const dest = path.join(process.cwd(), 'src', clean)
  await mkdir(path.dirname(dest), { recursive: true })
  await writeFile(dest, content, 'utf8')
  console.log(`  + src/${clean}`)
}

async function installSmoothUIPeers() {
  console.log('Installing SmoothUI MIT registry peer dependencies...')
  for (const name of ['smooth-button', 'shared', 'data', 'lib', 'field', 'input']) {
    const item = (await fetchJson(`https://smoothui.dev/r/${name}.json`)) as {
      files?: Array<{ target?: string; path?: string; content?: string }>
    }
    for (const f of item.files ?? []) {
      if (!f.content) continue
      const target = f.target ?? f.path
      if (!target) continue
      await writeTarget(target, f.content)
    }
  }
}

async function installKokonutUIPeers() {
  console.log('Installing Kokonut UI MIT shadcn UI primitives & hooks...')
  const rawFiles: Array<{ url: string; target: string }> = [
    {
      url: 'https://raw.githubusercontent.com/kokonut-labs/kokonutui/main/components/ui/button.tsx',
      target: 'components/ui/button.tsx',
    },
    {
      url: 'https://raw.githubusercontent.com/kokonut-labs/kokonutui/main/components/ui/textarea.tsx',
      target: 'components/ui/textarea.tsx',
    },
    {
      url: 'https://raw.githubusercontent.com/kokonut-labs/kokonutui/main/hooks/use-auto-resize-textarea.ts',
      target: 'hooks/use-auto-resize-textarea.ts',
    },
  ]
  for (const rf of rawFiles) {
    const content = await fetchText(rf.url)
    await writeTarget(rf.target, content)
  }
}

async function installMetalFxTree() {
  console.log('Installing Jakubantalik/metal-fx MIT engine files...')
  async function walk(apiPath: string) {
    const res = (await fetchJson(
      `https://api.github.com/repos/Jakubantalik/metal-fx/contents/${apiPath}`
    )) as Array<{ type: string; path: string; download_url: string | null }>
    for (const entry of res) {
      if (entry.type === 'dir') {
        await walk(entry.path)
      } else if (entry.type === 'file' && entry.download_url) {
        const relInsideSrc = entry.path.replace(/^src\//, '')
        const dest = path.join(process.cwd(), 'registry', 'original', 'metal-fx', 'metalfx', relInsideSrc)
        await mkdir(path.dirname(dest), { recursive: true })
        await writeFile(dest, await fetchText(entry.download_url), 'utf8')
        console.log(`  + registry/original/metal-fx/metalfx/${relInsideSrc}`)
      }
    }
  }
  await walk('src')
}

async function main() {
  await installSmoothUIPeers()
  await installKokonutUIPeers()
  await installMetalFxTree()
  console.log('All real MIT peer dependencies installed.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
