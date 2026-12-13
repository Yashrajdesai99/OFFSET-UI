import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bookmark, Compass, Sparkles } from 'lucide-react'
import type { UnifiedResource, UserCollection } from '../data/unifiedCatalog'
import type { CuratedResource } from '../types/registry'
import { cn } from '../lib/utils'
import { UnifiedCollectionsView } from './unified/UnifiedCollectionsView'
import { SectionInspoView } from './inspo/SectionInspoView'
import { CuratedMasonryView } from './CuratedMasonryView'

export type CollectionsSubTab = 'saved' | 'inspo' | 'directory'

interface CollectionsHubViewProps {
  initialTab?: CollectionsSubTab
  resources: UnifiedResource[]
  curatedResources: CuratedResource[]
  bookmarkedIds: string[]
  collections: UserCollection[]
  inspoCount: number
  onInspectResource: (item: UnifiedResource) => void
  onToggleBookmark: (id: string) => void
  onClearBookmarks: () => void
  onCreateCollection: (name: string, description: string) => void
  onDeleteCollection: (collectionId: string) => void
  onRemoveFromCollection: (collectionId: string, itemId: string) => void
  onOpenSubmit: () => void
}

export function CollectionsHubView({
  initialTab = 'saved',
  resources,
  curatedResources,
  bookmarkedIds,
  collections,
  inspoCount,
  onInspectResource,
  onToggleBookmark,
  onClearBookmarks,
  onCreateCollection,
  onDeleteCollection,
  onRemoveFromCollection,
  onOpenSubmit,
}: CollectionsHubViewProps) {
  const [subTab, setSubTab] = useState<CollectionsSubTab>(initialTab)

  useEffect(() => {
    setSubTab(initialTab)
  }, [initialTab])

  return (
    <div>
      {/* Clean Sub-Navigation Strip for Collections */}
      <div className="border-b border-hairline bg-surface/50">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: 'saved',
                  label: `Saved & Kits (${bookmarkedIds.length})`,
                  icon: Bookmark,
                },
                {
                  id: 'inspo',
                  label: `Motion & Shader Showcases (${inspoCount})`,
                  icon: Sparkles,
                },
                {
                  id: 'directory',
                  label: `Design Directory (${curatedResources.length})`,
                  icon: Compass,
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon
              const active = subTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubTab(item.id)}
                  className={cn(
                    'btn-tactile relative inline-flex items-center gap-1.5 rounded-[3px] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer',
                    active ? 'text-white' : 'text-secondary hover:text-primary'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="collections-subtab-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[3px] bg-[#0038FF]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
          <span className="hidden font-mono text-[11px] text-muted sm:inline">
            Curated Collections &amp; Attributed Galleries
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={subTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {subTab === 'saved' && (
            <UnifiedCollectionsView
              resources={resources}
              bookmarkedIds={bookmarkedIds}
              collections={collections}
              onInspectResource={onInspectResource}
              onToggleBookmark={onToggleBookmark}
              onClearBookmarks={onClearBookmarks}
              onCreateCollection={onCreateCollection}
              onDeleteCollection={onDeleteCollection}
              onRemoveFromCollection={onRemoveFromCollection}
            />
          )}

          {subTab === 'inspo' && <SectionInspoView />}

          {subTab === 'directory' && (
            <CuratedMasonryView
              resources={curatedResources}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={onToggleBookmark}
              onOpenSubmit={onOpenSubmit}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
