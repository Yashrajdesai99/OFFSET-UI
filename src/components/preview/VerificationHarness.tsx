import React, { Suspense, useEffect, useRef, useState } from 'react'
import { INGESTED_CATALOG, type IngestedCatalogItem } from '../../data/ingestedCatalog'
import { renderOriginalComponentById } from './originalPreviewRegistry'

interface TestResult {
  id: string
  name: string
  sourceSlug: string
  rendered: boolean
  desktopWidth: number
  desktopHeight: number
  mobileWidth: number
  mobileHeight: number
  interactionTested: boolean
  error: string | null
  status: 'Verified' | 'Unavailable'
}

class HarnessBoundary extends React.Component<
  { onError: (msg: string) => void; children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { onError: (msg: string) => void; children: React.ReactNode }) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: Error) {
    this.props.onError(error?.message || 'Runtime render error')
  }
  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

export function VerificationHarness() {
  const codeItems = INGESTED_CATALOG.filter((i) => i.previewAvailable)
  const [idx, setIdx] = useState(0)
  const [mobileMode, setMobileMode] = useState(false)
  const [results, setResults] = useState<TestResult[]>([])
  const [done, setDone] = useState(false)
  const runtimeErrorRef = useRef<string | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const current: IngestedCatalogItem | undefined = codeItems[idx]

  useEffect(() => {
    if (!current || done) return
    runtimeErrorRef.current = null
    setMobileMode(false)

    let cancelled = false

    const runCheck = async () => {
      // Wait for lazy chunk + initial animation frame
      await new Promise((r) => setTimeout(r, 350))
      if (cancelled) return

      const el = stageRef.current
      const desktopRect = el?.getBoundingClientRect() ?? { width: 0, height: 0 }

      // Test an interactive click if any button/tab exists inside the original component
      let interactionTested = false
      const interactiveBtn = el?.querySelector('button, [role="tab"], input, textarea') as HTMLElement | null
      if (interactiveBtn) {
        try {
          interactiveBtn.click()
          interactionTested = true
        } catch (err) {
          runtimeErrorRef.current = err instanceof Error ? err.message : 'Interaction error'
        }
      }

      // Switch to 375px Mobile preview width and measure
      setMobileMode(true)
      await new Promise((r) => setTimeout(r, 200))
      if (cancelled) return

      const mobileRect = stageRef.current?.getBoundingClientRect() ?? { width: 0, height: 0 }
      const err = runtimeErrorRef.current
      const rendered = !err && desktopRect.height > 10 && mobileRect.height > 10

      setResults((prev) => [
        ...prev,
        {
          id: current.id,
          name: current.name,
          sourceSlug: current.sourceSlug,
          rendered,
          desktopWidth: Math.round(desktopRect.width),
          desktopHeight: Math.round(desktopRect.height),
          mobileWidth: Math.round(mobileRect.width),
          mobileHeight: Math.round(mobileRect.height),
          interactionTested,
          error: err,
          status: rendered ? 'Verified' : 'Unavailable',
        },
      ])

      if (idx + 1 < codeItems.length) {
        setIdx((i) => i + 1)
      } else {
        setDone(true)
      }
    }

    runCheck()
    return () => {
      cancelled = true
    }
  }, [idx, current, done, codeItems.length])

  const passedCount = results.filter((r) => r.status === 'Verified').length

  return (
    <div className="mx-auto max-w-5xl px-6 py-8 text-primary">
      <h1 className="font-display text-2xl font-bold">
        Phase 7 Component Runtime Verification Harness
      </h1>
      <p className="mt-1 text-xs text-secondary" data-testid="verify-progress">
        {done
          ? `COMPLETE: ${passedCount}/${codeItems.length} Verified`
          : `Testing ${idx + 1}/${codeItems.length}: ${current?.id}`}
      </p>

      {!done && current && (
        <div className="mt-6 rounded-2xl border border-hairline bg-surface p-6">
          <div
            ref={stageRef}
            style={{ width: mobileMode ? 375 : '100%' }}
            className="mx-auto flex min-h-[120px] items-center justify-center overflow-hidden rounded-xl border border-hairline bg-canvas p-4"
          >
            <HarnessBoundary
              key={`${current.id}-${mobileMode ? 'm' : 'd'}`}
              onError={(msg) => {
                runtimeErrorRef.current = msg
              }}
            >
              <Suspense fallback={<div className="text-xs text-muted">Loading chunk…</div>}>
                {renderOriginalComponentById(current.id)}
              </Suspense>
            </HarnessBoundary>
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-hairline bg-surface">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-hairline bg-elevated text-muted">
            <tr>
              <th className="px-3 py-2">Component ID</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2">Desktop</th>
              <th className="px-3 py-2">Mobile (375px)</th>
              <th className="px-3 py-2">Interaction</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {results.map((r) => (
              <tr key={r.id}>
                <td className="px-3 py-2 font-mono">{r.id}</td>
                <td className="px-3 py-2">{r.sourceSlug}</td>
                <td className="px-3 py-2 font-mono">
                  {r.desktopWidth}×{r.desktopHeight}
                </td>
                <td className="px-3 py-2 font-mono">
                  {r.mobileWidth}×{r.mobileHeight}
                </td>
                <td className="px-3 py-2">{r.interactionTested ? 'Clicked' : 'Render/Motion'}</td>
                <td className="px-3 py-2 font-semibold">
                  {r.status}
                  {r.error ? ` (${r.error})` : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
