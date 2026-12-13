import { useState } from 'react'
import {
  Bookmark,
  Download,
  ExternalLink,
  FolderOpen,
  FolderPlus,
  Layers,
  Trash2,
  X,
} from 'lucide-react'
import type { UnifiedResource, UserCollection } from '../../data/unifiedCatalog'
import { cn } from '../../lib/utils'

interface UnifiedCollectionsViewProps {
  resources: UnifiedResource[]
  bookmarkedIds: string[]
  collections: UserCollection[]
  onInspectResource: (item: UnifiedResource) => void
  onToggleBookmark: (id: string) => void
  onClearBookmarks: () => void
  onCreateCollection: (name: string, description: string) => void
  onDeleteCollection: (collectionId: string) => void
  onRemoveFromCollection: (collectionId: string, itemId: string) => void
}

export function UnifiedCollectionsView({
  resources,
  bookmarkedIds,
  collections,
  onInspectResource,
  onToggleBookmark,
  onClearBookmarks,
  onCreateCollection,
  onDeleteCollection,
  onRemoveFromCollection,
}: UnifiedCollectionsViewProps) {
  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')

  const bookmarkedItems = resources.filter((r) => bookmarkedIds.includes(r.id))

  const handleExportJson = (title: string, items: UnifiedResource[]) => {
    const payload = {
      collection: title,
      exportedAt: new Date().toISOString(),
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        category: i.unifiedCategory,
        sourceWebsite: i.sourceWebsite,
        sourceUrl: i.sourceUrl,
        author: i.author,
        license: i.license,
        verificationStatus: i.verificationStatus,
        installReference: i.installReference,
      })),
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    onCreateCollection(newName.trim(), newDesc.trim() || 'Curated UI resource collection')
    setNewName('')
    setNewDesc('')
  }

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">
            Launch Kits &amp; Saved Specimens
          </h2>
          <p className="mt-1 text-sm text-secondary">
            Organize authentic React &amp; WebGL implementations and design references into
            exportable project collections.
          </p>
        </div>

        {bookmarkedItems.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleExportJson('saved-bookmarks', bookmarkedItems)}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-primary hover:border-strong cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#0038FF] dark:text-[#75B8FF]" /> Export JSON
            </button>
            <button
              type="button"
              onClick={onClearBookmarks}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#FF3B30] hover:border-[#FF3B30]/40 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear Bookmarks
            </button>
          </div>
        )}
      </div>

      {/* Create Collection Form */}
      <form
        onSubmit={handleCreate}
        className="mb-8 grid grid-cols-1 gap-3 rounded-[4px] border border-hairline bg-surface p-4 sm:grid-cols-12"
      >
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New launch kit name (e.g. Optical AI Kit)"
          className="rounded-[3px] border border-hairline bg-canvas px-3.5 py-2 font-mono text-xs text-primary placeholder:text-muted focus:border-[#0038FF] focus:outline-none sm:col-span-4"
        />
        <input
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
          placeholder="Short description (optional)"
          className="rounded-[3px] border border-hairline bg-canvas px-3.5 py-2 text-xs text-primary placeholder:text-muted focus:border-[#0038FF] focus:outline-none sm:col-span-6"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-[3px] bg-[#0038FF] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-white hover:opacity-90 cursor-pointer sm:col-span-2"
        >
          <FolderPlus className="h-3.5 w-3.5" /> Create Kit
        </button>
      </form>

      {/* Named Collections */}
      <div className="mb-10 space-y-5">
        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          [ LAUNCH KITS ({collections.length}) ]
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {collections.map((col) => {
            const items = resources.filter((r) => col.itemIds.includes(r.id))
            return (
              <div
                key={col.id}
                className="flex flex-col justify-between rounded-[4px] border border-hairline bg-surface p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <FolderOpen className="h-4 w-4 text-[#0038FF] dark:text-[#75B8FF]" />
                      <div>
                        <h4 className="font-display text-sm font-medium text-primary">{col.name}</h4>
                        <p className="text-[11px] text-secondary">{col.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleExportJson(col.name, items)}
                        title="Export collection JSON"
                        className="rounded-[3px] p-1.5 text-muted hover:bg-elevated hover:text-primary cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCollection(col.id)}
                        title="Delete collection"
                        className="rounded-[3px] p-1.5 text-muted hover:bg-elevated hover:text-[#FF3B30] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {items.length === 0 ? (
                    <p className="mt-4 rounded-[3px] border border-dashed border-hairline p-4 text-center font-mono text-[11px] text-muted">
                      Use the folder button on any explorer specimen to add items here.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-2">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-[3px] border border-hairline bg-canvas px-3 py-2"
                        >
                          <button
                            type="button"
                            onClick={() => onInspectResource(item)}
                            className="min-w-0 flex-1 text-left cursor-pointer"
                          >
                            <p className="truncate text-xs font-medium text-primary hover:text-[#0038FF] dark:hover:text-[#75B8FF]">
                              {item.name}
                            </p>
                            <p className="truncate font-mono text-[10px] text-muted">
                              {item.sourceSlug} · {item.verificationStatus}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveFromCollection(col.id, item.id)}
                            className="rounded p-1 text-muted hover:text-rose-400 cursor-pointer"
                            title="Remove from collection"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bookmarked Items */}
      <div>
        <h3 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          [ SAVED SPECIMENS ({bookmarkedItems.length}) ]
        </h3>

        {bookmarkedItems.length === 0 ? (
          <div className="rounded-[4px] border border-dashed border-hairline bg-surface/50 py-14 text-center">
            <Bookmark className="mx-auto h-7 w-7 text-muted" />
            <p className="mt-2.5 text-sm font-medium text-primary">No bookmarks yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarkedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-[4px] border border-hairline bg-surface p-4"
              >
                <button
                  type="button"
                  onClick={() => onInspectResource(item)}
                  className="flex min-w-0 items-center gap-3 text-left cursor-pointer"
                >
                  <Layers className="h-4 w-4 shrink-0 text-[#0038FF] dark:text-[#75B8FF]" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-primary hover:text-[#0038FF] dark:hover:text-[#75B8FF]">
                      {item.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted">
                      {item.unifiedCategory} · {item.verificationStatus}
                    </p>
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-1">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[3px] border border-hairline p-1.5 text-muted hover:text-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.id)}
                    className={cn(
                      'rounded-[3px] p-1.5 text-[#0038FF] dark:text-[#75B8FF] hover:bg-elevated cursor-pointer'
                    )}
                  >
                    <Bookmark className="h-4 w-4 fill-current" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
