import { Bookmark, Download, ExternalLink, Layers, Trash2 } from 'lucide-react'
import { CuratedResource, RegistryComponent } from '../types/registry'

interface SavedViewProps {
  components: RegistryComponent[]
  resources: CuratedResource[]
  bookmarkedIds: string[]
  onInspectComponent: (c: RegistryComponent) => void
  onToggleBookmark: (id: string) => void
  onClearBookmarks: () => void
}

export function SavedView({
  components,
  resources,
  bookmarkedIds,
  onInspectComponent,
  onToggleBookmark,
  onClearBookmarks,
}: SavedViewProps) {
  const savedComponents = components.filter((c) => bookmarkedIds.includes(c.id))
  const savedResources = resources.filter((r) => bookmarkedIds.includes(r.id))

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      components: savedComponents.map((c) => ({
        slug: c.slug,
        name: c.name,
        cliCommand: c.cliCommand,
      })),
      resources: savedResources.map((r) => ({
        name: r.name,
        url: r.url,
        category: r.category,
      })),
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'kinetix-saved-registry.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-primary">Saved Collection</h2>
          <p className="mt-1 text-sm text-secondary">
            Your local-first design stack — stored in browser storage, ready to export as JSON.
          </p>
        </div>

        {bookmarkedIds.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-primary hover:border-strong cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-indigo-400" /> Export JSON
            </button>
            <button
              type="button"
              onClick={onClearBookmarks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-rose-400 hover:border-rose-500/40 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear All
            </button>
          </div>
        )}
      </div>

      {savedComponents.length === 0 && savedResources.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline bg-surface/50 py-16 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-muted" />
          <p className="mt-3 text-sm font-medium text-primary">No saved items yet</p>
          <p className="mt-1 text-xs text-secondary">
            Click the bookmark icon on any component or curated directory site to build your kit.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {savedComponents.length > 0 && (
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Saved Components ({savedComponents.length})
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedComponents.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-hairline bg-surface p-4"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectComponent(c)}
                      className="flex items-center gap-3 text-left cursor-pointer"
                    >
                      <Layers className="h-4 w-4 text-indigo-400" />
                      <div>
                        <p className="text-xs font-semibold text-primary hover:text-indigo-400">
                          {c.name}
                        </p>
                        <p className="font-mono text-[10px] text-secondary">{c.cliCommand}</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(c.id)}
                      className="rounded-lg p-1.5 text-indigo-400 hover:bg-elevated cursor-pointer"
                      title="Remove from saved"
                    >
                      <Bookmark className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {savedResources.length > 0 && (
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Saved Directory Sites ({savedResources.length})
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedResources.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between rounded-xl border border-hairline bg-surface p-4"
                  >
                    <div>
                      <p className="text-xs font-semibold text-primary">{r.name}</p>
                      <p className="font-mono text-[10px] text-muted">{r.domain}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-hairline p-1.5 text-secondary hover:text-primary"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(r.id)}
                        className="rounded-lg p-1.5 text-indigo-400 hover:bg-elevated cursor-pointer"
                      >
                        <Bookmark className="h-4 w-4 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
