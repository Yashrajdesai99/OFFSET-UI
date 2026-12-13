import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Fingerprint,
  GitPullRequest,
  Globe,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import { cn } from '../../lib/utils'

export type SaaSControlValues = Record<string, string | number | boolean>

/* 1. Vorflux — Cloud Agent SDLC Hero (vorflux.com | #121213 / #dadbd7) */
export function VorfluxHeroDemo({ values = {} }: { values?: SaaSControlValues }) {
  const stage = String(values.stage ?? 'SDLC')
  const [activeTab, setActiveTab] = useState<'SDLC' | 'Tests' | 'Deploy'>(
    stage === 'Tests' || stage === 'Deploy' ? stage : 'SDLC'
  )

  const logs: Record<'SDLC' | 'Tests' | 'Deploy', { cmd: string; out: string; badge: string }> = {
    SDLC: {
      cmd: 'vorflux run --spec auth-billing.md',
      out: 'Provisioned isolated VM · 4 PRs ready',
      badge: '4 agents active',
    },
    Tests: {
      cmd: 'vorflux verify --suite e2e-payments',
      out: '148/148 assertions passed in 11.2s',
      badge: '0 regressions',
    },
    Deploy: {
      cmd: 'vorflux ship --env production',
      out: 'Rolled out canary to 100% traffic',
      badge: '99.99% healthy',
    },
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex w-full max-w-[300px] flex-col justify-between rounded-xl border border-white/10 bg-[#121213] p-3.5 text-[#dadbd7] shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#262629] px-2 py-0.5 text-[9px] font-medium text-[#dadbd7]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Vorflux Harness
        </span>
        <span className="font-mono text-[9px] text-[#989996]">{logs[activeTab].badge}</span>
      </div>

      <div className="mt-2.5">
        <h4 className="text-[13px] font-bold tracking-tight text-white leading-snug">
          Cloud agents that ship production code.
        </h4>
        <p className="mt-1 text-[10px] text-[#989996] leading-relaxed">
          Full SDLC execution on dedicated ephemeral machines.
        </p>
      </div>

      <div className="mt-2.5 rounded-lg border border-white/10 bg-[#1a1a1d] p-2">
        <div className="flex gap-1 border-b border-white/10 pb-1.5">
          {(['SDLC', 'Tests', 'Deploy'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                'rounded px-1.5 py-0.5 font-mono text-[9px] transition cursor-pointer',
                activeTab === tab
                  ? 'bg-[#dadbd7] font-semibold text-[#121213]'
                  : 'text-[#989996] hover:text-white'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-1.5 font-mono text-[9px]">
          <p className="truncate text-white">$ {logs[activeTab].cmd}</p>
          <p className="mt-0.5 truncate text-emerald-400">✓ {logs[activeTab].out}</p>
        </div>
      </div>
    </div>
  )
}

/* 2. Browser Use — Agent Automation Bento (browser-use.com | #fe750e / #010101) */
export function BrowserUseBentoDemo({ values = {} }: { values?: SaaSControlValues }) {
  const accent = String(values.accent ?? '#fe750e')
  const [stepIdx, setStepIdx] = useState(0)
  const steps = [
    { label: 'Navigate', metric: '120ms', detail: 'Stealth Chromium spun up' },
    { label: 'Extract', metric: 'JSON', detail: 'DOM parsed to clean schema' },
    { label: 'Verify', metric: '99.4%', detail: 'Self-healing selector match' },
  ]

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[300px] rounded-xl border border-white/10 bg-[#010101] p-3 text-white shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10px] font-semibold">
          <Globe className="h-3 w-3" style={{ color: accent }} />
          Browser Use Grid
        </span>
        <span
          className="rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold text-black"
          style={{ backgroundColor: accent }}
        >
          Live DOM
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {steps.map((s, i) => {
          const active = i === stepIdx
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setStepIdx(i)}
              className={cn(
                'rounded-lg border p-2 text-left transition cursor-pointer',
                active
                  ? 'border-white/25 bg-[#181818]'
                  : 'border-white/10 bg-[#0c0c0d] opacity-70 hover:opacity-100'
              )}
            >
              <p className="text-[9px] text-zinc-400">{s.label}</p>
              <p className="mt-0.5 font-mono text-[11px] font-bold" style={{ color: active ? accent : '#fff' }}>
                {s.metric}
              </p>
            </button>
          )
        })}
      </div>

      <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-[#181818] px-2.5 py-2 text-[10px]">
        <span className="truncate text-zinc-300">{steps[stepIdx].detail}</span>
        <Zap className="h-3 w-3 shrink-0" style={{ color: accent }} />
      </div>
    </div>
  )
}

/* 3. Polar — Developer Usage-Based Pricing Slider (polar.sh | #090909 / #fefefe) */
export function PolarPricingDemo({ values = {} }: { values?: SaaSControlValues }) {
  const initialEvents = Number(values.events ?? 100)
  const [eventsK, setEventsK] = useState(initialEvents)
  const [annual, setAnnual] = useState(true)

  const baseFee = annual ? 39 : 49
  const usageFee = Math.round(eventsK * 0.18)
  const total = baseFee + usageFee

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[290px] rounded-xl border border-white/15 bg-[#090909] p-3.5 text-[#fefefe] shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold">Merchant of Record</p>
          <p className="text-[9px] text-[#878787]">Global tax &amp; metering included</p>
        </div>
        <button
          type="button"
          onClick={() => setAnnual((v) => !v)}
          className="rounded-full border border-white/15 bg-[#1c1c1e] px-2.5 py-0.5 text-[9px] font-medium text-white cursor-pointer"
        >
          {annual ? 'Annual -20%' : 'Monthly'}
        </button>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <span className="font-display text-2xl font-bold tracking-tight">${total}</span>
        <span className="font-mono text-[10px] text-[#878787]">{eventsK}k metered events/mo</span>
      </div>

      <input
        type="range"
        min={25}
        max={500}
        step={25}
        value={eventsK}
        onChange={(e) => setEventsK(Number(e.target.value))}
        className="mt-2.5 w-full accent-white cursor-pointer"
      />

      <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-[#878787]">
        <span>4% + 40¢ payout fee</span>
        <span className="font-mono text-emerald-400">VAT handled</span>
      </div>
    </div>
  )
}

/* 4. Kernel — Editorial Why-Us Comparison (kernel.sh | #f3f0e7 / #1c1f24) */
export function KernelWhyUsDemo() {
  const [mode, setMode] = useState<'kernel' | 'legacy'>('kernel')

  const rows =
    mode === 'kernel'
      ? [
          { k: 'Cold spin-up', v: '140 ms', good: true },
          { k: 'Auth sessions', v: 'Reusable Vault', good: true },
          { k: 'Bot stealth', v: 'Built-in', good: true },
        ]
      : [
          { k: 'Cold spin-up', v: '4,800 ms', good: false },
          { k: 'Auth sessions', v: 'Manual cookies', good: false },
          { k: 'Bot stealth', v: 'External proxy', good: false },
        ]

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[290px] rounded-xl border border-[#d6d4cd] bg-[#f3f0e7] p-3.5 text-[#1c1f24] shadow-sm"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#6b6a66]">
          Infra Benchmark
        </span>
        <div className="inline-flex rounded-full border border-[#d6d4cd] bg-[#e9e5da] p-0.5">
          {(['kernel', 'legacy'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                'rounded-full px-2 py-0.5 text-[9px] font-semibold capitalize transition cursor-pointer',
                mode === m ? 'bg-[#1c1f24] text-[#f3f0e7]' : 'text-[#6b6a66]'
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        {rows.map((r) => (
          <div
            key={r.k}
            className="flex items-center justify-between rounded-lg border border-[#d6d4cd] bg-white/75 px-2.5 py-1.5 text-[10px]"
          >
            <span className="text-[#55575a]">{r.k}</span>
            <span
              className={cn(
                'font-mono font-semibold',
                r.good ? 'text-emerald-700' : 'text-amber-700'
              )}
            >
              {r.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 5. OpenTag — Spring SaaS FAQ Accordion (tryopentag.com | #49144a / #3a95fb / #fefdfa) */
export function OpenTagFaqDemo() {
  const [openIdx, setOpenIdx] = useState<number>(0)
  const faqs = [
    {
      q: 'How does OpenTag learn our Slack context?',
      a: 'Indexes approved channels & docs with scoped read-only OAuth tokens.',
    },
    {
      q: 'Can agents trigger Jira or Linear actions?',
      a: 'Yes, every tool call can require human-in-the-loop approval.',
    },
    {
      q: 'Is workspace data isolated per tenant?',
      a: 'Zero cross-tenant training with SOC2 Type II encryption.',
    },
  ]

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[295px] rounded-xl border border-[#49144a]/15 bg-[#fefdfa] p-3 text-[#18181b] shadow-sm"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-bold text-[#49144a]">SaaS FAQ Accordion</span>
        <span className="rounded-full bg-[#3a95fb]/15 px-2 py-0.5 text-[9px] font-semibold text-[#1d6fd8]">
          3 items
        </span>
      </div>

      <div className="space-y-1.5">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx
          return (
            <div key={item.q} className="rounded-lg border border-zinc-200 bg-white">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-[10px] font-semibold text-zinc-900 cursor-pointer"
              >
                <span className="truncate">{item.q}</span>
                <ChevronDown
                  className={cn(
                    'h-3 w-3 shrink-0 text-zinc-500 transition-transform',
                    isOpen && 'rotate-180 text-[#3a95fb]'
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-zinc-100 px-2.5 py-1.5 text-[9px] leading-relaxed text-zinc-600">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* 6. Clarify — Interactive Customer Logo Cloud & Proof (clarify.ai | #121f31 / #c9e2fb / #f9e7cb) */
export function ClarifyLogoCloudDemo() {
  const [selected, setSelected] = useState(0)
  const logos = [
    { name: 'Linear', metric: '3.4× faster deal handoff', team: 'RevOps' },
    { name: 'Retool', metric: '42% fewer CRM updates', team: 'Enterprise Sales' },
    { name: 'Stytch', metric: '11 hrs saved / rep weekly', team: 'GTM Systems' },
    { name: 'Vercel', metric: '98% call context capture', team: 'Solutions' },
  ]

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[295px] rounded-xl border border-[#c9e2fb]/30 bg-[#121f31] p-3.5 text-white shadow-xl"
    >
      <p className="text-center text-[9px] font-semibold uppercase tracking-wider text-[#c9e2fb]">
        Trusted by high-velocity GTM teams
      </p>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {logos.map((l, i) => (
          <button
            key={l.name}
            type="button"
            onClick={() => setSelected(i)}
            className={cn(
              'rounded-lg border px-2.5 py-2 text-[10px] font-bold transition cursor-pointer',
              selected === i
                ? 'border-[#f9e7cb] bg-[#f9e7cb] text-[#121f31]'
                : 'border-white/10 bg-white/5 text-white/80 hover:bg-white/10'
            )}
          >
            {l.name}
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-lg bg-white/10 px-2.5 py-2 text-[10px]">
        <span className="font-medium text-[#f9e7cb]">{logos[selected].metric}</span>
        <span className="font-mono text-[9px] text-[#c9e2fb]">{logos[selected].team}</span>
      </div>
    </div>
  )
}

/* 7. Asymptote — Environment & API Key CTA Banner (asymptotelabs.ai | #006cff / #0d1d33) */
export function AsymptoteCtaDemo({ values = {} }: { values?: SaaSControlValues }) {
  const headline = String(values.headline ?? 'Govern every AI agent in production')
  const [env, setEnv] = useState<'Prod' | 'Staging'>('Prod')
  const [copied, setCopied] = useState(false)

  const token = env === 'Prod' ? 'asym_live_98f2a4c1' : 'asym_test_31b7d0e9'

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[300px] rounded-xl border border-[#006cff]/30 bg-gradient-to-br from-[#0d1d33] to-[#081221] p-3.5 text-white shadow-xl"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#006cff]/25 px-2 py-0.5 text-[9px] font-semibold text-[#98c4fa]">
          <Sparkles className="h-2.5 w-2.5" /> Agent Guardrails
        </span>
        <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[9px]">
          {(['Prod', 'Staging'] as const).map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setEnv(e)}
              className={cn(
                'rounded-full px-2 py-0.5 font-medium transition cursor-pointer',
                env === e ? 'bg-[#006cff] text-white' : 'text-zinc-300'
              )}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <h4 className="mt-2.5 text-xs font-bold leading-snug">{headline}</h4>

      <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5">
        <code className="font-mono text-[9px] text-[#cce2ff]">{token}</code>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(token).catch(() => {})
            setCopied(true)
            setTimeout(() => setCopied(false), 1200)
          }}
          className="inline-flex items-center gap-1 rounded bg-[#006cff] px-2 py-0.5 text-[9px] font-semibold text-white cursor-pointer"
        >
          {copied ? <Check className="h-2.5 w-2.5" /> : <Copy className="h-2.5 w-2.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

/* 8. Slash — Dark Fintech Editorial Footer (slash.com | #030304 / #35363a / #a7a7a8) */
export function SlashFooterDemo() {
  const [region, setRegion] = useState<'USD' | 'EUR' | 'GBP'>('USD')
  const [subscribed, setSubscribed] = useState(false)

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[305px] rounded-xl border border-[#35363a] bg-[#030304] p-3.5 text-[#a7a7a8]"
    >
      <div className="grid grid-cols-3 gap-2 text-[9px]">
        <div>
          <p className="font-bold text-white">Slash</p>
          <p className="mt-1 text-[8px] leading-relaxed text-[#868689]">
            Treasury, cards &amp; global rails.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Banking</p>
          <p className="mt-1">2% Cashback</p>
          <p>Working Capital</p>
        </div>
        <div>
          <p className="font-semibold text-white">Platform</p>
          <p className="mt-1">API Docs</p>
          <p>Security</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#35363a] pt-2.5">
        <div className="inline-flex rounded-md border border-[#35363a] bg-[#111113] p-0.5 text-[9px]">
          {(['USD', 'EUR', 'GBP'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={cn(
                'rounded px-1.5 py-0.5 font-mono transition cursor-pointer',
                region === r ? 'bg-white text-black font-semibold' : 'text-[#868689]'
              )}
            >
              {r}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSubscribed((s) => !s)}
          className="inline-flex items-center gap-1 rounded-md border border-[#35363a] bg-[#18181b] px-2 py-1 text-[9px] font-medium text-white hover:border-white/40 cursor-pointer"
        >
          {subscribed ? (
            <>
              <Check className="h-2.5 w-2.5 text-emerald-400" /> Subscribed
            </>
          ) : (
            <>
              Changelog <ArrowUpRight className="h-2.5 w-2.5" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}

/* 9. Auth0 — Enterprise Passkey & SSO Sign-In (auth0.com | #280148 / #d74b68 / #7617bb) */
export function Auth0PasskeySignInDemo() {
  const [method, setMethod] = useState<'Passkey' | 'SSO'>('Passkey')
  const [verified, setVerified] = useState(false)

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[275px] rounded-xl border border-[#7617bb]/40 bg-gradient-to-b from-[#280148] to-[#160129] p-3.5 text-white shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10px] font-bold">
          <ShieldCheck className="h-3.5 w-3.5 text-[#d74b68]" />
          Universal Auth
        </span>
        <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[9px]">
          {(['Passkey', 'SSO'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMethod(m)
                setVerified(false)
              }}
              className={cn(
                'rounded-full px-2 py-0.5 font-medium transition cursor-pointer',
                method === m ? 'bg-[#d74b68] text-white' : 'text-zinc-300'
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-white/10 bg-black/30 p-2.5 text-center">
        {method === 'Passkey' ? (
          <Fingerprint className="mx-auto h-6 w-6 text-[#d74b68]" />
        ) : (
          <KeyRound className="mx-auto h-6 w-6 text-[#c084fc]" />
        )}
        <p className="mt-1.5 text-[10px] text-zinc-200">
          {method === 'Passkey' ? 'WebAuthn Biometric Challenge' : 'SAML 2.0 Okta / Google Workspace'}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setVerified((v) => !v)}
        className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#d74b68] py-1.5 text-[10px] font-semibold text-white hover:opacity-95 cursor-pointer"
      >
        {verified ? (
          <>
            <Check className="h-3 w-3" /> Session Verified
          </>
        ) : (
          <>Continue with {method}</>
        )}
      </button>
    </div>
  )
}

/* 10. Entelligence — PR Intelligence & Model Router Dashboard (entelligence.ai | #7cd701 / #fefefe) */
export function EntelligenceTelemetryDemo() {
  const [filter, setFilter] = useState<'all' | 'flagged'>('all')
  const prs = [
    { id: '#412', title: 'Migrate webhook signer', model: 'Haiku', risk: 'Low', flagged: false },
    { id: '#415', title: 'Update RLS policy check', model: 'Opus', risk: 'Review', flagged: true },
    { id: '#418', title: 'Cache billing usage', model: 'Flash', risk: 'Low', flagged: false },
  ]

  const shown = filter === 'all' ? prs : prs.filter((p) => p.flagged)

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[300px] rounded-xl border border-zinc-200 bg-[#fefefe] p-3 text-zinc-900 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold">
          <GitPullRequest className="h-3.5 w-3.5 text-[#5aa300]" />
          PR Router
        </span>
        <div className="inline-flex rounded-full bg-zinc-100 p-0.5 text-[9px]">
          {(['all', 'flagged'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full px-2 py-0.5 font-medium capitalize transition cursor-pointer',
                filter === f ? 'bg-zinc-900 text-white' : 'text-zinc-600'
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {shown.map((pr) => (
          <div
            key={pr.id}
            className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-[9px]"
          >
            <div className="min-w-0 pr-2">
              <span className="font-mono font-semibold text-zinc-500">{pr.id}</span>{' '}
              <span className="truncate font-medium text-zinc-900">{pr.title}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="rounded bg-zinc-200 px-1.5 py-0.5 font-mono text-[8px] text-zinc-700">
                {pr.model}
              </span>
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 font-semibold',
                  pr.flagged ? 'bg-amber-100 text-amber-800' : 'bg-[#7cd701]/25 text-[#3f7300]'
                )}
              >
                {pr.risk}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between text-[9px] text-zinc-500">
        <span className="inline-flex items-center gap-1">
          <Layers className="h-2.5 w-2.5" /> Incident memory active
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[#4f8f00]">
          <Terminal className="h-2.5 w-2.5" /> -38% token cost
        </span>
      </div>
    </div>
  )
}
