import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  Code2,
  Copy,
  Layers,
  Palette,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { CodeBlockViewer } from './unified/CodeBlockViewer'
import { cn, copyToClipboard } from '../lib/utils'

interface DocsViewProps {
  componentCount: number
  inspoCount: number
  directoryCount: number
  onBrowseComponents: () => void
  onOpenCollections: () => void
}

const DARK_TOKENS = [
  { name: 'Abyss Black', hex: '#000000', token: '--bg-canvas' },
  { name: 'Obsidian Slate', hex: '#0A1010', token: '--bg-surface' },
  { name: 'Optical Elevated', hex: '#11181B', token: '--bg-elevated' },
  { name: 'Cobalt Pulse', hex: '#0038FF', token: '--accent-blue' },
  { name: 'Optical Ice', hex: '#F2F2F2', token: '--text-primary' },
]

const LIGHT_TOKENS = [
  { name: 'Daylight Lab', hex: '#F2F4F7', token: '--bg-canvas' },
  { name: 'Pure Plate', hex: '#FFFFFF', token: '--bg-surface' },
  { name: 'Deep Ink', hex: '#0D1117', token: '--text-primary' },
  { name: 'Cobalt Pulse', hex: '#0038FF', token: '--accent-primary' },
  { name: 'Signal Crimson', hex: '#FF3B30', token: '--accent-coral' },
]

const TAILWIND_CSS_SNIPPET = `:root {
  --bg-canvas: #F2F4F7;
  --text-primary: #0D1117;
  --border-hairline: rgba(13, 17, 23, 0.12);
  --accent-primary: #0038FF;
  font-family: 'Encode Sans', 'Inter', -apple-system, sans-serif;
}

.dark {
  --bg-canvas: #000000;
  --bg-surface: #0A1010;
  --border-hairline: rgba(242, 242, 242, 0.13);
  --text-primary: #F2F2F2;
  --accent-primary: #F2F2F2;
  --accent-blue: #0038FF;
}

.font-mono {
  font-family: 'JetBrains Mono', monospace;
}`

const AGENT_WORKFLOW_SNIPPET = `1. Inspect registry/catalog/index.json and src/data/unifiedCatalog.ts before writing custom UI.
2. Prefer exact existing MIT implementations over rewritten alternatives.
3. Copy dependencies, TypeScript Props interfaces, and CSS keyframes without stripping motion.
4. Preserve prefers-reduced-motion, responsive breakpoints, and OFFSET UI Obsidian (#000000 / #0038FF) contrast.
5. Verify with npm run verify:catalog && npx vite build after integration.`

export function DocsView({
  componentCount,
  inspoCount,
  directoryCount,
  onBrowseComponents,
  onOpenCollections,
}: DocsViewProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null)
  const [copiedSkill, setCopiedSkill] = useState(false)

  const handleCopyHex = async (hex: string) => {
    await copyToClipboard(hex)
    setCopiedToken(hex)
    setTimeout(() => setCopiedToken(null), 1400)
  }

  return (
    <div className="mx-auto max-w-[1160px] px-4 pt-8 pb-20 sm:px-6">
      {/* Header */}
      <div className="border-b border-hairline pb-8">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
          <BookOpen className="h-3.5 w-3.5" /> [ DOCUMENTATION · SYSTEM SPEC ]
        </span>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-primary sm:text-5xl">
          OFFSET UI Architecture &amp; Design System
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
          OFFSET UI curates {componentCount} authentic UI specimens, {inspoCount} shader &amp; motion
          exhibitions, and {directoryCount} attributed design references inside a refractive
          obsidian optical workbench.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 font-mono text-[11px]">
          <button
            type="button"
            onClick={onBrowseComponents}
            className="btn-tactile inline-flex items-center gap-2 rounded-[3px] bg-[var(--accent-primary)] px-4 py-2 font-medium uppercase tracking-wider text-[var(--accent-on-primary)] transition hover:opacity-90 cursor-pointer"
          >
            Explore Components <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenCollections}
            className="inline-flex items-center gap-2 rounded-[3px] border border-hairline bg-surface px-4 py-2 font-medium uppercase tracking-wider text-primary transition hover:border-strong cursor-pointer"
          >
            Open Launch Kits
          </button>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="mt-10 space-y-12">
        {/* 1. Installation & Setup */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
              <Terminal className="h-3.5 w-3.5" /> 01 · CLI Setup
            </span>
            <h2 className="font-display mt-2 text-xl font-medium text-primary">
              Install &amp; Token Setup
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              Components target React 19, TypeScript 5.7, and Tailwind CSS v4. Add any MIT
              component directly via the shadcn CLI or copy the verified TSX source from its
              Playground tab.
            </p>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <CodeBlockViewer
              files={[
                {
                  label: 'src/index.css',
                  path: 'src/index.css',
                  language: 'CSS',
                  content: TAILWIND_CSS_SNIPPET,
                },
                {
                  label: 'install.sh',
                  path: 'install.sh',
                  language: 'BASH',
                  content: `npx shadcn@latest add @kokonutui/detent-dial\nnpx shadcn@latest add @cult-ui/dynamic-island\nnpm run verify:catalog`,
                },
              ]}
              copyLabel="Copy Snippet"
            />
          </div>
        </section>

        {/* 2. Semantic Color Tokens */}
        <section className="grid grid-cols-1 gap-6 border-t border-hairline pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
              <Palette className="h-3.5 w-3.5" /> 02 · Color Tokens
            </span>
            <h2 className="font-display mt-2 text-xl font-medium text-primary">
              Obsidian &amp; Daylight Tokens
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              Built around pure Abyss Black (#000000) and Obsidian Slate (#060A0B) with Electric
              Cobalt (#0038FF), Encode Sans &amp; JetBrains Mono typography. Click any swatch to
              copy its hex value.
            </p>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-[4px] border border-hairline bg-surface p-5">
              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Primary Dark Theme (Optical Obsidian)
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {DARK_TOKENS.map((t) => (
                  <button
                    key={`dark-${t.name}`}
                    type="button"
                    onClick={() => handleCopyHex(t.hex)}
                    className="flex flex-col rounded-[3px] border border-hairline bg-canvas p-2.5 text-left transition hover:border-strong cursor-pointer"
                  >
                    <span
                      className="h-7 w-full rounded-[2px] border border-hairline"
                      style={{ backgroundColor: t.hex }}
                    />
                    <span className="mt-2 truncate text-[11px] font-medium text-primary">
                      {t.name}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {copiedToken === t.hex ? 'Copied' : t.hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[4px] border border-hairline bg-surface p-5">
              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Secondary Light Theme (Daylight Lab)
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {LIGHT_TOKENS.map((t) => (
                  <button
                    key={`light-${t.name}`}
                    type="button"
                    onClick={() => handleCopyHex(t.hex)}
                    className="flex flex-col rounded-[3px] border border-hairline bg-canvas p-2.5 text-left transition hover:border-strong cursor-pointer"
                  >
                    <span
                      className="h-7 w-full rounded-[2px] border border-black/10"
                      style={{ backgroundColor: t.hex }}
                    />
                    <span className="mt-2 truncate text-[11px] font-medium text-primary">
                      {t.name}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {copiedToken === t.hex ? 'Copied' : t.hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Verification & Attribution Architecture */}
        <section className="grid grid-cols-1 gap-6 border-t border-hairline pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
              <ShieldCheck className="h-3.5 w-3.5" /> 03 · Authenticity
            </span>
            <h2 className="font-display mt-2 text-xl font-medium text-primary">
              Verification &amp; Licensing
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              Original source files are hashed with SHA-256 and attributed explicitly. Restricted
              sources remain linked as Reference Only entries rather than recreated from screenshots.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
            {[
              {
                badge: 'Verified',
                color: 'text-[var(--accent-sage)]',
                title: 'Runtime Checked',
                desc: 'Original MIT source verified against hash, dependencies, and live rendering across viewports.',
              },
              {
                badge: 'Needs Testing',
                color: 'text-accent',
                title: 'Static Verified',
                desc: 'Original source compiles cleanly under strict TypeScript and Vite; awaiting manual visual check.',
              },
              {
                badge: 'Reference Only',
                color: 'text-[var(--accent-coral)]',
                title: 'External Link',
                desc: 'Commercial or restricted sources linked directly to canonical author docs without code mirroring.',
              },
            ].map((status) => (
              <div
                key={status.badge}
                className="rounded-[4px] border border-hairline bg-surface p-5"
              >
                <span className={cn('font-mono text-xs font-medium', status.color)}>
                  {status.badge}
                </span>
                <h3 className="font-display mt-2 text-base font-medium text-primary">
                  {status.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">{status.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. AI Coding Agent Integration */}
        <section className="grid grid-cols-1 gap-6 border-t border-hairline pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
              <Bot className="h-3.5 w-3.5" /> 04 · AI Agents
            </span>
            <h2 className="font-display mt-2 text-xl font-medium text-primary">
              Coding Agent Integration
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              Includes a project skill at `.agents/skills/ui-library/SKILL.md` and per-component
              integration prompts containing real dependencies, paths, and extracted props.
            </p>
            <button
              type="button"
              onClick={async () => {
                await copyToClipboard(AGENT_WORKFLOW_SNIPPET)
                setCopiedSkill(true)
                setTimeout(() => setCopiedSkill(false), 1600)
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-primary hover:border-strong cursor-pointer"
            >
              {copiedSkill ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" /> Copied Workflow
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-accent" /> Copy Agent Checklist
                </>
              )}
            </button>
          </div>
          <div className="lg:col-span-8">
            <div className="rounded-[4px] border border-hairline bg-surface p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-primary">
                <Code2 className="h-4 w-4 text-accent" />
                <span>Recommended Agent Workflow</span>
              </div>
              <pre className="overflow-x-auto rounded-[3px] border border-hairline bg-canvas p-4 font-mono text-xs leading-relaxed text-secondary">
                <code>{AGENT_WORKFLOW_SNIPPET}</code>
              </pre>
              <div className="mt-4 flex items-center justify-between text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-accent" />
                  Skill path: `.agents/skills/ui-library/SKILL.md`
                </span>
                <button
                  type="button"
                  onClick={onBrowseComponents}
                  className="font-medium text-accent hover:underline cursor-pointer"
                >
                  Open Playground →
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
