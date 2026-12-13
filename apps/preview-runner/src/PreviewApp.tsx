import React, { Suspense } from 'react'
import { renderOriginalComponentById } from '../../../src/components/preview/originalPreviewRegistry'

class RunnerErrorBoundary extends React.Component<
  { children: React.ReactNode; id: string },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode; id: string }) {
    super(props)
    this.state = { hasError: false, message: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Preview runner exception' }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-6 text-center text-xs text-amber-300">
          <p className="font-semibold">Isolated Runner Caught Error ({this.props.id})</p>
          <p className="font-mono opacity-80">{this.state.message}</p>
        </div>
      )
    }
    return this.props.children
  }
}

export function PreviewApp() {
  const params = new URLSearchParams(window.location.search)
  const id = params.get('id') || 'eldoraui--clerk-otp'
  const theme = params.get('theme') === 'light' ? 'light' : 'dark'

  const node = renderOriginalComponentById(id)

  return (
    <div
      className={
        theme === 'dark'
          ? 'dark flex min-h-screen w-full items-center justify-center bg-[#09090b] p-4 text-zinc-100'
          : 'flex min-h-screen w-full items-center justify-center bg-white p-4 text-zinc-950'
      }
    >
      {node ? (
        <RunnerErrorBoundary id={id}>
          <Suspense
            fallback={
              <div className="text-xs text-zinc-400">
                Loading isolated component {id}…
              </div>
            }
          >
            <div className="flex w-full items-center justify-center">{node}</div>
          </Suspense>
        </RunnerErrorBoundary>
      ) : (
        <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-6 text-center text-xs text-zinc-300">
          No preview registered in isolated runner for <code className="font-mono">{id}</code>
        </div>
      )}
    </div>
  )
}
