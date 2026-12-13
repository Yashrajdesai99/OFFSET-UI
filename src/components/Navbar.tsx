import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  BookOpen,
  Command,
  Compass,
  FolderKanban,
  Github,
  Home,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { AppRoute } from '../types/registry'
import { cn } from '../lib/utils'

interface NavbarProps {
  route: AppRoute
  onNavigate: (r: AppRoute) => void
  onOpenCommand: () => void
  soundEnabled: boolean
  onToggleSound: () => void
  isDark: boolean
  onToggleTheme: () => void
  savedCount: number
}

interface NavItemConfig {
  id: AppRoute
  label: string
  bracketLabel: string
  icon: typeof Compass
  matchRoutes: AppRoute[]
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'home', label: 'Overview', bracketLabel: '[ MATRIX ]', icon: Home, matchRoutes: ['home'] },
  { id: 'library', label: 'Explore', bracketLabel: '[ EXPLORE ]', icon: Compass, matchRoutes: ['library'] },
  {
    id: 'collections',
    label: 'Kits & Sources',
    bracketLabel: '[ KITS ]',
    icon: FolderKanban,
    matchRoutes: ['collections', 'saved', 'inspo', 'curated'],
  },
  { id: 'docs', label: 'Docs', bracketLabel: '[ DOCS ]', icon: BookOpen, matchRoutes: ['docs'] },
]

export function Navbar({
  route,
  onNavigate,
  onOpenCommand,
  soundEnabled,
  onToggleSound,
  isDark,
  onToggleTheme,
  savedCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (r: AppRoute) => {
    onNavigate(r)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Tessera Lockup + Optical Nav */}
        <div className="flex min-w-0 items-center gap-4 lg:gap-5">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex shrink-0 flex-col whitespace-nowrap text-left transition hover:opacity-85 cursor-pointer"
          >
            <span
              className="whitespace-nowrap text-lg font-bold leading-none tracking-[-0.025em] text-primary"
              style={{ fontFamily: '"Encode Sans", sans-serif' }}
            >
              Tessera
            </span>
            <span className="mt-1 whitespace-nowrap font-mono text-[9.5px] tracking-[0.15em] text-muted">
              [ LIVING UI MATRIX ]
            </span>
          </button>

          <span aria-hidden="true" className="hidden h-5 w-px shrink-0 bg-[var(--border-hairline)] lg:block" />

          <nav aria-label="Primary navigation" className="hidden shrink-0 items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = item.matchRoutes.includes(route)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={cn(
                    'btn-tactile relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 lg:px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors cursor-pointer',
                    active ? 'text-primary' : 'text-secondary hover:text-primary'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="tessera-nav-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 -z-10 border border-hairline bg-elevated"
                    />
                  )}
                  <span className="whitespace-nowrap">{item.bracketLabel}</span>
                  {item.id === 'collections' && savedCount > 0 && (
                    <span className="rounded bg-[#0038FF]/20 px-1.5 py-[1px] font-mono text-[10px] text-[#75B8FF]">
                      {savedCount}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Right: Sound Toggle, Search Cmd+K, Theme Switch, GitHub */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute matrix audio' : 'Unmute matrix audio'}
            className="btn-tactile hidden items-center gap-1.5 border border-hairline bg-surface px-2.5 h-8.5 font-mono text-[11px] text-secondary hover:border-strong hover:text-primary sm:inline-flex cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#0038FF]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-muted" />
            )}
            <span className="hidden xl:inline">{soundEnabled ? 'Mute' : 'Unmute'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search components and shaders"
            className="btn-tactile inline-flex h-8.5 items-center justify-between gap-3 border border-hairline bg-surface px-3 font-mono text-[11px] text-secondary hover:border-strong hover:text-primary cursor-pointer sm:w-44 lg:w-56"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="hidden truncate sm:inline">Search index...</span>
              <span className="sm:hidden">Search</span>
            </span>
            <kbd className="hidden items-center gap-0.5 border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline-flex">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Optical Daylight Lab mode' : 'Switch to Optical Obsidian mode'}
            title={isDark ? 'Switch to Optical Daylight mode' : 'Switch to Optical Obsidian mode'}
            className="btn-tactile flex h-8.5 w-8.5 items-center justify-center border border-hairline bg-surface text-secondary hover:border-strong hover:text-primary cursor-pointer"
          >
            {isDark ? <Sun className="h-3.5 w-3.5 text-primary" /> : <Moon className="h-3.5 w-3.5 text-primary" />}
          </button>

          <a
            href="https://github.com/shadcn-ui/ui"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub source repositories"
            title="GitHub"
            className="btn-tactile hidden h-8.5 w-8.5 items-center justify-center border border-hairline bg-surface text-secondary hover:border-strong hover:text-primary sm:flex"
          >
            <Github className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-tactile flex h-8.5 w-8.5 items-center justify-center border border-hairline bg-surface text-secondary hover:text-primary lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-surface/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1 p-3">
              {NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon
                const active = item.matchRoutes.includes(route)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={cn(
                      'flex items-center justify-between border px-3 py-2 text-left font-mono text-xs transition cursor-pointer',
                      active
                        ? 'border-strong bg-elevated text-primary'
                        : 'border-transparent text-secondary hover:bg-canvas/60 hover:text-primary'
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {item.label}
                    </span>
                    <span className="text-[10px] text-muted">
                      {item.id === 'collections' && savedCount > 0 ? savedCount : `[ 0${idx + 1} ]`}
                    </span>
                  </button>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
