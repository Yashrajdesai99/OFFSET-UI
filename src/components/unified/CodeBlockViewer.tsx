import { useId, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Check, Copy, FileCode2 } from 'lucide-react'
import { detectFileLanguage, tokenizeCodeLine, type CodeLanguage } from '../../lib/codeUtils'
import { cn, copyToClipboard } from '../../lib/utils'

export interface CodeFileTab {
  label: string
  path?: string
  language?: CodeLanguage
  content: string
  meta?: string
}

interface CodeBlockViewerProps {
  files: CodeFileTab[]
  initialIndex?: number
  maxHeightClass?: string
  className?: string
  copyLabel?: string
}

const TOKEN_CLASSES: Record<string, string> = {
  plain: 'text-[var(--code-text)]',
  comment: 'text-[var(--code-comment)] italic',
  string: 'text-[var(--code-string)]',
  keyword: 'text-[var(--code-keyword)] font-medium',
  type: 'text-[var(--code-type)]',
  number: 'text-[var(--code-number)]',
  tag: 'text-[var(--code-tag)]',
}

export function CodeBlockViewer({
  files,
  initialIndex = 0,
  maxHeightClass = 'max-h-[480px]',
  className,
  copyLabel = 'Copy Code',
}: CodeBlockViewerProps) {
  const [selectedIdx, setSelectedIdx] = useState(initialIndex)
  const [copied, setCopied] = useState(false)
  const tabLayoutId = useId()

  const safeIdx = selectedIdx < files.length ? selectedIdx : 0
  const active = files[safeIdx]
  const language = active?.language ?? detectFileLanguage(active?.path ?? active?.label)

  const lines = useMemo(() => {
    if (!active?.content) return []
    return active.content.split('\n')
  }, [active?.content])

  const handleCopy = async () => {
    if (!active?.content) return
    await copyToClipboard(active.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  if (!active) {
    return null
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[4px] border border-hairline bg-[var(--code-bg)] text-[var(--code-text)]',
        className
      )}
    >
      {/* Header bar: File Tabs + Language Indicator + Copy Feedback */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-[var(--code-header)] px-3.5 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto no-scrollbar">
          <FileCode2 className="h-3.5 w-3.5 shrink-0 text-accent" />
          {files.map((file, idx) => {
            const active = idx === safeIdx
            return (
              <button
                key={`${file.label}-${idx}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  'relative shrink-0 rounded-[3px] px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 cursor-pointer',
                  active ? 'text-primary font-medium' : 'text-secondary hover:text-primary'
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`code-tab-${tabLayoutId}`}
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[3px] border border-strong bg-surface"
                  />
                )}
                <span className="relative z-10">{file.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {active.meta && (
            <span className="hidden font-mono text-[10px] text-muted sm:inline">
              {active.meta}
            </span>
          )}
          <span className="rounded-[3px] border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-secondary">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-primary hover:border-[var(--accent-primary)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[var(--accent-sage)]" />
                <span className="text-[var(--accent-sage)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3 text-accent" />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Syntax-highlighted Code Body */}
      <div className={cn('overflow-auto p-4 font-mono text-[12px] leading-[1.65]', maxHeightClass)}>
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeCodeLine(line)
              return (
                <tr key={lineIdx} className="hover:bg-black/[0.03] dark:hover:bg-white/[0.03]">
                  <td className="w-10 select-none pr-4 text-right align-top text-[11px] text-muted">
                    {lineIdx + 1}
                  </td>
                  <td className="whitespace-pre align-top">
                    {tokens.length > 0 ? (
                      tokens.map((seg, segIdx) => (
                        <span key={segIdx} className={TOKEN_CLASSES[seg.kind] ?? TOKEN_CLASSES.plain}>
                          {seg.text}
                        </span>
                      ))
                    ) : (
                      <span>{' '}</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
