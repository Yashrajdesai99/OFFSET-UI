import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Activity,
  ArrowUpRight,
  Check,
  Command,
  Cpu,
  FileCode2,
  Home,
  Layers,
  Mic,
  Paperclip,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import SatinCrescentBloom from '../originkit/satin-crescent-bloom'
import HexagonHyperspace from '../originkit/hexagon-hyperspace'
import HoloFlipBadge from '../originkit/holo-flip-badge'
import StatusDotPicker from '../originkit/status-dot-picker'
import QRCodeAssemble from '../originkit/qr-code-assemble'
import CrystalGlow from '../originkit/crystal-glow'
import BloomWaveText from '../originkit/bloom-wave-text'
import {
  AsymptoteCtaDemo,
  Auth0PasskeySignInDemo,
  BrowserUseBentoDemo,
  ClarifyLogoCloudDemo,
  EntelligenceTelemetryDemo,
  KernelWhyUsDemo,
  OpenTagFaqDemo,
  PolarPricingDemo,
  SlashFooterDemo,
  VorfluxHeroDemo,
} from './BestSaaSComponents'

export type ControlValues = Record<string, string | number | boolean>

interface LiveProps {
  slug: string
  values?: ControlValues
  compact?: boolean
}

class PreviewBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-zinc-950 p-4 text-center text-xs text-zinc-400">
          Interactive WebGL / Canvas preview
        </div>
      )
    }
    return this.props.children
  }
}

/* 1. Liquid Metal Magnetic Button */
function LiquidMetalDemo({ values = {} }: { values?: ControlValues }) {
  const label = String(values.label ?? 'Deploy to Production')
  const sheenTone = String(values.sheenTone ?? 'Silver')
  const magnetic = values.magnetic !== undefined ? Boolean(values.magnetic) : true

  const btnRef = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, gx: 50, gy: 50 })
  const [clicked, setClicked] = useState(false)

  const glowColor =
    sheenTone === 'Indigo'
      ? 'rgba(129, 140, 248, 0.45)'
      : sheenTone === 'Emerald'
      ? 'rgba(52, 211, 153, 0.42)'
      : sheenTone === 'Amber'
      ? 'rgba(251, 191, 36, 0.42)'
      : 'rgba(255, 255, 255, 0.36)'

  return (
    <motion.button
      ref={btnRef}
      type="button"
      onMouseMove={(e) => {
        const r = btnRef.current?.getBoundingClientRect()
        if (!r) return
        const rx = e.clientX - r.left
        const ry = e.clientY - r.top
        setPos({
          x: magnetic ? (rx - r.width / 2) * 0.2 : 0,
          y: magnetic ? (ry - r.height / 2) * 0.24 : 0,
          gx: (rx / r.width) * 100,
          gy: (ry / r.height) * 100,
        })
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0, gx: 50, gy: 50 })}
      onClick={() => {
        setClicked(true)
        setTimeout(() => setClicked(false), 1100)
      }}
      animate={{ x: pos.x, y: pos.y }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="group relative overflow-hidden rounded-full border border-white/25 bg-zinc-900 px-5 py-2.5 text-xs font-medium text-white shadow-[0_10px_28px_rgba(0,0,0,0.35)] cursor-pointer"
      style={{
        backgroundImage: `radial-gradient(circle at ${pos.gx}% ${pos.gy}%, ${glowColor}, rgba(24,24,27,0.92) 60%)`,
      }}
    >
      <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <span className="relative z-10 flex items-center gap-1.5">
        {clicked ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span>Triggered</span>
          </>
        ) : (
          <>
            <span>{label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </span>
    </motion.button>
  )
}

/* 2. Border Beam SaaS Card */
function BorderBeamDemo({ values = {} }: { values?: ControlValues }) {
  const title = String(values.title ?? 'Edge Inference Engine')
  const beamColor = String(values.beamColor ?? '#6366f1')
  const speed = Number(values.speed ?? 4)

  return (
    <div className="relative w-full max-w-[230px] overflow-hidden rounded-2xl p-[1.5px] shadow-xl">
      <div
        className="animate-border-beam absolute inset-[-120%]"
        style={{
          ['--beam-duration' as string]: `${speed}s`,
          background: `conic-gradient(from 0deg, transparent 70%, ${beamColor} 88%, #ffffff 95%, transparent 100%)`,
        }}
      />
      <div className="relative rounded-[14.5px] bg-zinc-950/95 p-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            99.99% Uptime
          </span>
          <Zap className="h-3.5 w-3.5 text-zinc-400" />
        </div>
        <h4 className="mt-2.5 text-sm font-semibold text-white">{title}</h4>
        <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
          Zero-cold-start edge routing with sub-18ms p95 latency.
        </p>
      </div>
    </div>
  )
}

/* 3. Organic AI Thinking Orb */
function ThinkingOrbDemo({ values = {}, compact }: { values?: ControlValues; compact?: boolean }) {
  const externalState = values.state as string | undefined
  const palette = String(values.palette ?? 'Violet')
  const [localState, setLocalState] = useState<'idle' | 'listening' | 'thinking' | 'responding'>('thinking')

  const activeState = (externalState as typeof localState) || localState

  useEffect(() => {
    if (externalState) setLocalState(externalState as typeof localState)
  }, [externalState])

  const colors =
    palette === 'Cyan'
      ? 'from-cyan-400 via-sky-500 to-indigo-600'
      : palette === 'Rose'
      ? 'from-rose-400 via-fuchsia-500 to-amber-500'
      : 'from-indigo-500 via-purple-500 to-cyan-400'

  const speed = activeState === 'thinking' ? 2 : activeState === 'responding' ? 3 : activeState === 'listening' ? 4 : 7
  const scaleAnim =
    activeState === 'listening'
      ? [1, 1.09, 1]
      : activeState === 'responding'
      ? [1, 1.13, 0.96, 1.07, 1]
      : activeState === 'thinking'
      ? [1, 1.05, 0.98, 1]
      : [1, 1.02, 1]

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <motion.div
          animate={{ scale: scaleAnim }}
          transition={{ duration: speed, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-20 w-20 items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: speed * 1.4, repeat: Infinity, ease: 'linear' }}
            className={cn('absolute inset-0 rounded-full bg-gradient-to-tr opacity-90 blur-md', colors)}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: speed * 2.1, repeat: Infinity, ease: 'linear' }}
            className={cn('absolute inset-1 rounded-full bg-gradient-to-bl opacity-85', colors)}
          />
          <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-zinc-950/80 backdrop-blur-md ring-1 ring-white/25">
            {activeState === 'listening' ? (
              <Mic className="h-4 w-4 text-white animate-pulse" />
            ) : (
              <Sparkles className="h-4 w-4 text-white/90" />
            )}
          </div>
        </motion.div>
      </div>
      {!compact && (
        <div className="flex items-center gap-1 rounded-full border border-hairline bg-surface/90 p-0.5">
          {(['idle', 'listening', 'thinking', 'responding'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setLocalState(s)
              }}
              className={cn(
                'rounded-full px-2 py-0.5 text-[10px] font-medium capitalize transition-colors cursor-pointer',
                activeState === s ? 'bg-[#0055FF] text-white' : 'text-secondary hover:text-primary'
              )}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* 4. AI Agent Prompt Composer */
function AIComposerDemo({ values = {} }: { values?: ControlValues }) {
  const placeholder = String(values.placeholder ?? 'Ask anything or type "/"...')
  const showTools = values.showTools !== undefined ? Boolean(values.showTools) : true

  const [prompt, setPrompt] = useState('')
  const [model, setModel] = useState<'Gemini 3' | 'Flash 3.5'>('Gemini 3')
  const [response, setResponse] = useState<string | null>(null)
  const [streaming, setStreaming] = useState(false)

  const handleSend = () => {
    const q = prompt.trim() || '/generate pricing'
    setPrompt('')
    setStreaming(true)
    setResponse(`Synthesizing "${q}"...`)
    setTimeout(() => {
      setStreaming(false)
      setResponse(`Generated 3 Tailwind primitives ready to copy.`)
    }, 850)
  }

  return (
    <div className="w-full max-w-[240px] space-y-1.5" onClick={(e) => e.stopPropagation()}>
      <AnimatePresence>
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1.5 text-[10px] text-primary"
          >
            <Sparkles className={cn('mt-0.5 h-3 w-3 shrink-0 text-[#0055FF]', streaming && 'animate-spin')} />
            <span>{response}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-xl border border-hairline bg-zinc-950 p-2.5 shadow-lg">
        {showTools && (
          <div className="mb-1.5 flex gap-1">
            <span className="inline-flex items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-zinc-300">
              <FileCode2 className="h-2.5 w-2.5 text-blue-400" /> App.tsx
            </span>
          </div>
        )}

        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={placeholder}
          className="w-full bg-transparent text-[11px] text-white placeholder:text-zinc-500 focus:outline-none"
        />

        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setModel(model === 'Gemini 3' ? 'Flash 3.5' : 'Gemini 3')}
              className="inline-flex items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300 cursor-pointer"
            >
              <Cpu className="h-2.5 w-2.5 text-blue-400" />
              {model}
            </button>
            <Paperclip className="h-3 w-3 text-zinc-500" />
          </div>
          <button
            type="button"
            onClick={handleSend}
            className="inline-flex items-center gap-1 rounded bg-[#0055FF] px-2 py-0.5 text-[10px] font-medium text-white cursor-pointer"
          >
            Run <Send className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* 5. Spotlight Bento Grid */
function SpotlightBentoDemo({ values = {} }: { values?: ControlValues }) {
  const glowColor = String(values.glowColor ?? 'Indigo')
  const rgba =
    glowColor === 'Cyan'
      ? 'rgba(6, 182, 212, 0.25)'
      : glowColor === 'Emerald'
      ? 'rgba(16, 185, 129, 0.25)'
      : 'rgba(99, 102, 241, 0.28)'

  const tiles = [
    { label: 'FPS Budget', value: '60.0', icon: Activity },
    { label: 'Bundle', value: '4.2kb', icon: Zap },
    { label: 'A11y', value: '100%', icon: ShieldCheck },
  ]

  return (
    <div className="grid w-full max-w-[235px] grid-cols-2 gap-1.5">
      {tiles.map((t, idx) => {
        const Icon = t.icon
        return (
          <SpotlightTile key={t.label} rgba={rgba} className={idx === 0 ? 'col-span-2' : ''}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-zinc-400">{t.label}</span>
              <Icon className="h-3 w-3 text-zinc-400" />
            </div>
            <p className="mt-0.5 text-sm font-bold text-white">{t.value}</p>
          </SpotlightTile>
        )
      })}
    </div>
  )
}

function SpotlightTile({
  children,
  rgba,
  className,
}: {
  children: React.ReactNode
  rgba: string
  className?: string
}) {
  const [pos, setPos] = useState({ x: -120, y: -120 })
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
      }}
      onMouseLeave={() => setPos({ x: -120, y: -120 })}
      className={cn(
        'relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950 p-2.5',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(110px circle at ${pos.x}px ${pos.y}px, ${rgba}, transparent 75%)` }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

/* 6. macOS Physics Dock */
function PhysicsDockDemo({ values = {} }: { values?: ControlValues }) {
  const magnification = Number(values.magnification ?? 1.45)
  const [hovered, setHovered] = useState<number | null>(null)
  const [active, setActive] = useState(0)
  const items = [Home, Search, Layers, Terminal, Sparkles]

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex items-end gap-1.5 rounded-2xl border border-white/15 bg-zinc-900/95 px-2.5 py-2 shadow-xl"
    >
      {items.map((Icon, i) => {
        const dist = hovered === null ? 99 : Math.abs(hovered - i)
        const scale = dist === 0 ? magnification : dist === 1 ? 1 + (magnification - 1) * 0.42 : 1
        return (
          <motion.button
            key={i}
            type="button"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActive(i)}
            animate={{ scale, y: dist === 0 ? -5 : 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-xl border transition-colors cursor-pointer',
              active === i ? 'border-blue-400/50 bg-blue-500/25 text-white' : 'border-white/10 bg-white/5 text-zinc-300'
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </motion.button>
        )
      })}
    </div>
  )
}

/* 7. 3D Foil Holographic Card */
function HoloTiltDemo({ values = {} }: { values?: ControlValues }) {
  const maxTilt = Number(values.maxTilt ?? 16)
  const foilGlare = values.foilGlare !== undefined ? Boolean(values.foilGlare) : true
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        setTilt({ rx: (0.5 - py) * maxTilt, ry: (px - 0.5) * maxTilt, gx: px * 100, gy: py * 100 })
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      style={{ transform: `perspective(850px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      className="relative h-32 w-52 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950/70 p-4 shadow-2xl transition-transform duration-150 ease-out"
    >
      {foilGlare && (
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(168,85,247,0.4), rgba(56,189,248,0.16) 35%, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase">HOLO PASS</span>
        <div>
          <p className="text-sm font-bold text-white">Design Engineer</p>
          <p className="font-mono text-[10px] text-zinc-400">60FPS · FOIL</p>
        </div>
      </div>
    </div>
  )
}

/* 8. Fluid Shared-Layout Tabs */
function FluidTabsDemo({ values = {} }: { values?: ControlValues }) {
  const pillStyle = String(values.pillStyle ?? 'solid')
  const tabs = ['Overview', 'Tokens', 'Code']
  const [active, setActive] = useState('Overview')

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex rounded-xl border border-white/10 bg-zinc-900 p-1 shadow-lg"
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActive(tab)}
          className={cn(
            'relative px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer',
            active === tab ? 'text-white' : 'text-zinc-400'
          )}
        >
          {active === tab && (
            <motion.span
              layoutId="demo-tab-indicator"
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={cn(
                'absolute inset-0',
                pillStyle === 'underline'
                  ? 'top-auto h-0.5 rounded-full bg-blue-400'
                  : pillStyle === 'glass'
                  ? 'rounded-lg border border-white/20 bg-white/10'
                  : 'rounded-lg bg-[#0055FF]'
              )}
            />
          )}
          <span className="relative z-10">{tab}</span>
        </button>
      ))}
    </div>
  )
}

/* 9. Kinetic Glyph Scramble */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*'
function TextScrambleDemo({ values = {} }: { values?: ControlValues }) {
  const targetText = String(values.text ?? 'SHIP AT 60FPS')
  const speedMs = Number(values.speedMs ?? 32)
  const [display, setDisplay] = useState(targetText)
  const timerRef = useRef<number | null>(null)

  useEffect(() => setDisplay(targetText), [targetText])

  const trigger = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (timerRef.current) window.clearInterval(timerRef.current)
    let iter = 0
    timerRef.current = window.setInterval(() => {
      setDisplay(
        targetText
          .split('')
          .map((ch, idx) =>
            ch === ' ' ? ' ' : idx < iter ? targetText[idx] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      )
      iter += 0.5
      if (iter >= targetText.length && timerRef.current) {
        window.clearInterval(timerRef.current)
        setDisplay(targetText)
      }
    }, speedMs)
  }

  return (
    <button
      type="button"
      onMouseEnter={trigger}
      onClick={trigger}
      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-indigo-300 shadow-lg cursor-pointer"
    >
      <RefreshCw className="h-3 w-3 text-zinc-500" />
      {display}
    </button>
  )
}

/* 10. SaaS Pricing Card */
function SaaSPricingDemo({ values = {} }: { values?: ControlValues }) {
  const discountPct = Number(values.discountPct ?? 20)
  const [annual, setAnnual] = useState(true)
  const price = annual ? Math.round(49 * (1 - discountPct / 100)) : 49

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[225px] rounded-xl border border-blue-500/40 bg-zinc-950 p-3.5 shadow-xl"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-white">Pro Studio</span>
        <button
          type="button"
          onClick={() => setAnnual((v) => !v)}
          className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-medium text-blue-300 cursor-pointer"
        >
          {annual ? `Annual -${discountPct}%` : 'Monthly'}
        </button>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold text-white">${price}</span>
        <span className="text-[11px] text-zinc-400">/mo</span>
      </div>
    </div>
  )
}

/* 11. Expandable Toast Stack */
function ToastDeckDemo({ values = {} }: { values?: ControlValues }) {
  const maxVisible = Number(values.maxVisible ?? 3)
  const [expanded, setExpanded] = useState(false)
  const items = [
    { id: 1, title: 'Registry synced', sub: '19 components' },
    { id: 2, title: 'Tokens compiled', sub: 'Tailwind v4' },
    { id: 3, title: 'Prompt copied', sub: 'Ready for agent' },
  ].slice(0, maxVisible)

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onClick={(e) => {
        e.stopPropagation()
        setExpanded((v) => !v)
      }}
      className="relative h-28 w-52 cursor-pointer"
    >
      {items.map((t, i) => (
        <motion.div
          key={t.id}
          animate={{ y: expanded ? i * 38 : i * 7, scale: expanded ? 1 : 1 - i * 0.05, opacity: 1 - i * 0.12 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          style={{ zIndex: 20 - i }}
          className="absolute inset-x-0 top-0 flex items-center justify-between rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 shadow-lg"
        >
          <div>
            <p className="text-[11px] font-medium text-white">{t.title}</p>
            <p className="text-[9px] text-zinc-400">{t.sub}</p>
          </div>
          <Check className="h-3 w-3 text-emerald-400" />
        </motion.div>
      ))}
    </div>
  )
}

/* 12. Canvas Particle Constellation */
function CanvasMeshDemo({ values = {} }: { values?: ControlValues }) {
  const count = Number(values.particleCount ?? 36)
  const linkDist = Number(values.lineDistance ?? 95)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -999, y: -999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const w = canvas.width
    const h = canvas.height
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
    }))
    let raf = 0
    const render = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const dxm = n.x - mouseRef.current.x
        const dym = n.y - mouseRef.current.y
        const dm = Math.hypot(dxm, dym)
        if (dm < 65 && dm > 0) {
          n.x += (dxm / dm) * 1.4
          n.y += (dym / dm) * 1.4
        }
        n.x = (n.x + n.vx + w) % w
        n.y = (n.y + n.vy + h) % h
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const d = Math.hypot(n.x - m.x, n.y - m.y)
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - d / linkDist) * 0.45})`
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.stroke()
          }
        }
        ctx.fillStyle = 'rgba(199, 210, 254, 0.9)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.7, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(render)
    }
    render()
    return () => cancelAnimationFrame(raf)
  }, [count, linkDist])

  return (
    <canvas
      ref={canvasRef}
      width={260}
      height={160}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top }
      }}
      onMouseLeave={() => {
        mouseRef.current = { x: -999, y: -999 }
      }}
      className="h-full w-full bg-zinc-950 object-cover"
    />
  )
}

/* 13. Visual UI Annotator */
function AgentationPinDemo() {
  const [pins, setPins] = useState([
    { id: 1, x: 28, y: 36 },
    { id: 2, x: 74, y: 66 },
  ])
  return (
    <div
      onClick={(e) => {
        e.stopPropagation()
        const r = e.currentTarget.getBoundingClientRect()
        setPins((prev) => [
          ...prev.slice(-3),
          {
            id: prev.length + 1,
            x: Math.round(((e.clientX - r.left) / r.width) * 100),
            y: Math.round(((e.clientY - r.top) / r.height) * 100),
          },
        ])
      }}
      className="relative h-28 w-52 cursor-crosshair overflow-hidden rounded-xl border border-white/15 bg-zinc-950 p-3"
    >
      <div className="space-y-1.5 opacity-60 pointer-events-none">
        <div className="h-2.5 w-20 rounded bg-white/15" />
        <div className="h-7 w-full rounded bg-white/10" />
        <div className="h-5 w-16 rounded bg-blue-500/40" />
      </div>
      {pins.map((p, idx) => (
        <span
          key={p.id}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow"
        >
          {idx + 1}
        </span>
      ))}
    </div>
  )
}

/* 14. Keyboard Command Palette */
function CommandPaletteDemo() {
  const [query, setQuery] = useState('')
  const items = ['Copy TSX Snippet', 'Copy AI Prompt', 'Export Registry'].filter((i) =>
    i.toLowerCase().includes(query.toLowerCase())
  )
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-56 overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-xl"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-2.5 py-1.5">
        <Search className="h-3 w-3 text-zinc-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full bg-transparent text-[11px] text-white placeholder:text-zinc-500 focus:outline-none"
        />
        <kbd className="rounded border border-white/15 px-1 font-mono text-[9px] text-zinc-400">
          <Command className="inline h-2 w-2" />K
        </kbd>
      </div>
      <div className="p-1 space-y-0.5">
        {items.map((item) => (
          <div key={item} className="rounded px-2 py-1 text-[10px] text-zinc-300 hover:bg-white/10">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function SupaheroDemo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-white to-indigo-50/70 p-4 text-center dark:from-zinc-950 dark:to-indigo-950/30">
      <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[9px] font-semibold text-[#0055FF]">
        v2.4 Live
      </span>
      <p className="font-display mt-2 text-base font-bold tracking-tight text-primary">
        Ship interfaces faster.
      </p>
      <p className="mt-1 max-w-[190px] text-[10px] text-secondary">
        Copy-paste React blocks for modern SaaS teams.
      </p>
      <div className="mt-3 flex gap-1.5">
        <span className="rounded-full bg-[#0055FF] px-3 py-1 text-[10px] font-medium text-white">
          Get started
        </span>
        <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-[10px] font-medium text-primary">
          Demo
        </span>
      </div>
    </div>
  )
}

function ConversionCTADemo() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-zinc-950 p-4 text-center">
      <div className="w-full max-w-[215px] rounded-xl border border-white/15 bg-gradient-to-b from-indigo-500/15 to-transparent p-4">
        <p className="text-xs font-bold text-white">Ready to ship your UI?</p>
        <p className="mt-1 text-[10px] text-zinc-400">Zero setup. Copy TSX &amp; prompt.</p>
        <span className="mt-3 inline-block rounded-full bg-white px-3.5 py-1 text-[10px] font-semibold text-zinc-950">
          Start free →
        </span>
      </div>
    </div>
  )
}

function StudioFooterDemo() {
  return (
    <div className="flex h-full w-full items-end bg-surface p-3.5">
      <div className="w-full rounded-xl border border-hairline bg-elevated/60 p-3 text-[9px]">
        <div className="grid grid-cols-3 gap-2">
          <div>
            <p className="font-bold text-primary">kinetix</p>
            <p className="mt-1 text-muted">UI Registry</p>
          </div>
          <div className="space-y-1 text-secondary">
            <p className="font-semibold text-primary">Product</p>
            <p>Library</p>
            <p>Prompts</p>
          </div>
          <div className="space-y-1 text-secondary">
            <p className="font-semibold text-primary">Status</p>
            <p className="inline-flex items-center gap-1 text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 99.9%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function SignInCardDemo() {
  const [sent, setSent] = useState(false)
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-52 rounded-xl border border-hairline bg-surface p-3.5 shadow-sm"
    >
      <p className="text-xs font-bold text-primary">Sign in to Studio</p>
      <input
        placeholder="you@domain.com"
        className="mt-2 w-full rounded-lg border border-hairline bg-elevated px-2.5 py-1 text-[10px] text-primary focus:outline-none"
      />
      <button
        type="button"
        onClick={() => setSent((v) => !v)}
        className="mt-2 w-full rounded-lg bg-[#0055FF] py-1.5 text-[10px] font-medium text-white cursor-pointer"
      >
        {sent ? 'Magic link sent ✓' : 'Continue with email'}
      </button>
    </div>
  )
}

function TelemetryDashDemo() {
  const [range, setRange] = useState<'7d' | '30d'>('7d')
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-56 rounded-xl border border-white/10 bg-zinc-950 p-3.5 text-white shadow-lg"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-zinc-400">Installs</span>
        <button
          type="button"
          onClick={() => setRange(range === '7d' ? '30d' : '7d')}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-zinc-300 cursor-pointer"
        >
          {range}
        </button>
      </div>
      <p className="mt-1 text-lg font-bold">{range === '7d' ? '14,820' : '48,290'}</p>
      <svg viewBox="0 0 180 38" className="mt-2 h-8 w-full overflow-visible">
        <path
          d={
            range === '7d'
              ? 'M0 30 Q30 24 60 26 T120 14 T180 6'
              : 'M0 34 Q40 28 80 18 T135 12 T180 4'
          }
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

function TestimonialQuoteDemo() {
  return (
    <div className="w-56 rounded-xl border border-hairline bg-surface p-3.5 shadow-xs">
      <p className="text-[11px] leading-relaxed text-secondary">
        “Copied 6 production components in under 5 minutes. Cleanest React workflow.”
      </p>
      <div className="mt-3 flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[9px] font-bold text-white">
          VD
        </span>
        <span className="text-[10px] font-semibold text-primary">@vullnet_dsgn</span>
      </div>
    </div>
  )
}

/* Cult UI: Dynamic Island */
function DynamicIslandDemo() {
  const [mode, setMode] = useState<'compact' | 'timer' | 'music'>('compact')
  const cycle = (e: React.MouseEvent) => {
    e.stopPropagation()
    setMode((m) => (m === 'compact' ? 'timer' : m === 'timer' ? 'music' : 'compact'))
  }
  return (
    <div className="flex flex-col items-center gap-2.5">
      <motion.button
        type="button"
        layout
        onClick={cycle}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className={cn(
          'flex items-center justify-between overflow-hidden rounded-full bg-black text-white shadow-2xl cursor-pointer',
          mode === 'compact' ? 'h-9 px-4 gap-2' : mode === 'timer' ? 'h-12 px-5 gap-4' : 'h-14 px-5 gap-4'
        )}
      >
        {mode === 'compact' && (
          <>
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium">Dynamic Island</span>
          </>
        )}
        {mode === 'timer' && (
          <>
            <span className="text-[11px] text-amber-400 font-medium">Focus Timer</span>
            <span className="font-mono text-sm font-bold">04:20</span>
          </>
        )}
        {mode === 'music' && (
          <>
            <span className="h-7 w-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-pink-500" />
            <div className="text-left">
              <p className="text-[11px] font-semibold leading-tight">60fps Flow</p>
              <p className="text-[9px] text-zinc-400">Kinetix Radio</p>
            </div>
            <span className="flex gap-0.5 items-end h-3">
              <span className="w-0.5 h-3 bg-emerald-400 animate-pulse" />
              <span className="w-0.5 h-2 bg-emerald-400" />
              <span className="w-0.5 h-3 bg-emerald-400 animate-pulse" />
            </span>
          </>
        )}
      </motion.button>
      <span className="text-[10px] text-muted">Click pill to morph state</span>
    </div>
  )
}

/* Cult UI: Morph Surface Feedback Pill */
function MorphSurfaceDemo() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)

  return (
    <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
      {!open ? (
        <motion.button
          layoutId="cult-morph-feedback"
          type="button"
          onClick={() => {
            setSent(false)
            setOpen(true)
          }}
          className="rounded-full border border-hairline bg-surface px-4 py-1.5 text-xs font-medium text-primary shadow-sm hover:border-strong cursor-pointer"
        >
          {sent ? 'Feedback sent ✓' : 'Feedback'}
        </motion.button>
      ) : (
        <motion.div
          layoutId="cult-morph-feedback"
          className="w-56 rounded-2xl border border-hairline bg-surface p-3 shadow-xl"
        >
          <textarea
            rows={2}
            placeholder="Share a quick thought..."
            className="w-full resize-none bg-transparent text-[11px] text-primary placeholder:text-muted focus:outline-none"
          />
          <div className="mt-2 flex items-center justify-between border-t border-hairline pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[10px] text-muted hover:text-primary cursor-pointer"
            >
              Esc
            </button>
            <button
              type="button"
              onClick={() => {
                setSent(true)
                setOpen(false)
              }}
              className="rounded-full bg-primary px-3 py-1 text-[10px] font-medium text-canvas cursor-pointer"
            >
              Send
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

/* Aceternity UI: Animated Tooltip Avatar Stack */
function AnimatedTooltipStackDemo() {
  const [hovered, setHovered] = useState<number | null>(null)
  const people = [
    { init: 'AK', name: 'Arunachalam', role: 'Hero Shaders', color: '#0055FF' },
    { init: 'EV', name: 'Elena Vance', role: 'Motion Lead', color: '#8b5cf6' },
    { init: 'JA', name: 'Jakub Antalik', role: 'Orbs & Metal', color: '#ec4899' },
    { init: 'KO', name: 'Kokonut Lab', role: 'AI Primitives', color: '#10b981' },
  ]
  return (
    <div onClick={(e) => e.stopPropagation()} className="flex items-center pt-5">
      {people.map((p, i) => (
        <div
          key={p.name}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          className="relative -ml-2.5 first:ml-0 cursor-pointer"
        >
          <AnimatePresence>
            {hovered === i && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-center text-white shadow-xl"
              >
                <p className="text-[10px] font-bold">{p.name}</p>
                <p className="text-[9px] text-zinc-400">{p.role}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div
            whileHover={{ scale: 1.12, y: -3 }}
            style={{ backgroundColor: p.color }}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-sm dark:border-zinc-900"
          >
            {p.init}
          </motion.div>
        </div>
      ))}
    </div>
  )
}

/* Aceternity UI: Placeholders & Vanish Input */
function PlaceholdersVanishDemo() {
  const placeholders = ['Ask AI to build a pricing card...', 'Search 60fps shader loops...', 'Copy OriginKit WebGL hero...']
  const [idx, setIdx] = useState(0)
  const [val, setVal] = useState('')
  const [vanishing, setVanishing] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % placeholders.length), 2400)
    return () => clearInterval(id)
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!val.trim()) return
    setVanishing(true)
    setTimeout(() => {
      setVal('')
      setVanishing(false)
    }, 280)
  }

  return (
    <form
      onSubmit={submit}
      onClick={(e) => e.stopPropagation()}
      className="relative flex w-56 items-center overflow-hidden rounded-full border border-hairline bg-surface px-3.5 py-2 shadow-sm"
    >
      <div className="relative flex-1">
        {!val && (
          <AnimatePresence mode="wait">
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center truncate text-[10px] text-muted"
            >
              {placeholders[idx]}
            </motion.span>
          </AnimatePresence>
        )}
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={cn(
            'w-full bg-transparent text-[11px] text-primary focus:outline-none transition-all duration-200',
            vanishing && 'opacity-0 -translate-x-4 blur-xs'
          )}
        />
      </div>
      <button
        type="submit"
        className="ml-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-canvas cursor-pointer"
      >
        <ArrowUpRight className="h-3 w-3" />
      </button>
    </form>
  )
}

/* Kokonut UI IN-05: Detent Rotary Dial */
function DetentDialDemo() {
  const [step, setStep] = useState(12)
  const min = 16
  const total = 16
  const val = min + Math.round((step / 24) * total)

  return (
    <div
      onClick={(e) => {
        e.stopPropagation()
        setStep((s) => (s + 2) % 24)
      }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        setStep(12)
      }}
      className="flex flex-col items-center gap-2 cursor-pointer select-none"
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-hairline bg-surface shadow-inner">
        {Array.from({ length: 24 }).map((_, i) => {
          const deg = i * 15 - 90
          const active = i === step
          return (
            <span
              key={i}
              style={{ transform: `rotate(${deg}deg) translate(38px)` }}
              className={cn(
                'absolute h-0.5 rounded-full transition-colors',
                active ? 'w-2.5 bg-[#f97316]' : 'w-1.5 bg-zinc-300 dark:bg-zinc-700'
              )}
            />
          )
        })}
        <div className="text-center">
          <p className="text-[8px] font-semibold tracking-wider text-muted uppercase">Temp</p>
          <p className="font-mono text-sm font-bold text-primary">{val}.0°</p>
        </div>
      </div>
      <span className="text-[10px] text-muted">Click dial to step notch</span>
    </div>
  )
}

/* AICSS: Thinking + Reasoning Block */
function ThinkingReasoningDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-56 rounded-xl border border-hairline bg-surface p-3 shadow-xs"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-[11px] font-medium text-primary cursor-pointer"
      >
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Thought for 2.4s
        </span>
        <span className="font-mono text-[10px] text-muted">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="mt-2 space-y-1 border-l-2 border-hairline pl-2.5 text-[10px] text-secondary">
          <p>1. Parsed layout tokens</p>
          <p>2. Applied 60fps easing curve</p>
          <p>3. Verified WCAG contrast</p>
        </div>
      )}
    </div>
  )
}

/* AICSS: Reasoning Effort Stepped Pill */
function ReasoningEffortDemo() {
  const levels = ['Low', 'Med', 'High', 'Max']
  const [idx, setIdx] = useState(2)
  return (
    <div onClick={(e) => e.stopPropagation()} className="flex flex-col items-center gap-2">
      <div className="inline-flex items-center rounded-full border border-hairline bg-elevated p-1">
        {levels.map((lvl, i) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              'relative rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer',
              idx === i ? 'text-canvas' : 'text-secondary hover:text-primary'
            )}
          >
            {idx === i && (
              <motion.span
                layoutId="aicss-effort-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <span className="relative z-10">{lvl}</span>
          </button>
        ))}
      </div>
      <span className="font-mono text-[10px] text-muted">Effort · {levels[idx]}</span>
    </div>
  )
}

/* Kokonut UI AI-12: AI Tool Calls Trace */
function AIToolTraceDemo() {
  const [collapsed, setCollapsed] = useState(false)
  const steps = [
    { name: 'search_registry', ms: '18ms' },
    { name: 'extract_tokens', ms: '42ms' },
    { name: 'verify_build', ms: '120ms' },
  ]
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-56 rounded-xl border border-hairline bg-surface p-2.5 text-[10px]"
    >
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="flex w-full items-center justify-between font-medium text-primary cursor-pointer"
      >
        <span>3 tool calls completed</span>
        <span className="font-mono text-emerald-500">180ms</span>
      </button>
      {!collapsed && (
        <div className="mt-2 space-y-1 border-t border-hairline pt-1.5">
          {steps.map((s) => (
            <div key={s.name} className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {s.name}
              </span>
              <span className="font-mono text-muted">{s.ms}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function LiveComponentPreview({ slug, values, compact }: LiveProps) {
  const fullFillStyle = { minWidth: 0, minHeight: 0, width: '100%', height: '100%' } as const

  switch (slug) {
    case 'satin-crescent-bloom':
      return (
        <PreviewBoundary>
          <div className="h-full w-full overflow-hidden bg-black">
            <SatinCrescentBloom style={fullFillStyle} />
          </div>
        </PreviewBoundary>
      )
    case 'hexagon-hyperspace':
      return (
        <PreviewBoundary>
          <div className="h-full w-full overflow-hidden bg-black">
            <HexagonHyperspace style={fullFillStyle} />
          </div>
        </PreviewBoundary>
      )
    case 'holo-flip-badge':
      return (
        <PreviewBoundary>
          <div className="h-full w-full overflow-hidden bg-zinc-950">
            <HoloFlipBadge style={fullFillStyle} />
          </div>
        </PreviewBoundary>
      )
    case 'status-dot-picker':
      return (
        <PreviewBoundary>
          <div className="h-full w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
            <StatusDotPicker style={fullFillStyle} />
          </div>
        </PreviewBoundary>
      )
    case 'qr-code-assemble':
      return (
        <PreviewBoundary>
          <div className="h-full w-full overflow-hidden bg-zinc-950">
            <QRCodeAssemble style={fullFillStyle} />
          </div>
        </PreviewBoundary>
      )
    case 'crystal-glow':
      return (
        <PreviewBoundary>
          <div className="flex h-full w-full items-center justify-center bg-zinc-950">
            <CrystalGlow
              text={String(values?.text ?? 'CRYSTAL GLOW')}
              shadowColor={String(values?.shadowColor ?? '#4f46e5')}
              fontSize={compact ? 22 : 34}
            />
          </div>
        </PreviewBoundary>
      )
    case 'bloom-wave-text':
      return (
        <PreviewBoundary>
          <div className="h-full w-full overflow-hidden bg-zinc-950">
            <BloomWaveText
              text="Hover Me"
              style={fullFillStyle}
            />
          </div>
        </PreviewBoundary>
      )
    case 'supahero-split-hero':
      return <SupaheroDemo />
    case 'conversion-cta-banner':
      return <ConversionCTADemo />
    case 'studio-sitemap-footer':
      return <StudioFooterDemo />
    case 'glass-signin-card':
      return <SignInCardDemo />
    case 'realtime-metrics-dashboard':
      return <TelemetryDashDemo />
    case 'testimonial-marquee-card':
      return <TestimonialQuoteDemo />
    case 'dynamic-island':
      return <DynamicIslandDemo />
    case 'morph-surface-feedback':
      return <MorphSurfaceDemo />
    case 'animated-tooltip-stack':
      return <AnimatedTooltipStackDemo />
    case 'placeholders-vanish-input':
      return <PlaceholdersVanishDemo />
    case 'detent-rotary-dial':
      return <DetentDialDemo />
    case 'ai-thinking-reasoning':
      return <ThinkingReasoningDemo />
    case 'reasoning-effort-slider':
      return <ReasoningEffortDemo />
    case 'ai-tool-calls-trace':
      return <AIToolTraceDemo />
    case 'liquid-metal-button':
      return <LiquidMetalDemo values={values} />
    case 'border-beam-card':
      return <BorderBeamDemo values={values} />
    case 'ai-thinking-orb':
      return <ThinkingOrbDemo values={values} compact={compact} />
    case 'ai-agent-composer':
      return <AIComposerDemo values={values} />
    case 'spotlight-bento-grid':
      return <SpotlightBentoDemo values={values} />
    case 'macos-physics-dock':
      return <PhysicsDockDemo values={values} />
    case 'holographic-tilt-card':
      return <HoloTiltDemo values={values} />
    case 'fluid-segmented-tabs':
      return <FluidTabsDemo values={values} />
    case 'kinetic-text-scramble':
      return <TextScrambleDemo values={values} />
    case 'saas-pricing-card':
      return <SaaSPricingDemo values={values} />
    case 'stacked-toast-deck':
      return <ToastDeckDemo values={values} />
    case 'canvas-particle-mesh':
      return <CanvasMeshDemo values={values} />
    case 'agentation-pin-canvas':
      return <AgentationPinDemo />
    case 'mini-command-palette':
      return <CommandPaletteDemo />
    case 'vorflux-cloud-hero':
      return <VorfluxHeroDemo values={values} />
    case 'browser-use-feature-bento':
      return <BrowserUseBentoDemo values={values} />
    case 'polar-usage-pricing':
      return <PolarPricingDemo values={values} />
    case 'kernel-why-us-comparison':
      return <KernelWhyUsDemo />
    case 'opentag-faq-accordion':
      return <OpenTagFaqDemo />
    case 'clarify-logo-cloud':
      return <ClarifyLogoCloudDemo />
    case 'asymptote-cta-vault':
      return <AsymptoteCtaDemo values={values} />
    case 'slash-fintech-footer':
      return <SlashFooterDemo />
    case 'auth0-passkey-signin':
      return <Auth0PasskeySignInDemo />
    case 'entelligence-pr-telemetry':
      return <EntelligenceTelemetryDemo />
    default:
      return (
        <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-muted">
          Custom Component Preview
        </div>
      )
  }
}
