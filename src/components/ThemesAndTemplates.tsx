import { useState } from 'react'
import { Check, Copy, Layers, Palette, Sparkles } from 'lucide-react'
import { cn, copyToClipboard } from '../lib/utils'

export interface ThemePreset {
  id: string
  name: string
  inspiredBy: string
  primary: string
  surfaceLight: string
  surfaceDark: string
  accentLabel: string
  radius: string
  cssVars: string
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: '21st-cobalt',
    name: '21st Cobalt',
    inspiredBy: '21st.dev',
    primary: '#0055FF',
    surfaceLight: '#FFFFFF',
    surfaceDark: '#09090B',
    accentLabel: 'Electric Cobalt',
    radius: '12px',
    cssVars: `:root {
  --bg-canvas: #ffffff;
  --bg-elevated: #f4f4f5;
  --border-hairline: #e4e4e7;
  --accent-primary: #0055ff;
  --radius-card: 12px;
}`,
  },
  {
    id: 'cult-paper',
    name: 'Cult Monochrome Paper',
    inspiredBy: 'cult-ui.com',
    primary: '#171717',
    surfaceLight: '#FAFAFA',
    surfaceDark: '#111111',
    accentLabel: 'Obsidian Ink',
    radius: '16px',
    cssVars: `:root {
  --bg-canvas: #fafafa;
  --bg-elevated: #f5f5f5;
  --border-hairline: #e5e5e5;
  --accent-primary: #171717;
  --radius-card: 16px;
}`,
  },
  {
    id: 'kokonut-crimson',
    name: 'Kokonut Ember',
    inspiredBy: 'kokonutui.com',
    primary: '#F43F5E',
    surfaceLight: '#FFFFFF',
    surfaceDark: '#0A0A0A',
    accentLabel: 'Rose Crimson',
    radius: '14px',
    cssVars: `:root {
  --bg-canvas: #ffffff;
  --bg-elevated: #f4f4f5;
  --border-hairline: #e4e4e7;
  --accent-primary: #f43f5e;
  --radius-card: 14px;
}`,
  },
  {
    id: 'saas-vermilion',
    name: 'Warm Editorial Stone',
    inspiredBy: 'bestsaaswebdesigns.com',
    primary: '#EA580C',
    surfaceLight: '#FAF9F6',
    surfaceDark: '#141210',
    accentLabel: 'Vermilion Orange',
    radius: '16px',
    cssVars: `:root {
  --bg-canvas: #faf9f6;
  --bg-elevated: #f5f2eb;
  --border-hairline: #e7e5e4;
  --accent-primary: #ea580c;
  --radius-card: 16px;
}`,
  },
  {
    id: 'aceternity-violet',
    name: 'Aceternity Indigo',
    inspiredBy: 'ui.aceternity.com',
    primary: '#6366F1',
    surfaceLight: '#FFFFFF',
    surfaceDark: '#05050A',
    accentLabel: 'Luminous Indigo',
    radius: '16px',
    cssVars: `:root {
  --bg-canvas: #ffffff;
  --bg-elevated: #f9fafb;
  --border-hairline: #e5e7eb;
  --accent-primary: #6366f1;
  --radius-card: 16px;
}`,
  },
  {
    id: 'emerald-mint',
    name: 'Supabase Emerald',
    inspiredBy: 'component.gallery',
    primary: '#10B981',
    surfaceLight: '#FAFAFA',
    surfaceDark: '#0A0F0D',
    accentLabel: 'Emerald Mint',
    radius: '10px',
    cssVars: `:root {
  --bg-canvas: #fafafa;
  --bg-elevated: #f4f4f5;
  --border-hairline: #e4e4e7;
  --accent-primary: #10b981;
  --radius-card: 10px;
}`,
  },
]

export function ThemesStudioView({
  activeThemeId,
  onApplyTheme,
}: {
  activeThemeId: string
  onApplyTheme: (preset: ThemePreset) => void
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (preset: ThemePreset) => {
    await copyToClipboard(preset.cssVars)
    setCopiedId(preset.id)
    setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <div className="pt-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-primary">Design System Themes</h2>
          <p className="mt-1 text-xs text-secondary">
            Preview any library’s token palette live across this entire site or copy its CSS
            variables for Tailwind v4.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {THEME_PRESETS.map((preset) => {
          const isActive = activeThemeId === preset.id
          return (
            <div
              key={preset.id}
              className={cn(
                'flex flex-col justify-between rounded-2xl border bg-surface p-5 transition',
                isActive ? 'border-[#0055FF] ring-2 ring-[#0055FF]/15' : 'border-hairline hover:border-strong'
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-6 w-6 rounded-full border border-black/10 shadow-xs"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <div>
                      <h3 className="text-sm font-bold text-primary">{preset.name}</h3>
                      <p className="font-mono text-[10px] text-muted">{preset.inspiredBy}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-secondary">
                    {preset.radius}
                  </span>
                </div>

                {/* Live Mini Preview Swatch */}
                <div
                  className="mt-4 rounded-xl border border-hairline p-3.5"
                  style={{ backgroundColor: preset.surfaceLight }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-900">{preset.accentLabel}</span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-medium text-white"
                      style={{ backgroundColor: preset.primary }}
                    >
                      Button
                    </span>
                  </div>
                  <div className="mt-2.5 flex gap-1.5">
                    <span
                      className="h-5 flex-1 rounded-md border border-zinc-200"
                      style={{ backgroundColor: preset.surfaceLight }}
                    />
                    <span
                      className="h-5 flex-1 rounded-md"
                      style={{ backgroundColor: preset.surfaceDark }}
                    />
                    <span
                      className="h-5 flex-1 rounded-md"
                      style={{ backgroundColor: preset.primary }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onApplyTheme(preset)}
                  className={cn(
                    'flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition cursor-pointer',
                    isActive
                      ? 'bg-primary text-canvas'
                      : 'border border-hairline bg-elevated text-primary hover:border-strong'
                  )}
                >
                  <Palette className="h-3.5 w-3.5" />
                  {isActive ? 'Applied Live' : 'Apply Live'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(preset)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface px-3 py-2 text-xs font-medium text-primary hover:border-strong cursor-pointer"
                >
                  {copiedId === preset.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" /> CSS
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> CSS
                    </>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

interface TemplateItem {
  id: string
  name: string
  category: string
  inspiredBy: string
  description: string
  accent: string
  code: string
}

const TEMPLATES: TemplateItem[] = [
  {
    id: 'tpl-ai-saas',
    name: 'AI Agent SaaS Landing',
    category: 'Landing Page',
    inspiredBy: 'supply.madebyoversight.com',
    description: 'Complete hero + thinking orb demo + 3-tier pricing + editorial footer ready for AI products.',
    accent: '#0055FF',
    code: `export function AISaaSLanding() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="rounded-full border px-3 py-1 text-xs">AI Agent OS v2</span>
        <h1 className="mt-5 text-5xl font-bold tracking-tight">Automate engineering workflows.</h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-600">Deploy autonomous UI & code agents in seconds.</p>
      </section>
    </main>
  )
}`,
  },
  {
    id: 'tpl-agent-chat',
    name: 'Agentic Chat & Tool Trace Workspace',
    category: 'AI App',
    inspiredBy: 'aicss.dev',
    description: 'Full-height sidebar + reasoning accordion + tool-call timeline + floating prompt composer.',
    accent: '#6366F1',
    code: `export function AgentWorkspace() {
  return (
    <div className="grid h-screen grid-cols-[260px_1fr] bg-zinc-950 text-white">
      <aside className="border-r border-white/10 p-4">Threads</aside>
      <section className="flex flex-col justify-between p-6">
        <div className="space-y-4">Thinking & Tool Trace...</div>
        <input placeholder="Ask your agent..." className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-3" />
      </section>
    </div>
  )
}`,
  },
  {
    id: 'tpl-bento-portfolio',
    name: 'Design Engineer Bento Portfolio',
    category: 'Portfolio',
    inspiredBy: 'cult-ui.com',
    description: 'Asymmetric spotlight bento grid featuring Dynamic Island header, live clock, and project reels.',
    accent: '#EC4899',
    code: `export function BentoPortfolio() {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-3 gap-4 p-6">
      <div className="col-span-2 rounded-2xl border p-6">Intro & Dynamic Island</div>
      <div className="rounded-2xl border p-6">Now Playing Vinyl</div>
    </div>
  )
}`,
  },
  {
    id: 'tpl-analytics-saas',
    name: 'Telemetry & Billing Console',
    category: 'Dashboard',
    inspiredBy: 'bundui.io',
    description: 'KPI sparkline strip, active agent runs table, and passkey settings shell.',
    accent: '#10B981',
    code: `export function AnalyticsConsole() {
  return (
    <div className="grid grid-cols-4 gap-4 p-6">
      {['MRR', 'Installs', 'Latency', 'Uptime'].map((k) => (
        <div key={k} className="rounded-xl border p-4 font-semibold">{k}</div>
      ))}
    </div>
  )
}`,
  },
]

export function TemplatesStudioView() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (tpl: TemplateItem) => {
    await copyToClipboard(tpl.code)
    setCopiedId(tpl.id)
    setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <div className="pt-6">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-primary">Starter Templates</h2>
        <p className="mt-1 text-xs text-secondary">
          Multi-section page blueprints combining heroes, AI chats, bento grids, and footers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface"
          >
            {/* Visual Wireframe Preview */}
            <div
              className="flex h-52 flex-col justify-between border-b border-hairline p-5"
              style={{
                background: `radial-gradient(circle at 85% 15%, ${tpl.accent}22, transparent 60%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-0.5 text-[10px] font-medium text-primary">
                  <Layers className="h-3 w-3" style={{ color: tpl.accent }} />
                  {tpl.category}
                </span>
                <span className="font-mono text-[10px] text-muted">{tpl.inspiredBy}</span>
              </div>

              <div className="my-auto rounded-xl border border-hairline bg-canvas/90 p-4 shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: tpl.accent }} />
                  <span className="h-2 w-24 rounded bg-primary/80" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="col-span-2 h-10 rounded-lg bg-elevated" />
                  <div className="h-10 rounded-lg bg-elevated" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-sm font-bold text-primary">{tpl.name}</h3>
                <p className="mt-1 text-xs text-secondary">{tpl.description}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(tpl)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0055FF] px-4 py-2 text-xs font-medium text-white hover:bg-[#0044CC] cursor-pointer"
              >
                {copiedId === tpl.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" /> Copy TSX
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
