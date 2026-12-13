import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  Bookmark,
  Bot,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FolderPlus,
  Home,
  ShieldAlert,
  Terminal,
} from 'lucide-react'
import type { UnifiedResource, UserCollection } from '../../data/unifiedCatalog'
import {
  buildDetailedAgentPrompt,
  buildUsageSnippet,
  extractSourceSymbolsAndProps,
  formatCliCommand,
  type PkgManager,
} from '../../lib/codeUtils'
import { cn, copyToClipboard } from '../../lib/utils'
import { RealComponentPreviewEngine } from '../preview/RealComponentPreviewEngine'
import { SpotlightPanel } from '../ui/SpotlightPanel'
import { CodeBlockViewer, type CodeFileTab } from './CodeBlockViewer'

export type PlaygroundTab = 'preview' | 'code' | 'install' | 'usage'

interface UnifiedDetailViewProps {
  resource: UnifiedResource
  allResources: UnifiedResource[]
  isBookmarked: boolean
  collections: UserCollection[]
  initialTab?: PlaygroundTab
  onBack: () => void
  onSelectResource: (item: UnifiedResource, tab?: PlaygroundTab) => void
  onToggleBookmark: (id: string) => void
  onAddToCollection: (collectionId: string, itemId: string) => void
  onNotify?: (title: string, detail?: string) => void
}

export function UnifiedDetailView({
  resource,
  allResources,
  isBookmarked,
  collections,
  initialTab = 'preview',
  onBack,
  onSelectResource,
  onToggleBookmark,
  onAddToCollection,
  onNotify,
}: UnifiedDetailViewProps) {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>(initialTab)
  const [pkgManager, setPkgManager] = useState<PkgManager>('npm')
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedInstall, setCopiedInstall] = useState(false)
  const [copiedAgent, setCopiedAgent] = useState(false)

  useEffect(() => {
    setActiveTab(initialTab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [resource.id, initialTab])

  const primaryFile = resource.filesContent[0]
  const formattedCli = formatCliCommand(resource.installReference, pkgManager)

  const extracted = useMemo(
    () =>
      primaryFile
        ? extractSourceSymbolsAndProps(primaryFile.content)
        : { exports: [], props: [] },
    [primaryFile]
  )

  const usageSnippet = useMemo(() => buildUsageSnippet(resource), [resource])
  const agentPrompt = useMemo(
    () => buildDetailedAgentPrompt(resource, formattedCli),
    [resource, formattedCli]
  )

  const codeTabs: CodeFileTab[] = useMemo(
    () =>
      resource.filesContent.map((f) => ({
        label: f.relativePath.split('/').pop() || f.targetPath,
        path: f.targetPath,
        content: f.content,
        meta: f.sha256 ? `sha256:${f.sha256.slice(0, 10)}` : undefined,
      })),
    [resource.filesContent]
  )

  const related = useMemo(
    () =>
      allResources
        .filter(
          (r) =>
            r.id !== resource.id &&
            (r.unifiedCategory === resource.unifiedCategory ||
              r.sourceSlug === resource.sourceSlug)
        )
        .slice(0, 4),
    [allResources, resource.id, resource.unifiedCategory, resource.sourceSlug]
  )

  const handleCopyCode = async () => {
    if (!primaryFile) return
    await copyToClipboard(primaryFile.content)
    setCopiedCode(true)
    onNotify?.(`Copied ${resource.name} source`, primaryFile.targetPath)
    setTimeout(() => setCopiedCode(false), 1600)
  }

  const handleCopyInstall = async () => {
    const cmd = formattedCli || resource.installReference
    await copyToClipboard(cmd)
    setCopiedInstall(true)
    onNotify?.(`Copied ${resource.name} CLI`, cmd)
    setTimeout(() => setCopiedInstall(false), 1600)
  }

  const handleCopyAgent = async () => {
    await copyToClipboard(agentPrompt)
    setCopiedAgent(true)
    onNotify?.('Copied AI Agent integration brief', resource.name)
    setTimeout(() => setCopiedAgent(false), 1600)
  }

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-6 pb-20 sm:px-6">
      {/* Breadcrumb + Back */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 hover:text-primary cursor-pointer"
          >
            <Home className="h-3.5 w-3.5" />
          </button>
          <ChevronRight className="h-3 w-3" />
          <button type="button" onClick={onBack} className="hover:text-primary cursor-pointer">
            Components
          </button>
          <ChevronRight className="h-3 w-3" />
          <span className="text-secondary">{resource.unifiedCategory}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="truncate font-medium text-primary">{resource.name}</span>
        </nav>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Explore
        </button>
      </div>

      {/* Exhibition Specimen Banner */}
      <div className="atelier-panel mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-hairline bg-[var(--bg-secondary)] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span className="inline-flex items-center gap-2 text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
            [ SPECIMEN · {resource.unifiedCategory} · {resource.sourceSlug} ]
          </span>
          <span className="hidden text-[#0038FF] dark:text-[#75B8FF] sm:inline">
            {resource.framework} · {resource.animationLibrary}
          </span>
        </div>

        {/* One-Click Copy Stack */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyInstall}
            className="inline-flex items-center gap-1 rounded-[3px] border border-hairline bg-surface px-3 py-1 font-mono text-[10px] text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
          >
            {copiedInstall ? <Check className="h-3 w-3 text-[var(--accent-sage)]" /> : <Terminal className="h-3 w-3 text-accent" />}
            CLI
          </button>
          {primaryFile && (
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1 rounded-[3px] border border-hairline bg-surface px-3 py-1 font-mono text-[10px] text-secondary transition hover:border-strong hover:text-primary cursor-pointer"
            >
              {copiedCode ? <Check className="h-3 w-3 text-[var(--accent-sage)]" /> : <Code2 className="h-3 w-3 text-accent" />}
              TSX
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyAgent}
            className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--accent-primary)]/45 bg-[var(--accent-primary)]/14 px-3 py-1 font-mono text-[10px] text-primary transition hover:bg-[var(--accent-primary)]/24 cursor-pointer"
          >
            {copiedAgent ? <Check className="h-3 w-3 text-[var(--accent-sage)]" /> : <Bot className="h-3 w-3 text-accent" />}
            Agent Brief
          </button>
        </div>
      </div>

      {/* Main Split Playground + Metadata / Agent Sidebar */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Immersive Playground Stage (Preview / Code / Installation / Usage) */}
        <div className="space-y-4 lg:col-span-8">
          {/* Playground Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-hairline bg-surface px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  { id: 'preview', label: 'Preview', icon: Eye },
                  { id: 'code', label: 'Code', icon: Code2 },
                  { id: 'install', label: 'Installation', icon: Download },
                  { id: 'usage', label: 'Usage', icon: FileCode2 },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'btn-tactile relative inline-flex items-center gap-1.5 rounded-[3px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer',
                      active ? 'text-white' : 'text-secondary hover:text-primary'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="detail-playground-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-[3px] bg-[#0038FF]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {resource.filesContent.length > 0 && (
              <span className="font-mono text-[11px] text-muted">
                {resource.filesContent.length} source{' '}
                {resource.filesContent.length === 1 ? 'file' : 'files'}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Tab Panel: PREVIEW */}
              {activeTab === 'preview' && (
            <div>
              {resource.svgMarkup ? (
                <div className="flex min-h-[360px] items-center justify-center rounded-2xl border border-hairline bg-surface p-12">
                  <div
                    className="h-28 w-28 text-primary"
                    dangerouslySetInnerHTML={{ __html: resource.svgMarkup }}
                  />
                </div>
              ) : resource.ingestedRef ? (
                <RealComponentPreviewEngine item={resource.ingestedRef} />
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center gap-3 rounded-2xl border border-hairline bg-surface p-8 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3 py-1 text-xs font-medium text-[var(--accent-coral)]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    {resource.verificationStatus}
                  </span>
                  <h2 className="font-display text-xl font-medium text-primary">
                    {resource.name}
                  </h2>
                  <p className="max-w-md text-xs leading-relaxed text-secondary">
                    {resource.interactionDetails}
                  </p>
                  <a
                    href={resource.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-2 rounded-[3px] bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent-on-primary)] hover:opacity-90"
                  >
                    Visit Original Website <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Tab Panel: CODE */}
          {activeTab === 'code' && (
            <div>
              {codeTabs.length > 0 ? (
                <CodeBlockViewer
                  files={codeTabs}
                  maxHeightClass="max-h-[540px]"
                  copyLabel="Copy Source"
                />
              ) : (
                <div className="rounded-2xl border border-hairline bg-surface p-8 text-xs leading-relaxed text-secondary">
                  Original source code is not mirrored for this entry ({resource.license}). Use the
                  canonical source link in the sidebar to view or license directly from{' '}
                  <span className="text-primary font-medium">{resource.author}</span>.
                </div>
              )}
            </div>
          )}

          {/* Tab Panel: INSTALLATION */}
          {activeTab === 'install' && (
            <div className="space-y-4 rounded-2xl border border-hairline bg-surface p-6">
              <div>
                <h2 className="font-display text-lg font-medium text-primary">
                  CLI Installation
                </h2>
                <p className="mt-1 text-xs text-secondary">
                  Install directly using the registry CLI or inspect required npm peer dependencies
                  below.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-hairline bg-canvas">
                <div className="flex items-center justify-between border-b border-hairline bg-elevated/70 px-3.5 py-2">
                  <div className="flex items-center gap-1">
                    {(['npm', 'pnpm', 'yarn', 'bun'] as const).map((pm) => {
                      const active = pkgManager === pm
                      return (
                        <button
                          key={pm}
                          type="button"
                          onClick={() => setPkgManager(pm)}
                          className={cn(
                            'btn-tactile relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer',
                            active ? 'text-white' : 'text-secondary hover:text-primary'
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="detail-pkg-mgr"
                              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                              className="absolute inset-0 rounded-lg bg-[var(--accent-primary)]"
                            />
                          )}
                          <span className="relative z-10">{pm}</span>
                        </button>
                      )
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyInstall}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-secondary hover:text-primary cursor-pointer"
                  >
                    {copiedInstall ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent-sage)]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy CLI
                      </>
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-2.5 px-4 py-3.5 font-mono text-xs text-primary">
                  <Terminal className="h-4 w-4 shrink-0 text-accent" />
                  <code className="overflow-x-auto">{formattedCli || resource.installReference}</code>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-hairline bg-elevated/40 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    npm Dependencies
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {resource.dependencies.length > 0 ? (
                      resource.dependencies.map((dep) => (
                        <span
                          key={dep}
                          className="rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-primary"
                        >
                          {dep}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-muted">Zero external dependencies</span>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-hairline bg-elevated/40 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Registry Dependencies
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {resource.registryDependencies.length > 0 ? (
                      resource.registryDependencies.map((dep) => (
                        <span
                          key={dep}
                          className="rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-primary"
                        >
                          {dep}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-muted">Standalone registry target</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab Panel: USAGE */}
          {activeTab === 'usage' && (
            <div className="space-y-4">
              <CodeBlockViewer
                files={[
                  {
                    label: 'example.tsx',
                    path: 'example.tsx',
                    language: 'TSX',
                    content: usageSnippet,
                  },
                ]}
                copyLabel="Copy Usage"
              />
              <div className="rounded-2xl border border-hairline bg-surface p-5 text-xs leading-relaxed text-secondary">
                <p className="font-medium text-primary">Integration Guidance</p>
                <p className="mt-1">
                  {resource.interactionDetails} Place the imported files in their matching target
                  path and keep semantic dark/light theme variables (`--background`, `--foreground`,
                  `--border`, `--primary`) configured in your stylesheet.
                </p>
              </div>
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Component Documentation, Attribution & AI Agent Integration */}
        <div className="space-y-4 lg:col-span-4">
          {/* Overview & Attribution Card */}
          <SpotlightPanel className="rounded-[4px] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-[2px] border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
                [ {resource.unifiedCategory} ]
              </span>
              <span
                className={cn(
                  'rounded-[2px] border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                  resource.verificationStatus === 'Verified'
                    ? 'border-[var(--accent-sage)]/30 bg-[var(--accent-sage)]/10 text-[var(--accent-sage)]'
                    : resource.verificationStatus === 'Needs Testing'
                    ? 'border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-accent'
                    : 'border-[var(--accent-coral)]/30 bg-[var(--accent-coral)]/10 text-[var(--accent-coral)]'
                )}
              >
                {resource.verificationStatus}
              </span>
            </div>

            <h1 className="font-display mt-3 text-xl font-semibold text-primary">
              {resource.name}
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-secondary">
              {resource.description}
            </p>

            <dl className="mt-4 space-y-2 border-t border-hairline pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Author</dt>
                <dd className="font-medium text-primary">{resource.author}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Source</dt>
                <dd>
                  <a
                    href={resource.sourceWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    {resource.sourceSlug} <ExternalLink className="h-3 w-3" />
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Framework</dt>
                <dd className="font-mono text-[11px] text-primary">{resource.framework}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Animation</dt>
                <dd className="text-right text-[11px] text-primary">{resource.animationLibrary}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">License</dt>
                <dd className="font-mono text-[11px] text-[var(--accent-sage)]">
                  {resource.license}
                </dd>
              </div>
            </dl>

            {/* Primary Actions */}
            <div className="mt-4 space-y-2 border-t border-hairline pt-4">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-hairline bg-canvas px-3 py-2">
                <code className="truncate font-mono text-[11px] text-primary">
                  <Terminal className="mr-1.5 inline h-3 w-3 text-accent" />
                  {formattedCli || resource.installReference}
                </code>
                <button
                  type="button"
                  onClick={handleCopyInstall}
                  className="shrink-0 rounded-md p-1 text-muted hover:text-primary cursor-pointer"
                  title="Copy install command"
                >
                  {copiedInstall ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(resource.id)}
                  className={cn(
                    'flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-medium transition cursor-pointer',
                    isBookmarked
                      ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/12 text-primary'
                      : 'border-hairline bg-elevated text-secondary hover:border-strong hover:text-primary'
                  )}
                >
                  <Bookmark className={cn('h-3.5 w-3.5', isBookmarked && 'fill-current')} />
                  {isBookmarked ? 'Saved' : 'Save'}
                </button>

                {primaryFile && (
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[3px] bg-[var(--accent-primary)] px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent-on-primary)] hover:opacity-90 cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied Code
                      </>
                    ) : (
                      <>
                        <Code2 className="h-3.5 w-3.5" /> Copy Code
                      </>
                    )}
                  </button>
                )}
              </div>

              {collections.length > 0 && (
                <div className="flex items-center gap-2 pt-1">
                  <FolderPlus className="h-3.5 w-3.5 shrink-0 text-muted" />
                  <select
                    aria-label="Add to collection"
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        onAddToCollection(e.target.value, resource.id)
                        e.target.value = ''
                      }
                    }}
                    className="w-full rounded-xl border border-hairline bg-canvas px-2.5 py-1.5 text-[11px] text-secondary focus:border-[var(--accent-primary)] focus:outline-none"
                  >
                    <option value="">Add to collection…</option>
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} {c.itemIds.includes(resource.id) ? '(Added)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </SpotlightPanel>

          {/* AI Coding Agent Integration Card */}
          <SpotlightPanel className="rounded-[4px] p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-accent">
                <Bot className="h-3.5 w-3.5" /> AI Agent Ready
              </span>
              <span className="font-mono text-[10px] text-muted">Accurate Spec</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              Copy a deterministic prompt containing real package dependencies, target paths,
              exported symbols, and props for your AI coding agent.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={handleCopyAgent}
                className="flex w-full items-center justify-center gap-1.5 rounded-[3px] border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/12 py-2 font-mono text-[11px] uppercase tracking-wider text-primary transition hover:bg-[var(--accent-primary)]/20 cursor-pointer"
              >
                {copiedAgent ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" /> Copied Integration Prompt
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-accent" /> Copy Integration Prompt
                  </>
                )}
              </button>
            </div>
          </SpotlightPanel>
        </div>
      </div>

      {/* Component Documentation & API Reference Section */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[4px] border border-hairline bg-surface p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <h2 className="font-display text-lg font-medium text-primary">
                Documentation &amp; API Reference
              </h2>
              <p className="mt-0.5 text-xs text-secondary">
                Symbols and configuration props inspected directly from the original TSX file.
              </p>
            </div>
            {extracted.exports.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {extracted.exports.map((sym) => (
                  <code
                    key={sym}
                    className="rounded-md border border-hairline bg-elevated px-2 py-0.5 font-mono text-[11px] text-accent"
                  >
                    {sym}
                  </code>
                ))}
              </div>
            )}
          </div>

          {extracted.props.length > 0 ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-wider text-muted">
                    <th className="py-2 pr-4">Prop</th>
                    <th className="py-2 pr-4">Type</th>
                    <th className="py-2 pr-4">Default</th>
                    <th className="py-2">Required</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {extracted.props.map((prop) => (
                    <tr key={prop.name}>
                      <td className="py-2.5 pr-4 font-mono text-primary">{prop.name}</td>
                      <td className="py-2.5 pr-4 font-mono text-[11px] text-accent">{prop.type}</td>
                      <td className="py-2.5 pr-4 font-mono text-[11px] text-secondary">
                        {prop.defaultValue ?? '—'}
                      </td>
                      <td className="py-2.5 font-mono text-[11px] text-muted">
                        {prop.optional ? 'Optional' : 'Required'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-4 space-y-2 text-xs leading-relaxed text-secondary">
              <p>
                <strong className="text-primary">Behavior:</strong> {resource.interactionDetails}
              </p>
              <p>
                <strong className="text-primary">Configuration:</strong> Open the{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('code')}
                  className="text-accent hover:underline cursor-pointer"
                >
                  Code tab
                </button>{' '}
                to inspect inline defaults and Tailwind variant classes.
              </p>
            </div>
          )}
        </div>

        {/* Agent Prompt Preview Card */}
        <div className="rounded-[4px] border border-hairline bg-surface p-6 lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-medium text-primary">
              Agent Integration Prompt
            </h3>
            <button
              type="button"
              onClick={handleCopyAgent}
              className="font-mono text-[11px] text-accent hover:underline cursor-pointer"
            >
              {copiedAgent ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="mt-3 max-h-[260px] overflow-auto rounded-[3px] border border-hairline bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-secondary">
            <code>{agentPrompt}</code>
          </pre>
        </div>
      </section>

      {/* Related Components */}
      {related.length > 0 && (
        <section className="mt-10">
          <h3 className="font-display mb-4 text-base font-medium text-primary">
            Related in {resource.unifiedCategory} &amp; {resource.sourceSlug}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectResource(item, 'preview')}
                className="btn-tactile block h-full w-full rounded-[4px] text-left cursor-pointer"
              >
                <SpotlightPanel hoverLift className="h-full rounded-[4px] p-4 text-left">
                  <p className="text-xs font-medium text-primary">{item.name}</p>
                  <p className="mt-1 line-clamp-2 text-[11px] text-secondary">{item.description}</p>
                  <p className="mt-2 font-mono text-[10px] text-muted">
                    {item.sourceSlug} · {item.unifiedCategory}
                  </p>
                </SpotlightPanel>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
