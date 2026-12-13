import type { UnifiedResource } from '../data/unifiedCatalog'

export interface ExtractedPropField {
  name: string
  type: string
  optional: boolean
  defaultValue?: string
}

export type CodeLanguage = 'TSX' | 'TS' | 'CSS' | 'SVG' | 'BASH'

export function detectFileLanguage(filePath?: string): CodeLanguage {
  if (!filePath) return 'TSX'
  const lower = filePath.toLowerCase()
  if (lower.endsWith('.css')) return 'CSS'
  if (lower.endsWith('.svg')) return 'SVG'
  if (lower.endsWith('.ts') && !lower.endsWith('.tsx')) return 'TS'
  if (lower.endsWith('.sh') || lower.endsWith('.bash')) return 'BASH'
  return 'TSX'
}

export type PkgManager = 'npm' | 'pnpm' | 'yarn' | 'bun'

export function formatCliCommand(rawInstall: string, pm: PkgManager): string {
  const clean = rawInstall.trim()
  if (!clean) return ''
  if (clean.startsWith('npx ')) {
    const rest = clean.slice(4)
    if (pm === 'pnpm') return `pnpm dlx ${rest}`
    if (pm === 'yarn') return `yarn dlx ${rest}`
    if (pm === 'bun') return `bunx --bun ${rest}`
    return clean
  }
  if (clean.startsWith('npm i ') || clean.startsWith('npm install ')) {
    const pkg = clean.replace(/^npm (?:install|i)\s+/, '')
    if (pm === 'pnpm') return `pnpm add ${pkg}`
    if (pm === 'yarn') return `yarn add ${pkg}`
    if (pm === 'bun') return `bun add ${pkg}`
    return clean
  }
  return clean
}

/**
 * Extracts real exported component/symbol names and interface prop definitions
 * directly from the ingested original TSX/TS source code (never fabricated).
 */
export function extractSourceSymbolsAndProps(source: string): {
  exports: string[]
  props: ExtractedPropField[]
} {
  if (!source) return { exports: [], props: [] }

  const exportSet = new Set<string>()
  const exportPatterns = [
    /export\s+(?:default\s+)?function\s+([A-Z][A-Za-z0-9_]*)/g,
    /export\s+const\s+([A-Z][A-Za-z0-9_]*)\s*[:=]/g,
    /export\s+default\s+([A-Z][A-Za-z0-9_]*)/g,
  ]

  for (const re of exportPatterns) {
    let m: RegExpExecArray | null
    while ((m = re.exec(source)) !== null) {
      if (m[1]) exportSet.add(m[1])
    }
  }

  const props: ExtractedPropField[] = []
  const ifaceMatch = source.match(
    /(?:interface|type)\s+[A-Za-z0-9_]*Props[^{]*\{([\s\S]*?)\n\}/
  )

  if (ifaceMatch?.[1]) {
    const lines = ifaceMatch[1].split('\n')
    for (const rawLine of lines) {
      const line = rawLine.trim()
      if (!line || line.startsWith('//') || line.startsWith('/*') || line.startsWith('*')) continue
      const fieldMatch = line.match(/^([A-Za-z0-9_]+)(\?)?\s*:\s*(.+?);?$/)
      if (fieldMatch) {
        props.push({
          name: fieldMatch[1],
          optional: Boolean(fieldMatch[2]),
          type: fieldMatch[3].replace(/;$/, '').trim(),
        })
      }
    }
  }

  // Enrich defaults from destructured parameters when present in original code
  if (props.length > 0) {
    for (const p of props) {
      const defMatch = source.match(new RegExp(`\\b${p.name}\\s*=\\s*([^,\\n}\\)]+)`))
      if (defMatch?.[1]) {
        p.defaultValue = defMatch[1].trim()
      }
    }
  }

  return {
    exports: Array.from(exportSet).slice(0, 6),
    props: props.slice(0, 14),
  }
}

export function buildUsageSnippet(resource: UnifiedResource): string {
  const mainFile = resource.filesContent[0]
  if (!mainFile) {
    return `// Reference resource: ${resource.name}\n// Official source: ${resource.sourceUrl}`
  }

  const { exports, props } = extractSourceSymbolsAndProps(mainFile.content)
  const symbolName =
    exports[0] ||
    resource.slug
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join('')

  const importPath = `@/${mainFile.targetPath.replace(/\.(tsx|ts|jsx|js)$/, '')}`
  const requiredProps = props.filter((p) => !p.optional).slice(0, 3)

  if (requiredProps.length === 0) {
    return `import { ${symbolName} } from '${importPath}'\n\nexport function Example() {\n  return <${symbolName} />\n}`
  }

  const propBindings = requiredProps
    .map((p) => {
      if (p.type.includes('string')) return `${p.name}="${resource.name}"`
      if (p.type.includes('number')) return `${p.name}={0}`
      if (p.type.includes('boolean')) return `${p.name}={true}`
      return `${p.name}={/* ${p.type} */}`
    })
    .join(' ')

  return `import { ${symbolName} } from '${importPath}'\n\nexport function Example() {\n  return <${symbolName} ${propBindings} />\n}`
}

export function buildDetailedAgentPrompt(resource: UnifiedResource, cliCommand: string): string {
  const mainFile = resource.filesContent[0]
  const { exports, props } = mainFile
    ? extractSourceSymbolsAndProps(mainFile.content)
    : { exports: [], props: [] }
  const deps = resource.dependencies.length > 0 ? resource.dependencies.join(', ') : 'None (zero runtime npm deps)'
  const regDeps =
    resource.registryDependencies.length > 0
      ? resource.registryDependencies.join(', ')
      : 'None'
  const fileList =
    resource.filesContent.length > 0
      ? resource.filesContent.map((f) => `- ${f.targetPath} (sha256:${f.sha256.slice(0, 10)})`).join('\n')
      : `- External canonical link: ${resource.sourceUrl}`
  const propSummary =
    props.length > 0
      ? props
          .slice(0, 8)
          .map((p) => `- \`${p.name}${p.optional ? '?' : ''}: ${p.type}\`${p.defaultValue ? ` (default: \`${p.defaultValue}\`)` : ''}`)
          .join('\n')
      : '- Refer to imported component signature for prop options.'

  return `Integrate "${resource.name}" from ${resource.sourceWebsite} into this project without rewriting or approximating the original implementation.

Component Metadata:
- Name: ${resource.name}
- Category: ${resource.unifiedCategory}
- Author & License: ${resource.author} (${resource.license})
- Verification Status: ${resource.verificationStatus}
- Framework & Motion: ${resource.framework} · ${resource.animationLibrary}
- Source URL: ${resource.sourceUrl}
${exports.length > 0 ? `- Exported Symbols: ${exports.join(', ')}` : ''}

Installation:
${cliCommand || resource.installReference}

Dependencies:
- npm packages: ${deps}
- Registry dependencies: ${regDeps}

Target Files:
${fileList}

Extracted Props:
${propSummary}

Integration Requirements:
1. Preserve the exact TSX, Tailwind utilities, animations, and event handlers from the installed/original file.
2. Support both pure obsidian dark (#09090B canvas / #121216 surface) and light (#F9F9FB canvas) themes via semantic CSS tokens.
3. Respect prefers-reduced-motion and maintain accessible keyboard focus states.`
}

export interface TokenSegment {
  text: string
  kind: 'plain' | 'comment' | 'string' | 'keyword' | 'type' | 'number' | 'tag'
}

const TS_KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'default',
  'function',
  'const',
  'let',
  'var',
  'return',
  'if',
  'else',
  'switch',
  'case',
  'break',
  'type',
  'interface',
  'extends',
  'implements',
  'new',
  'async',
  'await',
  'true',
  'false',
  'null',
  'undefined',
  'as',
  'typeof',
  'keyof',
  'in',
  'of',
  'for',
  'while',
  'try',
  'catch',
])

const TS_TYPES = new Set([
  'string',
  'number',
  'boolean',
  'void',
  'ReactNode',
  'CSSProperties',
  'FC',
  'JSX',
  'Record',
  'Partial',
  'Readonly',
  'Promise',
  'HTMLDivElement',
  'HTMLButtonElement',
  'MouseEvent',
  'KeyboardEvent',
])

export function tokenizeCodeLine(line: string): TokenSegment[] {
  const segments: TokenSegment[] = []
  let i = 0

  while (i < line.length) {
    // Line comment //
    if (line[i] === '/' && line[i + 1] === '/') {
      segments.push({ text: line.slice(i), kind: 'comment' })
      break
    }

    // Block comment start /* ... */ on same line
    if (line[i] === '/' && line[i + 1] === '*') {
      const end = line.indexOf('*/', i + 2)
      const sliceEnd = end === -1 ? line.length : end + 2
      segments.push({ text: line.slice(i, sliceEnd), kind: 'comment' })
      i = sliceEnd
      continue
    }

    // Strings ', ", `
    const ch = line[i]
    if (ch === "'" || ch === '"' || ch === '`') {
      let j = i + 1
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2
          continue
        }
        if (line[j] === ch) {
          j++
          break
        }
        j++
      }
      segments.push({ text: line.slice(i, j), kind: 'string' })
      i = j
      continue
    }

    // JSX tags <TagName or </TagName
    if (ch === '<') {
      const tagMatch = line.slice(i).match(/^<\/?([A-Za-z][A-Za-z0-9.]*)/)
      if (tagMatch) {
        segments.push({ text: tagMatch[0], kind: 'tag' })
        i += tagMatch[0].length
        continue
      }
    }

    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
      const numMatch = line.slice(i).match(/^[0-9]+(?:\.[0-9]+)?/)
      if (numMatch) {
        segments.push({ text: numMatch[0], kind: 'number' })
        i += numMatch[0].length
        continue
      }
    }

    // Identifiers & keywords
    if (/[A-Za-z_$]/.test(ch)) {
      const idMatch = line.slice(i).match(/^[A-Za-z0-9_$]+/)
      if (idMatch) {
        const word = idMatch[0]
        const kind: TokenSegment['kind'] = TS_KEYWORDS.has(word)
          ? 'keyword'
          : TS_TYPES.has(word)
          ? 'type'
          : 'plain'
        segments.push({ text: word, kind })
        i += word.length
        continue
      }
    }

    // Punctuation / whitespace
    let k = i + 1
    while (
      k < line.length &&
      !/[/'`"<>0-9A-Za-z_$]/.test(line[k])
    ) {
      k++
    }
    segments.push({ text: line.slice(i, k), kind: 'plain' })
    i = k
  }

  return segments
}
