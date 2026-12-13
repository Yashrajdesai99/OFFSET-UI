import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Code2, Copy, Eye, Terminal, X } from 'lucide-react'
import type { UnifiedResource } from '../../data/unifiedCatalog'
import { RealComponentPreviewEngine } from '../preview/RealComponentPreviewEngine'
import { CodeBlockViewer } from './CodeBlockViewer'
import { copyToClipboard } from '../../lib/utils'
import type { PlaygroundTab } from './UnifiedDetailView'

interface QuickInspectModalProps {
  resource: UnifiedResource | null
  onClose: () => void
  onOpenFull: (item: UnifiedResource, tab?: PlaygroundTab) => void
  onNotify?: (title: string, detail?: string) => void
}

export function QuickInspectModal({
  resource,
  onClose,
  onOpenFull,
  onNotify,
}: QuickInspectModalProps) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview')
  const [copiedCli, setCopiedCli] = useState(false)

  useEffect(() => {
    setTab('preview')
    setCopiedCli(false)
  }, [resource?.id])

  useEffect(() => {
    if (!resource) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [resource, onClose])

  if (typeof document === 'undefined') return null

  const codeTabs = resource
    ? resource.filesContent.map((f) => ({
        label: f.relativePath.split('/').pop() || f.targetPath,
        path: f.targetPath,
        content: f.content,
        meta: f.sha256 ? `sha256:${f.sha256.slice(0, 10)}` : undefined,
      }))
    : []

  return createPortal(
    <AnimatePresence>
      {resource && (
        <div
          key={resource.id}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick inspect ${resource.name}`}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="atelier-panel relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[4px] border border-strong bg-surface shadow-2xl"
          >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-[var(--bg-secondary)] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FF3B30]" />
              <div>
                <h2 className="font-display text-base font-medium text-primary">
                  {resource.name}
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  [ {resource.unifiedCategory} · {resource.sourceSlug} · {resource.license} ]
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex rounded-[3px] border border-hairline bg-canvas p-0.5 font-mono text-[10.5px]">
                {(['preview', 'code'] as const).map((tabOption) => {
                  const active = tab === tabOption
                  return (
                    <button
                      key={tabOption}
                      type="button"
                      onClick={() => setTab(tabOption)}
                      className={`btn-tactile relative inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                        active ? 'text-white' : 'text-secondary hover:text-primary'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="quick-inspect-tab"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-[2px] bg-[#0038FF]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {tabOption === 'preview' ? (
                          <>
                            <Eye className="h-3 w-3" /> Preview
                          </>
                        ) : (
                          <>
                            <Code2 className="h-3 w-3" /> Code
                          </>
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={async () => {
                  await copyToClipboard(resource.installReference)
                  setCopiedCli(true)
                  onNotify?.('Copied CLI install command', resource.installReference)
                  setTimeout(() => setCopiedCli(false), 1500)
                }}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-canvas px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-secondary hover:border-strong hover:text-primary cursor-pointer"
              >
                {copiedCli ? (
                  <Check className="h-3 w-3 text-[var(--accent-sage)]" />
                ) : (
                  <Terminal className="h-3 w-3 text-accent" />
                )}
                {copiedCli ? 'Copied' : 'Copy CLI'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenFull(resource, tab)
                }}
                className="inline-flex items-center gap-1 rounded-[3px] bg-[#ECEEEB] px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#090B0C] transition hover:bg-white cursor-pointer"
              >
                Playground <ArrowUpRight className="h-3 w-3" />
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick inspect"
                className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-hairline bg-canvas text-muted hover:border-strong hover:text-primary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                {tab === 'preview' ? (
                  resource.ingestedRef ? (
                    <RealComponentPreviewEngine item={resource.ingestedRef} />
                  ) : (
                    <p className="text-xs text-secondary">{resource.description}</p>
                  )
                ) : codeTabs.length > 0 ? (
                  <CodeBlockViewer files={codeTabs} maxHeightClass="max-h-[55vh]" copyLabel="Copy TSX" />
                ) : (
                  <div className="flex items-center justify-between rounded-2xl border border-hairline bg-canvas p-5 text-xs text-secondary">
                    <span>External attribution reference: {resource.sourceUrl}</span>
                    <Copy className="h-4 w-4 text-muted" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
