import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type {
  DesignReferenceRecord,
  DistributionMethod,
  InstallableBucket,
  InstallableComponentRecord,
  OriginalFileDigest,
  SourceRecord,
  VerificationStatus,
} from '../catalog-schema/index.ts'

export const CATALOG_ROOT = path.resolve(process.cwd(), 'catalog')
export const CATALOG_ORIGINAL_DIR = path.join(CATALOG_ROOT, 'original')
export const CATALOG_SOURCES_DIR = path.join(CATALOG_ROOT, 'sources')
export const CATALOG_COMPONENTS_DIR = path.join(CATALOG_ROOT, 'components')
export const CATALOG_BLOCKS_DIR = path.join(CATALOG_ROOT, 'blocks')
export const CATALOG_ANIMATIONS_DIR = path.join(CATALOG_ROOT, 'animations')
export const CATALOG_REFERENCES_DIR = path.join(CATALOG_ROOT, 'references')

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function loadLocalEnvVars(): Record<string, string> {
  // Note: reads optional user-configured env vars from process.env; never fabricates tokens
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(process.env)) {
    if (typeof v === 'string' && v.length > 0) out[k] = v
  }
  return out
}

export function detectAnimationLibrary(files: Array<{ content: string }>, deps: string[]): string {
  const joined = files.map((f) => f.content).join('\n')
  const depSet = new Set(deps.map((d) => d.toLowerCase()))
  const libs: string[] = []
  if (joined.includes('motion/react') || depSet.has('motion')) libs.push('motion/react')
  if (joined.includes('framer-motion') || depSet.has('framer-motion')) libs.push('framer-motion')
  if (joined.includes('gsap') || depSet.has('gsap')) libs.push('GSAP')
  if (joined.includes('three') || depSet.has('three')) libs.push('Three.js')
  if (joined.includes('ogl') || depSet.has('ogl')) libs.push('OGL WebGL')
  if (joined.includes('cobe') || depSet.has('cobe')) libs.push('Cobe 3D')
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

export function classifyBucket(slug: string, name: string, category: string, type = ''): InstallableBucket {
  const s = `${slug} ${name} ${category} ${type}`.toLowerCase()
  if (type === 'registry:block' || s.includes('cta-') || s.includes('faq-') || s.includes('footer-') || s.includes('header-') || s.includes('features-') || s.includes('logo-cloud') || s.includes('website sections') || s.includes('hero sections')) {
    return 'blocks'
  }
  if (s.includes('shader') || s.includes('aurora') || s.includes('text') || s.includes('wave') || s.includes('scramble') || s.includes('orb') || s.includes('beam') || s.includes('metal') || s.includes('particle') || s.includes('island') || s.includes('morph') || s.includes('background') || s.includes('otp') || s.includes('animation') || s.includes('3d')) {
    return 'animations'
  }
  return 'components'
}

export function inferCategory(slug: string, name: string, description = ''): string {
  const s = `${slug} ${name} ${description}`.toLowerCase()
  if (s.includes('button') || s.includes('btn')) return 'Buttons'
  if (s.includes('hero') || s.includes('header-1') || s.includes('header-2')) return 'Hero Sections'
  if (s.includes('3d') || s.includes('holo') || s.includes('cobe')) return '3D Components'
  if (s.includes('shader') || s.includes('hyperspace') || s.includes('crescent') || s.includes('background') || s.includes('aurora') || s.includes('orb')) return 'Background Effects'
  if (s.includes('text') || s.includes('type-writer') || s.includes('split-flap') || s.includes('scramble') || s.includes('marquee')) return 'Text Animations'
  if (s.includes('card') || s.includes('bento')) return 'Cards'
  if (s.includes('nav') || s.includes('dock') || s.includes('tab') || s.includes('search-bar') || s.includes('picker')) return 'Navigation'
  if (s.includes('cta') || s.includes('faq') || s.includes('footer') || s.includes('logo-cloud') || s.includes('features-') || s.includes('reviews-carousel') || s.includes('price-flow')) return 'Website Sections'
  if (s.includes('island') || s.includes('morph') || s.includes('assemble') || s.includes('power-off') || s.includes('otp')) return 'Motion & Transitions'
  if (s.includes('metric') || s.includes('uptime') || s.includes('spending-ring') || s.includes('activity-card') || s.includes('contribution-graph')) return 'Dashboard Designs'
  return 'UI Components'
}

export async function saveSourceRecord(record: SourceRecord): Promise<void> {
  await mkdir(CATALOG_SOURCES_DIR, { recursive: true })
  await writeFile(
    path.join(CATALOG_SOURCES_DIR, `${sanitizeSlug(record.id)}.json`),
    JSON.stringify(record, null, 2) + '\n',
    'utf8'
  )
}

export async function saveInstallableComponent(input: {
  slug: string
  name: string
  category?: string
  bucket?: InstallableBucket
  sourceId: string
  sourceWebsite: string
  author: string
  sourceUrl: string
  distributionMethod: Exclude<DistributionMethod, 'design-gallery'>
  installCommand: string
  framework?: InstallableComponentRecord['framework']
  dependencies?: string[]
  registryDependencies?: string[]
  interactionDetails?: string
  license: string
  description: string
  verificationStatus?: Exclude<VerificationStatus, 'Reference Only'>
  files: Array<{
    relativePath: string
    targetPath?: string
    type?: string
    content: string
  }>
}): Promise<InstallableComponentRecord> {
  const sourceId = sanitizeSlug(input.sourceId)
  const slug = sanitizeSlug(input.slug)
  const id = `${sourceId}--${slug}`
  const category = input.category ?? inferCategory(slug, input.name, input.description)
  const bucket = input.bucket ?? classifyBucket(slug, input.name, category, input.files[0]?.type)

  const originalDir = path.join(CATALOG_ORIGINAL_DIR, sourceId, slug)
  await mkdir(originalDir, { recursive: true })

  const digests: OriginalFileDigest[] = []
  for (const file of input.files) {
    const cleanRel = file.relativePath.replace(/^\/+/, '').replace(/\.\./g, '')
    const dest = path.join(originalDir, cleanRel)
    await mkdir(path.dirname(dest), { recursive: true })
    await writeFile(dest, file.content, 'utf8')

    const sha256 = createHash('sha256').update(file.content, 'utf8').digest('hex')
    digests.push({
      relativePath: path.posix.join('catalog', 'original', sourceId, slug, cleanRel.replace(/\\/g, '/')),
      targetPath: file.targetPath ?? cleanRel,
      type: file.type ?? 'registry:component',
      sha256,
      bytes: Buffer.byteLength(file.content, 'utf8'),
    })
  }

  const allDeps = detectDependencies(input.files, input.dependencies ?? [])
  const anim = detectAnimationLibrary(input.files, allDeps)

  const record: InstallableComponentRecord = {
    recordKind: 'installable-component',
    bucket,
    id,
    slug,
    name: input.name,
    category,
    sourceId,
    sourceWebsite: input.sourceWebsite,
    author: input.author,
    sourceUrl: input.sourceUrl,
    distributionMethod: input.distributionMethod,
    installCommand: input.installCommand,
    framework: input.framework ?? 'React',
    dependencies: allDeps,
    registryDependencies: input.registryDependencies ?? [],
    animationLibrary: anim,
    interactionDetails:
      input.interactionDetails ?? 'Original interactions and animations preserved verbatim.',
    license: input.license,
    originalFiles: digests,
    previewAvailable: digests.some((f) => /\.(tsx|jsx|ts|js)$/i.test(f.relativePath)),
    verificationStatus: input.verificationStatus ?? 'Needs Testing',
    description: input.description,
    importedAt: new Date().toISOString(),
  }

  const bucketDir =
    bucket === 'blocks'
      ? CATALOG_BLOCKS_DIR
      : bucket === 'animations'
      ? CATALOG_ANIMATIONS_DIR
      : CATALOG_COMPONENTS_DIR
  await mkdir(bucketDir, { recursive: true })
  await writeFile(path.join(bucketDir, `${id}.json`), JSON.stringify(record, null, 2) + '\n', 'utf8')
  return record
}

export async function saveDesignReference(record: DesignReferenceRecord): Promise<void> {
  await mkdir(CATALOG_REFERENCES_DIR, { recursive: true })
  await writeFile(
    path.join(CATALOG_REFERENCES_DIR, `${sanitizeSlug(record.id)}.json`),
    JSON.stringify(record, null, 2) + '\n',
    'utf8'
  )
}

export async function readAllCatalogRecords(): Promise<{
  sources: SourceRecord[]
  installables: InstallableComponentRecord[]
  references: DesignReferenceRecord[]
}> {
  async function readDirJson<T>(dir: string): Promise<T[]> {
    try {
      const files = await readdir(dir)
      const out: T[] = []
      for (const f of files.sort()) {
        if (!f.endsWith('.json')) continue
        out.push(JSON.parse(await readFile(path.join(dir, f), 'utf8')) as T)
      }
      return out
    } catch {
      return []
    }
  }

  const [sources, components, blocks, animations, references] = await Promise.all([
    readDirJson<SourceRecord>(CATALOG_SOURCES_DIR),
    readDirJson<InstallableComponentRecord>(CATALOG_COMPONENTS_DIR),
    readDirJson<InstallableComponentRecord>(CATALOG_BLOCKS_DIR),
    readDirJson<InstallableComponentRecord>(CATALOG_ANIMATIONS_DIR),
    readDirJson<DesignReferenceRecord>(CATALOG_REFERENCES_DIR),
  ])

  const installables = [...components, ...blocks, ...animations].sort((a, b) =>
    a.id.localeCompare(b.id)
  )
  return { sources, installables, references }
}

export async function writeUnifiedCatalogIndex(): Promise<{
  installableCount: number
  referenceCount: number
  sourceCount: number
}> {
  const { sources, installables, references } = await readAllCatalogRecords()
  await mkdir(CATALOG_ROOT, { recursive: true })
  await writeFile(
    path.join(CATALOG_ROOT, 'index.json'),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        counts: {
          sources: sources.length,
          installables: installables.length,
          references: references.length,
        },
        sources,
        installables,
        references,
      },
      null,
      2
    ) + '\n',
    'utf8'
  )
  return {
    installableCount: installables.length,
    referenceCount: references.length,
    sourceCount: sources.length,
  }
}
