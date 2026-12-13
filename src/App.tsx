import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { setGlassTempo } from '@/components/liquid-glass'
import { REGISTRY_COMPONENTS } from './data/componentsData'
import { CURATED_RESOURCES } from './data/directoryData'
import {
  UNIFIED_RESOURCES,
  type UnifiedResource,
  type UserCollection,
  type UnifiedCategory,
} from './data/unifiedCatalog'
import { AppRoute, CuratedResource, RegistryComponent } from './types/registry'
import { Navbar } from './components/Navbar'
import { HomeView } from './components/HomeView'
import { UnifiedCatalogView } from './components/unified/UnifiedCatalogView'
import { UnifiedDetailView, type PlaygroundTab } from './components/unified/UnifiedDetailView'
import { CollectionsHubView, type CollectionsSubTab } from './components/CollectionsHubView'
import { DocsView } from './components/DocsView'
import { INSPIRED_COMPONENTS } from './data/sectionInspoData'
import { VerificationHarness } from './components/preview/VerificationHarness'
import { CommandPaletteModal, SubmitModal } from './components/CommandAndSubmitModals'
import { QuickInspectModal } from './components/unified/QuickInspectModal'
import { ToastBanner, type ToastNotice } from './components/ui/ToastBanner'
import { tesseraAudio } from './lib/audioSynth'

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const DEFAULT_COLLECTIONS: UserCollection[] = [
  {
    id: 'col-saas-essentials',
    name: 'SaaS Launch Kit',
    description: 'Verified MIT components and reference sites for SaaS marketing & dashboards.',
    itemIds: ['kokonutui--particle-button', 'smoothui--header-1', 'cult-ui--dynamic-island'],
    createdAt: '2026-12-10T00:00:00.000Z',
  },
]

setGlassTempo('quick')

export function App() {
  const isVerifyMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('verify') === 'all'

  if (isVerifyMode) {
    return (
      <div className="min-h-screen bg-canvas text-primary dark">
        <VerificationHarness />
      </div>
    )
  }

  const [isDark, setIsDark] = useState<boolean>(() => loadStorage('tessera_dark_v1', true))
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false)
  const [route, setRoute] = useState<AppRoute>('home')
  const [explorerCategory, setExplorerCategory] = useState<UnifiedCategory>('All')
  const [collectionsTab, setCollectionsTab] = useState<CollectionsSubTab>('saved')
  const [selectedUnified, setSelectedUnified] = useState<UnifiedResource | null>(null)
  const [detailTab, setDetailTab] = useState<PlaygroundTab>('preview')
  const [toastNotice, setToastNotice] = useState<ToastNotice | null>(null)

  const notifyToast = (title: string, detail?: string) => {
    const id = Date.now()
    setToastNotice({ id, title, detail })
    window.setTimeout(() => {
      setToastNotice((prev) => (prev?.id === id ? null : prev))
    }, 2200)
  }

  const toggleSound = () => {
    const next = tesseraAudio.toggle()
    setSoundEnabled(next)
    notifyToast(
      next ? 'Harmonic Matrix Audio Enabled' : 'Matrix Audio Muted',
      next ? 'Hover over matrix tiles to synthesize tones' : undefined
    )
  }

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadStorage('uirl_bookmarks_v1', [
      'kokonutui--particle-button',
      'originkit--satin-crescent-bloom',
      'cult-ui--dynamic-island',
    ])
  )
  const [collections, setCollections] = useState<UserCollection[]>(() =>
    loadStorage('uirl_collections_v1', DEFAULT_COLLECTIONS)
  )
  const [userComponents, setUserComponents] = useState<RegistryComponent[]>(() =>
    loadStorage('kinetix_user_components', [])
  )
  const [userResources, setUserResources] = useState<CuratedResource[]>(() =>
    loadStorage('kinetix_user_resources', [])
  )

  const [commandOpen, setCommandOpen] = useState(false)
  const [submitOpen, setSubmitOpen] = useState(false)
  const [quickInspectHome, setQuickInspectHome] = useState<UnifiedResource | null>(null)

  const allComponents = useMemo(
    () => [...userComponents, ...REGISTRY_COMPONENTS],
    [userComponents]
  )
  const allResources = useMemo(
    () => [...userResources, ...CURATED_RESOURCES],
    [userResources]
  )
  const allUnified = useMemo(() => {
    const customMapped: UnifiedResource[] = userResources.map((r) => ({
      id: r.id,
      slug: r.id,
      name: r.name,
      category: 'Design Inspiration',
      unifiedCategory: 'Design Inspiration',
      sourceWebsite: r.url,
      sourceSlug: r.domain,
      author: r.name,
      sourceUrl: r.url,
      ingestionType: 'reference-only',
      installReference: r.url,
      framework: 'Framework-Agnostic',
      dependencies: [],
      registryDependencies: [],
      animationLibrary: 'Reference Gallery',
      interactionDetails: 'User-submitted design resource link.',
      license: 'See Original Source',
      licenseStatus: 'reference-only',
      previewAvailable: false,
      verificationStatus: 'Reference Only',
      description: r.description,
      originalFiles: [],
      filesContent: [],
      ingestedAt: new Date().toISOString(),
      tags: r.highlights.map((h) => h.toLowerCase()),
      accent: r.accent,
      isOriginalCode: false,
    }))
    return [...customMapped, ...UNIFIED_RESOURCES]
  }, [userResources])

  const interactiveCount = useMemo(
    () => allUnified.filter((u) => u.previewAvailable && u.isOriginalCode).length,
    [allUnified]
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('tessera_dark_v1', JSON.stringify(isDark))
  }, [isDark])

  useEffect(() => {
    localStorage.setItem('uirl_bookmarks_v1', JSON.stringify(bookmarkedIds))
  }, [bookmarkedIds])

  useEffect(() => {
    localStorage.setItem('uirl_collections_v1', JSON.stringify(collections))
  }, [collections])

  useEffect(() => {
    localStorage.setItem('kinetix_user_components', JSON.stringify(userComponents))
  }, [userComponents])

  useEffect(() => {
    localStorage.setItem('kinetix_user_resources', JSON.stringify(userResources))
  }, [userResources])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [route, selectedUnified])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleBookmark = (id: string) => {
    const exists = bookmarkedIds.includes(id)
    setBookmarkedIds((prev) =>
      exists ? prev.filter((item) => item !== id) : [...prev, id]
    )
    const found = allUnified.find((u) => u.id === id)
    notifyToast(
      exists ? 'Removed from Favourites' : 'Saved to Favourites',
      found?.name ?? id
    )
  }

  const handleAddToCollection = (collectionId: string, itemId: string) => {
    setCollections((prev) =>
      prev.map((col) =>
        col.id === collectionId && !col.itemIds.includes(itemId)
          ? { ...col, itemIds: [...col.itemIds, itemId] }
          : col
      )
    )
  }

  const handleRemoveFromCollection = (collectionId: string, itemId: string) => {
    setCollections((prev) =>
      prev.map((col) =>
        col.id === collectionId
          ? { ...col, itemIds: col.itemIds.filter((id) => id !== itemId) }
          : col
      )
    )
  }

  const handleCreateCollection = (name: string, description: string) => {
    const col: UserCollection = {
      id: `col-${Date.now()}`,
      name,
      description,
      itemIds: [],
      createdAt: new Date().toISOString(),
    }
    setCollections((prev) => [col, ...prev])
  }

  const handleDeleteCollection = (collectionId: string) => {
    setCollections((prev) => prev.filter((c) => c.id !== collectionId))
  }

  const openUnifiedResource = (resource: UnifiedResource, initialTab: PlaygroundTab = 'preview') => {
    setRoute('library')
    setSelectedUnified(resource)
    setDetailTab(initialTab)
  }

  const openCollectionsSection = (sub: CollectionsSubTab = 'saved') => {
    setSelectedUnified(null)
    setCollectionsTab(sub)
    setRoute('collections')
  }

  const isCollectionsRoute =
    route === 'collections' || route === 'saved' || route === 'inspo' || route === 'curated'

  const effectiveCollectionsSubTab: CollectionsSubTab =
    route === 'inspo' ? 'inspo' : route === 'curated' ? 'directory' : collectionsTab

  const routeKey =
    route === 'library' && selectedUnified ? `detail-${selectedUnified.id}` : route

  const { scrollYProgress } = useScroll()
  const scrollScale = useSpring(scrollYProgress, { stiffness: 220, damping: 28, restDelta: 0.001 })

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-primary flex flex-col transition-colors duration-200">
        {/* Precision Cobalt Reading Gauge on Inner Pages */}
        {route !== 'home' && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollScale }}
            className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#0038FF]"
          />
        )}

        {/* Inner Route Sticky Optical HUD Bar (Home owns full-bleed integrated HUD at y=0) */}
        {route !== 'home' && (
          <Navbar
            route={route}
            onNavigate={(r) => {
              setRoute(r)
              setSelectedUnified(null)
              if (r === 'collections') setCollectionsTab('saved')
            }}
            onOpenCommand={() => setCommandOpen(true)}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            isDark={isDark}
            onToggleTheme={() => setIsDark((d) => !d)}
            savedCount={bookmarkedIds.length}
          />
        )}

        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={routeKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {route === 'home' && (
                <HomeView
                  isDark={isDark}
                  unifiedResources={allUnified}
                  inspoCount={INSPIRED_COMPONENTS.length}
                  curatedCount={allResources.length}
                  bookmarkedIds={bookmarkedIds}
                  soundEnabled={soundEnabled}
                  onToggleSound={toggleSound}
                  onNavigate={(r) => {
                    setRoute(r)
                    setSelectedUnified(null)
                  }}
                  onBrowseLibrary={(cat = 'All') => {
                    setExplorerCategory(cat)
                    setRoute('library')
                    setSelectedUnified(null)
                  }}
                  onOpenCommand={() => setCommandOpen(true)}
                  onOpenDocs={() => {
                    setRoute('docs')
                    setSelectedUnified(null)
                  }}
                  onOpenInspo={() => openCollectionsSection('inspo')}
                  onOpenCurated={() => openCollectionsSection('directory')}
                  onOpenCollections={() => openCollectionsSection('saved')}
                  onOpenUnified={(u, tab) => openUnifiedResource(u, tab)}
                  onQuickInspect={(u) => setQuickInspectHome(u)}
                  onNotify={notifyToast}
                />
              )}

              {route === 'library' && selectedUnified && (
                <UnifiedDetailView
                  resource={selectedUnified}
                  allResources={allUnified}
                  isBookmarked={bookmarkedIds.includes(selectedUnified.id)}
                  collections={collections}
                  initialTab={detailTab}
                  onBack={() => setSelectedUnified(null)}
                  onSelectResource={(u, tab) => openUnifiedResource(u, tab)}
                  onToggleBookmark={toggleBookmark}
                  onAddToCollection={handleAddToCollection}
                  onNotify={notifyToast}
                />
              )}

              {route === 'library' && !selectedUnified && (
                <UnifiedCatalogView
                  resources={allUnified}
                  initialCategory={explorerCategory}
                  bookmarkedIds={bookmarkedIds}
                  collections={collections}
                  onOpenResource={(u, tab) => openUnifiedResource(u, tab)}
                  onToggleBookmark={toggleBookmark}
                  onAddToCollection={handleAddToCollection}
                  onOpenCommand={() => setCommandOpen(true)}
                  onNotify={notifyToast}
                />
              )}

              {route === 'docs' && (
                <DocsView
                  componentCount={interactiveCount}
                  inspoCount={INSPIRED_COMPONENTS.length}
                  directoryCount={allResources.length}
                  onBrowseComponents={() => {
                    setRoute('library')
                    setSelectedUnified(null)
                  }}
                  onOpenCollections={() => openCollectionsSection('saved')}
                />
              )}

              {isCollectionsRoute && (
                <CollectionsHubView
                  initialTab={effectiveCollectionsSubTab}
                  resources={allUnified}
                  curatedResources={allResources}
                  bookmarkedIds={bookmarkedIds}
                  collections={collections}
                  inspoCount={INSPIRED_COMPONENTS.length}
                  onInspectResource={(u) => openUnifiedResource(u, 'preview')}
                  onToggleBookmark={toggleBookmark}
                  onClearBookmarks={() => setBookmarkedIds([])}
                  onCreateCollection={handleCreateCollection}
                  onDeleteCollection={handleDeleteCollection}
                  onRemoveFromCollection={handleRemoveFromCollection}
                  onOpenSubmit={() => setSubmitOpen(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Minimal Optical Hairline Footer (Inner Pages & Full Document End) */}
        {route !== 'home' && (
          <footer className="relative z-10 border-t border-hairline bg-canvas">
            <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-8 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="text-sm font-bold tracking-[-0.02em] text-primary"
                  style={{ fontFamily: '"Encode Sans", sans-serif' }}
                >
                  Tessera
                </span>
                <span>—</span>
                <span>[ LIVING UI INSTRUMENT · {interactiveCount} LIVE SPECIMENS · 73 SOURCES ]</span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => {
                    setRoute('library')
                    setSelectedUnified(null)
                  }}
                  className="transition hover:text-primary cursor-pointer"
                >
                  [ EXPLORE ]
                </button>
                <button
                  type="button"
                  onClick={() => openCollectionsSection('inspo')}
                  className="transition hover:text-primary cursor-pointer"
                >
                  [ EXHIBITIONS ({INSPIRED_COMPONENTS.length}) ]
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRoute('docs')
                    setSelectedUnified(null)
                  }}
                  className="transition hover:text-primary cursor-pointer"
                >
                  [ DOCS ]
                </button>

                <div className="inline-flex items-center border border-hairline bg-surface p-0.5 text-[10px]">
                  <button
                    type="button"
                    onClick={() => setIsDark(true)}
                    className={`px-2 py-1 transition cursor-pointer ${
                      isDark ? 'bg-elevated text-primary font-semibold' : 'text-muted hover:text-primary'
                    }`}
                  >
                    OBSIDIAN
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDark(false)}
                    className={`px-2 py-1 transition cursor-pointer ${
                      !isDark ? 'bg-elevated text-primary font-semibold' : 'text-muted hover:text-primary'
                    }`}
                  >
                    DAYLIGHT
                  </button>
                </div>
              </div>
            </div>
          </footer>
        )}

        <CommandPaletteModal
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          components={allComponents}
          resources={allResources}
          unifiedResources={allUnified}
          onSelectComponent={() => {
            setRoute('library')
            setSelectedUnified(null)
          }}
          onSelectUnifiedResource={(u) => openUnifiedResource(u, 'preview')}
        />

        <SubmitModal
          open={submitOpen}
          onClose={() => setSubmitOpen(false)}
          onAddResource={(r) => {
            setUserResources((prev) => [r, ...prev])
            openCollectionsSection('directory')
          }}
          onAddComponent={(c) => {
            setUserComponents((prev) => [c, ...prev])
            setRoute('library')
          }}
        />
        <QuickInspectModal
          resource={quickInspectHome}
          onClose={() => setQuickInspectHome(null)}
          onOpenFull={(item, tab) => openUnifiedResource(item, tab)}
          onNotify={notifyToast}
        />
        <ToastBanner notice={toastNotice} />
      </div>
    </MotionConfig>
  )
}

export default App
