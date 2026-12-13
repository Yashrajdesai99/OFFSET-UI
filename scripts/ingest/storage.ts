import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { classifyLicense } from './licenseGuard.ts'
import type {
  IngestedComponentRecord,
  IngestedFileRecord,
  RawComponentPayload,
  VerificationStatus,
} from './types.ts'

const ROOT_DIR = process.cwd()
export const REGISTRY_ORIGINAL_DIR = path.join(ROOT_DIR, 'registry', 'original')
export const REGISTRY_CATALOG_DIR = path.join(ROOT_DIR, 'registry', 'catalog')

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function detectAnimationLibrary(files: Array<{ content: string }>, deps: string[]): string {
  const joined = files.map((f) => f.content).join('\n')
  const depSet = new Set(deps.map((d) => d.toLowerCase()))
  const libs: string[] = []
  if (joined.includes('motion/react') || depSet.has('motion')) libs.push('motion/react')
  if (joined.includes('framer-motion') || depSet.has('framer-motion')) libs.push('framer-motion')
  if (joined.includes('gsap') || depSet.has('gsap')) libs.push('GSAP')
  if (joined.includes('three') || depSet.has('three')) libs.push('Three.js')
  if (joined.includes('getContext("webgl') || joined.includes("getContext('webgl")) libs.push('WebGL')
  if (joined.includes('@keyframes') || joined.includes('animate-')) libs.push('CSS Animations')
  return libs.length > 0 ? libs.join(', ') : 'CSS / None'
}

export function detectDependencies(files: Array<{ content: string }>, declared: string[] = []): string[] {
  const found = new Set<string>(declared)
  const importRe = /from\s+['"]([^'"./][^'"]*)['"]/g
  for (const file of files) {
    let m: RegExpExecArray | null
    while ((m = importRe.exec(file.content)) !== null) {
      if (m[1].startsWith('@/')) continue
      const pkg = m[1].startsWith('@')
        ? m[1].split('/').slice(0, 2).join('/')
        : m[1].split('/')[0]
      if (pkg !== 'react' && pkg !== 'react-dom' && pkg !== 'next') {
        found.add(pkg)
      }
    }
  }
  return Array.from(found).sort()
}

export function inferCategory(slug: string, name: string, description = ''): string {
  const s = `${slug} ${name} ${description}`.toLowerCase()
  if (s.includes('button') || s.includes('btn')) return 'Buttons'
  if (s.includes('hero')) return 'Hero Sections'
  if (s.includes('3d') || s.includes('holo') || s.includes('carousel-3d') || s.includes('three-d')) return '3D Components'
  if (s.includes('shader') || s.includes('hyperspace') || s.includes('crescent') || s.includes('background') || s.includes('fractal') || s.includes('orb')) return 'Background Effects'
  if (s.includes('text') || s.includes('typewriter') || s.includes('wave-text')) return 'Text Animations'
  if (s.includes('card') || s.includes('bento')) return 'Cards'
  if (s.includes('nav') || s.includes('dock') || s.includes('tab') || s.includes('header') || s.includes('picker') || s.includes('toolbar')) return 'Navigation'
  if (s.includes('cta') || s.includes('faq') || s.includes('footer') || s.includes('logo-cloud') || s.includes('feature') || s.includes('pricing') || s.includes('testimonial')) return 'Website Sections'
  if (s.includes('island') || s.includes('morph') || s.includes('expand') || s.includes('assemble') || s.includes('transition')) return 'Motion & Transitions'
  if (s.includes('dashboard') || s.includes('analytics') || s.includes('chart')) return 'Dashboard Designs'
  return 'UI Components'
}

export async function saveIngestedComponent(
  payload: RawComponentPayload,
  verificationStatus: VerificationStatus = 'Needs Testing'
): Promise<IngestedComponentRecord> {
  const sourceSlug = sanitizeSlug(payload.sourceSlug)
  const slug = sanitizeSlug(payload.slug)

  const originalComponentDir = path.join(REGISTRY_ORIGINAL_DIR, sourceSlug, slug)
  const catalogSourceDir = path.join(REGISTRY_CATALOG_DIR, sourceSlug)
  await mkdir(originalComponentDir, { recursive: true })
  await mkdir(catalogSourceDir, { recursive: true })

  const storedFiles: IngestedFileRecord[] = []

  for (const file of payload.files) {
    const cleanRel = file.relativePath.replace(/^\/+/, '').replace(/\.\./g, '')
    const destPath = path.join(originalComponentDir, cleanRel)
    await mkdir(path.dirname(destPath), { recursive: true })
    // Preserve verbatim original content without reformatting or stripping comments
    await writeFile(destPath, file.content, 'utf8')

    const sha256 = createHash('sha256').update(file.content, 'utf8').digest('hex')
    storedFiles.push({
      relativePath: path.posix.join('registry', 'original', sourceSlug, slug, cleanRel.replace(/\\/g, '/')),
      targetPath: file.targetPath ?? cleanRel,
      type: file.type ?? 'registry:component',
      sha256,
      bytes: Buffer.byteLength(file.content, 'utf8'),
    })
  }

  const allDeps = detectDependencies(payload.files, payload.dependencies ?? [])
  const animationLibrary = payload.animationLibrary ?? detectAnimationLibrary(payload.files, allDeps)

  const record: IngestedComponentRecord = {
    id: `${sourceSlug}--${slug}`,
    slug,
    name: payload.name,
    category: payload.category ?? inferCategory(slug, payload.name, payload.description),
    sourceWebsite: payload.sourceWebsite,
    sourceSlug,
    author: payload.author ?? payload.sourceSlug,
    sourceUrl: payload.sourceUrl,
    ingestionType: payload.ingestionType,
    installReference: payload.installReference,
    framework: payload.framework ?? 'React',
    dependencies: allDeps,
    registryDependencies: payload.registryDependencies ?? [],
    animationLibrary,
    interactionDetails:
      payload.interactionDetails ?? 'Preserved original component interactions and event handlers.',
    license: payload.license,
    licenseStatus: classifyLicense(payload.license),
    previewAvailable: storedFiles.some((f) => /\.(tsx|jsx|ts|js)$/i.test(f.relativePath)),
    verificationStatus,
    description: payload.description ?? `${payload.name} imported verbatim from ${payload.sourceWebsite}.`,
    originalFiles: storedFiles,
    ingestedAt: new Date().toISOString(),
  }

  const catalogFilePath = path.join(catalogSourceDir, `${slug}.json`)
  await writeFile(catalogFilePath, JSON.stringify(record, null, 2) + '\n', 'utf8')
  return record
}

export async function saveReferenceOnlyEntry(input: {
  sourceSlug: string
  slug: string
  name: string
  category: string
  sourceWebsite: string
  author: string
  sourceUrl: string
  framework: IngestedComponentRecord['framework']
  animationLibrary: string
  interactionDetails: string
  license: string
  description: string
}): Promise<IngestedComponentRecord> {
  const sourceSlug = sanitizeSlug(input.sourceSlug)
  const slug = sanitizeSlug(input.slug)
  const catalogSourceDir = path.join(REGISTRY_CATALOG_DIR, sourceSlug)
  await mkdir(catalogSourceDir, { recursive: true })

  const record: IngestedComponentRecord = {
    id: `${sourceSlug}--${slug}`,
    slug,
    name: input.name,
    category: input.category,
    sourceWebsite: input.sourceWebsite,
    sourceSlug,
    author: input.author,
    sourceUrl: input.sourceUrl,
    ingestionType: 'reference-only',
    installReference: input.sourceUrl,
    framework: input.framework,
    dependencies: [],
    registryDependencies: [],
    animationLibrary: input.animationLibrary,
    interactionDetails: input.interactionDetails,
    license: input.license,
    licenseStatus: classifyLicense(input.license),
    previewAvailable: false,
    verificationStatus: 'Reference Only',
    description: input.description,
    originalFiles: [],
    ingestedAt: new Date().toISOString(),
  }

  await writeFile(path.join(catalogSourceDir, `${slug}.json`), JSON.stringify(record, null, 2) + '\n', 'utf8')
  return record
}

export async function rebuildCatalogIndex(): Promise<{ count: number; indexPath: string }> {
  await mkdir(REGISTRY_CATALOG_DIR, { recursive: true })
  const entries = await readdir(REGISTRY_CATALOG_DIR, { withFileTypes: true })
  const items: IngestedComponentRecord[] = []

  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const dirPath = path.join(REGISTRY_CATALOG_DIR, entry.name)
    const files = await readdir(dirPath)
    for (const f of files) {
      if (!f.endsWith('.json')) continue
      const raw = await readFile(path.join(dirPath, f), 'utf8')
      items.push(JSON.parse(raw) as IngestedComponentRecord)
    }
  }

  items.sort((a, b) => a.id.localeCompare(b.id))
  const indexPath = path.join(REGISTRY_CATALOG_DIR, 'index.json')
  await writeFile(
    indexPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        totalComponents: items.length,
        items,
      },
      null,
      2
    ) + '\n',
    'utf8'
  )

  return { count: items.length, indexPath }
}
