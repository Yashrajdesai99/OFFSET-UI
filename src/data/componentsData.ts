import { RegistryComponent } from '../types/registry'

export const REGISTRY_COMPONENTS: RegistryComponent[] = [
  // REAL ORIGINKIT COMPONENTS
  {
    id: 'ok-satin-crescent',
    slug: 'satin-crescent-bloom',
    name: 'Satin Crescent Bloom Shader',
    category: 'Shaders',
    isOriginKit: true,
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Full-frame WebGL shader of four mirrored satin crescents whose creased leaves fan from corners and breathe around a dark core.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#4f46e5' },
    tags: ['webgl', 'shader', 'satin', 'background'],
    dependencies: [],
    installs: 24800,
    likes: 3420,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add satin-crescent-bloom',
    aiPrompt: 'Add the Satin Crescent Bloom WebGL background shader from OriginKit (src/components/originkit/satin-crescent-bloom.tsx) with zero external npm dependencies.',
    controls: [],
    code: `import SatinCrescentBloom from "@/components/originkit/satin-crescent-bloom";

export function Usage() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl">
      <SatinCrescentBloom style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }} />
    </div>
  );
}`,
  },
  {
    id: 'ok-hexagon-hyperspace',
    slug: 'hexagon-hyperspace',
    name: 'Hexagon Hyperspace Tunnel',
    category: 'Shaders',
    isOriginKit: true,
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'WebGL background where lanes of nested flat-top hexagon outlines stream outward in perspective from a pulsing core.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#06b6d4' },
    tags: ['webgl', 'hexagon', 'tunnel', 'shader'],
    dependencies: [],
    installs: 19200,
    likes: 2840,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add hexagon-hyperspace',
    aiPrompt: 'Integrate the Hexagon Hyperspace WebGL shader background (src/components/originkit/hexagon-hyperspace.tsx) into a hero or shader container.',
    controls: [],
    code: `import HexagonHyperspace from "@/components/originkit/hexagon-hyperspace";

export function Usage() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl">
      <HexagonHyperspace style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }} />
    </div>
  );
}`,
  },
  {
    id: 'ok-holo-flip-badge',
    slug: 'holo-flip-badge',
    name: 'Holo Flip Trading Badge',
    category: 'Cards',
    isOriginKit: true,
    publishedDate: '12/09/2026',
    description: '3D trading card hanging from a wire that tilts toward your pointer, flips to a holographic back on click, and animates stat bars.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#ec4899' },
    tags: ['3d', 'holographic', 'card', 'flip', 'spring'],
    dependencies: [],
    installs: 21450,
    likes: 3190,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add holo-flip-badge',
    aiPrompt: 'Render the interactive 3D Holo Flip Badge card component (src/components/originkit/holo-flip-badge.tsx) with pointer tilt and click-to-flip physics.',
    controls: [],
    code: `import HoloFlipBadge from "@/components/originkit/holo-flip-badge";

export function Usage() {
  return (
    <div className="relative h-[440px] w-full overflow-hidden rounded-2xl bg-zinc-950">
      <HoloFlipBadge style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }} />
    </div>
  );
}`,
  },
  {
    id: 'ok-status-dot-picker',
    slug: 'status-dot-picker',
    name: 'Morphing Status Dot Picker',
    category: 'Navigation',
    isOriginKit: true,
    publishedDate: '12/09/2026',
    description: 'Avatar status dot that morphs smoothly into a three-button pill on hover with tooltips and shrinks back on click.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#10b981' },
    tags: ['avatar', 'status', 'morph', 'pill'],
    dependencies: [],
    installs: 17320,
    likes: 2150,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add status-dot-picker',
    aiPrompt: 'Use the StatusDotPicker interactive avatar presence selector from src/components/originkit/status-dot-picker.tsx.',
    controls: [],
    code: `import StatusDotPicker from "@/components/originkit/status-dot-picker";

export function Usage() {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-2xl">
      <StatusDotPicker style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }} />
    </div>
  );
}`,
  },
  {
    id: 'ok-qr-code-assemble',
    slug: 'qr-code-assemble',
    name: 'Particle QR Code Assemble',
    category: 'Transitions',
    isOriginKit: true,
    publishedDate: '12/08/2026',
    description: 'Scannable QR code whose modules fly out of a central trigger button along curved trajectories and settle into place.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#8b5cf6' },
    tags: ['qr', 'particles', 'canvas', 'assemble'],
    dependencies: [],
    installs: 15890,
    likes: 2040,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add qr-code-assemble',
    aiPrompt: 'Embed QRCodeAssemble (src/components/originkit/qr-code-assemble.tsx) to animate QR matrix modules flying in on curved particle paths.',
    controls: [],
    code: `import QRCodeAssemble from "@/components/originkit/qr-code-assemble";

export function Usage() {
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-2xl">
      <QRCodeAssemble style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }} />
    </div>
  );
}`,
  },
  {
    id: 'ok-crystal-glow',
    slug: 'crystal-glow',
    name: 'Crystal Glow Sparkle CTA',
    category: 'Buttons',
    isOriginKit: true,
    publishedDate: '12/08/2026',
    description: 'Extruded 3D text CTA button with crystalline diagonal glare sweep and staggered sparkle stars on hover.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#f59e0b' },
    tags: ['button', 'glare', 'sparkle', 'motion'],
    dependencies: ['motion'],
    installs: 16410,
    likes: 1980,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add crystal-glow',
    aiPrompt: 'Render the CrystalGlow sparkle glare button (src/components/originkit/crystal-glow.tsx) with custom label and shadow color.',
    controls: [
      { key: 'text', label: 'Display Text', type: 'text', defaultValue: 'CRYSTAL GLOW' },
      { key: 'shadowColor', label: 'Extrude Color', type: 'select', defaultValue: '#4f46e5', options: ['#4f46e5', '#F57F17', '#ec4899', '#10b981'] },
    ],
    code: `import CrystalGlow from "@/components/originkit/crystal-glow";

export function Usage() {
  return <CrystalGlow text="CRYSTAL GLOW" fontSize={36} shadowColor="#4f46e5" />;
}`,
  },
  {
    id: 'ok-bloom-wave-text',
    slug: 'bloom-wave-text',
    name: 'Bloom Wave Botanical Text',
    category: 'Text',
    isOriginKit: true,
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Canvas typography where five-petal flowers bloom inside letterforms along a left-to-right wave front before solid ink fills in.',
    author: { name: 'OriginKit', handle: '@originkit', badge: 'OriginKit', color: '#ec4899' },
    tags: ['text', 'flowers', 'bloom', 'canvas'],
    dependencies: [],
    installs: 14920,
    likes: 2210,
    inspiredBy: 'originkit.dev',
    cliCommand: 'npx originkit add bloom-wave-text',
    aiPrompt: 'Use BloomWaveText from src/components/originkit/bloom-wave-text.tsx for animated floral canvas typography.',
    controls: [],
    code: `import BloomWaveText from "@/components/originkit/bloom-wave-text";

export function Usage() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl">
      <BloomWaveText text="Hover Me" style={{ minWidth: 0, minHeight: 0, width: "100%", height: "100%" }} />
    </div>
  );
}`,
  },
  {
    id: 'sec-supahero-split',
    slug: 'supahero-split-hero',
    name: 'Supahero Editorial SaaS Hero',
    category: 'Heroes',
    publishedDate: '12/06/2026',
    description: 'High-converting SaaS hero section with pill announcement badge, tight-tracked display headline, and interactive dual CTA.',
    author: { name: 'Supahero', handle: '@supahero_io', color: '#f97316' },
    tags: ['hero', 'saas', 'landing'],
    dependencies: ['lucide-react'],
    installs: 18400,
    likes: 1620,
    inspiredBy: 'supahero.io',
    cliCommand: 'npx 21st@latest add supahero-split-hero',
    aiPrompt: 'Create a compact SaaS hero block with pill badge, bold gradient headline, primary CTA, and secondary demo trigger.',
    controls: [],
    code: `export function SupaheroSplit() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-white/10 dark:bg-zinc-950">
      <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-[#0055FF]">New Release v2.4</span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Ship product faster with AI</h1>
      <div className="mt-6 flex justify-center gap-3">
        <button className="rounded-full bg-[#0055FF] px-5 py-2 text-xs font-medium text-white">Start free</button>
        <button className="rounded-full border px-5 py-2 text-xs font-medium">Book demo</button>
      </div>
    </section>
  )
}`,
  },
  {
    id: 'sec-cta-banner',
    slug: 'conversion-cta-banner',
    name: 'Gradient Glow CTA Banner',
    category: 'CTAs',
    publishedDate: '12/04/2026',
    description: 'Focused conversion call-to-action card with radial aura glow, clear value prop, and dual action pills.',
    author: { name: 'CTA Gallery', handle: '@cta_gallery', color: '#ec4899' },
    tags: ['cta', 'conversion', 'banner'],
    dependencies: [],
    installs: 11240,
    likes: 980,
    inspiredBy: 'cta.gallery',
    cliCommand: 'npx 21st@latest add conversion-cta-banner',
    aiPrompt: 'Design a sleek centered CTA banner with dark surface, subtle top radial glow, and primary/secondary pill buttons.',
    controls: [],
    code: `export function ConversionCTA() {
  return (
    <div className="rounded-2xl bg-zinc-950 p-8 text-center text-white">
      <h2 className="text-2xl font-bold">Ready to ship your UI?</h2>
      <p className="mt-2 text-sm text-zinc-400">Copy production components in seconds.</p>
      <button className="mt-5 rounded-full bg-white px-6 py-2 text-xs font-semibold text-zinc-950">Get started</button>
    </div>
  )
}`,
  },
  {
    id: 'sec-studio-footer',
    slug: 'studio-sitemap-footer',
    name: 'Editorial Sitemap Footer',
    category: 'Footers',
    publishedDate: '12/02/2026',
    description: 'Clean 4-column studio footer with live system status indicator, newsletter micro-input, and balanced link hierarchy.',
    author: { name: 'Footer.design', handle: '@footer_design', color: '#64748b' },
    tags: ['footer', 'sitemap', 'status'],
    dependencies: [],
    installs: 10950,
    likes: 910,
    inspiredBy: 'footer.design',
    cliCommand: 'npx 21st@latest add studio-sitemap-footer',
    aiPrompt: 'Create a minimal 4-column editorial website footer with brand mark, links, and green operational status pill.',
    controls: [],
    code: `export function StudioFooter() {
  return (
    <footer className="rounded-xl border border-zinc-200 bg-white p-6 text-xs dark:border-white/10 dark:bg-zinc-950">
      <div className="grid grid-cols-3 gap-4">
        <div><p className="font-bold">Kinetix</p><p className="mt-1 text-zinc-500">UI Registry</p></div>
        <div><p className="font-semibold">Product</p><p className="mt-1 text-zinc-500">Components</p></div>
        <div><p className="font-semibold">Legal</p><p className="mt-1 text-zinc-500">MIT License</p></div>
      </div>
    </footer>
  )
}`,
  },
  {
    id: 'sec-glass-signin',
    slug: 'glass-signin-card',
    name: 'Minimal Passkey Sign-In Card',
    category: 'Sign-in',
    publishedDate: '11/29/2026',
    description: 'Clean authentication card with interactive email input, passkey/OAuth quick buttons, and tactile submit state.',
    author: { name: 'Coss UI', handle: '@coss_ui', color: '#3b82f6' },
    tags: ['auth', 'sign-in', 'form'],
    dependencies: ['lucide-react'],
    installs: 13800,
    likes: 1120,
    inspiredBy: 'coss.com/ui',
    cliCommand: 'npx 21st@latest add glass-signin-card',
    aiPrompt: 'Build a minimal sign-in card with email field, passwordless magic-link button, and crisp hairline borders.',
    controls: [],
    code: `export function SignInCard() {
  return (
    <div className="w-72 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
      <h3 className="text-sm font-bold">Sign in to Studio</h3>
      <input placeholder="you@domain.com" className="mt-3 w-full rounded-lg border px-3 py-1.5 text-xs" />
      <button className="mt-3 w-full rounded-lg bg-[#0055FF] py-2 text-xs font-medium text-white">Continue</button>
    </div>
  )
}`,
  },
  {
    id: 'sec-metrics-dash',
    slug: 'realtime-metrics-dashboard',
    name: 'Sparkline Telemetry Widget',
    category: 'Dashboards',
    publishedDate: '11/26/2026',
    description: 'Compact analytics dashboard card with interactive 7d/30d range switch and crisp SVG area sparkline.',
    author: { name: 'BundUI', handle: '@bundui', color: '#0ea5e9' },
    tags: ['dashboard', 'analytics', 'sparkline'],
    dependencies: [],
    installs: 12650,
    likes: 1050,
    inspiredBy: 'bundui.io',
    cliCommand: 'npx 21st@latest add realtime-metrics-dashboard',
    aiPrompt: 'Create a clean telemetry KPI card with range toggle (24h / 7d / 30d) and responsive SVG sparkline curve.',
    controls: [],
    code: `export function TelemetryCard() {
  return (
    <div className="w-72 rounded-2xl border bg-zinc-950 p-4 text-white">
      <p className="text-xs text-zinc-400">Active Installs</p>
      <p className="mt-1 text-2xl font-bold">48,290</p>
    </div>
  )
}`,
  },
  {
    id: 'sec-testimonial-marquee',
    slug: 'testimonial-marquee-card',
    name: 'Social Proof Quote Card',
    category: 'Testimonials',
    publishedDate: '11/20/2026',
    description: 'Verified builder testimonial card with subtle surface wash, crisp typography, and X/Twitter handle badge.',
    author: { name: 'Eldora UI', handle: '@eldoraui', color: '#a855f7' },
    tags: ['testimonials', 'social-proof', 'quote'],
    dependencies: [],
    installs: 9420,
    likes: 830,
    inspiredBy: 'eldoraui.site',
    cliCommand: 'npx 21st@latest add testimonial-marquee-card',
    aiPrompt: 'Build a clean SaaS testimonial card with avatar, @handle, verified mark, and crisp quote typography.',
    controls: [],
    code: `export function TestimonialCard() {
  return (
    <div className="w-72 rounded-2xl border bg-white p-4 text-xs dark:bg-zinc-950">
      <p className="text-zinc-600 dark:text-zinc-300">"Copied 6 components in 5 minutes — best UI workflow."</p>
      <p className="mt-3 font-semibold">@dev_builder</p>
    </div>
  )
}`,
  },
  // SIGNATURE COMPONENTS FROM CULT UI, ACETERNITY, KOKONUT UI, AICSS
  {
    id: 'cult-dynamic-island',
    slug: 'dynamic-island',
    name: 'Dynamic Island Morph Pill',
    category: 'Transitions',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Spring-physics black pill inspired by Cult UI & iOS Dynamic Island that morphs width/height across compact, timer, and music states.',
    author: { name: 'Cult UI', handle: '@cult_ui', badge: 'Cult', color: '#171717' },
    tags: ['dynamic-island', 'morph', 'spring', 'pill'],
    dependencies: ['motion', 'lucide-react'],
    installs: 23100,
    likes: 2640,
    inspiredBy: 'cult-ui.com',
    cliCommand: 'npx 21st@latest add dynamic-island',
    aiPrompt: 'Build a Cult UI style Dynamic Island container with Motion spring size morphing across compact, timer, and now-playing states.',
    controls: [],
    code: `import { useState } from 'react'
import { motion } from 'motion/react'

export function DynamicIsland() {
  const [size, setSize] = useState<'compact' | 'large'>('compact')
  return (
    <motion.button
      layout
      onClick={() => setSize(size === 'compact' ? 'large' : 'compact')}
      className="rounded-full bg-black px-5 py-2.5 text-xs text-white shadow-xl"
    >
      {size === 'compact' ? 'Dynamic Island' : 'Timer · 04:20 Running'}
    </motion.button>
  )
}`,
  },
  {
    id: 'cult-morph-surface',
    slug: 'morph-surface-feedback',
    name: 'Morph Surface Feedback Pill',
    category: 'Buttons',
    isNew: true,
    publishedDate: '12/09/2026',
    description: 'Compact Feedback button that springs open in-place via layoutId into a live textarea feedback surface and collapses on submit.',
    author: { name: 'Cult UI', handle: '@cult_ui', color: '#171717' },
    tags: ['feedback', 'morph', 'popover', 'layoutId'],
    dependencies: ['motion', 'lucide-react'],
    installs: 16500,
    likes: 1840,
    inspiredBy: 'cult-ui.com',
    cliCommand: 'npx 21st@latest add morph-surface-feedback',
    aiPrompt: 'Create a Cult UI Morph Surface button that expands seamlessly in-place into a compact feedback textarea card.',
    controls: [],
    code: `import { useState } from 'react'
import { motion } from 'motion/react'

export function MorphFeedback() {
  const [open, setOpen] = useState(false)
  return open ? (
    <motion.div layoutId="morph" className="w-64 rounded-2xl border bg-white p-3 shadow-xl">
      <textarea placeholder="Share feedback..." className="w-full text-xs outline-none" rows={2} />
      <button onClick={() => setOpen(false)} className="mt-2 rounded-lg bg-zinc-950 px-3 py-1 text-xs text-white">Send</button>
    </motion.div>
  ) : (
    <motion.button layoutId="morph" onClick={() => setOpen(true)} className="rounded-full border bg-white px-4 py-1.5 text-xs font-medium shadow">
      Feedback
    </motion.button>
  )
}`,
  },
  {
    id: 'aceternity-animated-tooltip',
    slug: 'animated-tooltip-stack',
    name: 'Animated Avatar Tooltip Stack',
    category: 'Cards',
    publishedDate: '12/08/2026',
    description: 'Overlapping avatar stack from Aceternity UI where hovering lifts each avatar and spawns a pointer-reactive rotating spring tooltip.',
    author: { name: 'Aceternity UI', handle: '@aceternity', color: '#2563eb' },
    tags: ['tooltip', 'avatars', 'spring', 'hover'],
    dependencies: ['motion'],
    installs: 29400,
    likes: 2910,
    inspiredBy: 'ui.aceternity.com',
    cliCommand: 'npx 21st@latest add animated-tooltip-stack',
    aiPrompt: 'Build an overlapping circular avatar row with a spring-animated floating dark tooltip that tilts subtly with cursor X offset.',
    controls: [],
    code: `import { useState } from 'react'
import { motion } from 'motion/react'

const PEOPLE = ['Alex · Design', 'Maya · Motion', 'Liam · Shaders', 'Sora · AI']

export function AnimatedTooltipStack() {
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <div className="flex items-center">
      {PEOPLE.map((p, i) => (
        <div key={p} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} className="relative -ml-2 first:ml-0">
          {hovered === i && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-950 px-2.5 py-1 text-[11px] text-white shadow">
              {p}
            </motion.div>
          )}
          <div className="h-9 w-9 rounded-full border-2 border-white bg-indigo-500 text-center leading-8 text-xs font-bold text-white">{p[0]}</div>
        </div>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'aceternity-vanish-input',
    slug: 'placeholders-vanish-input',
    name: 'Placeholders & Vanish Input',
    category: 'Text',
    publishedDate: '12/07/2026',
    description: 'Animated pill input from Aceternity UI that cycles upward-sliding placeholder suggestions and dissolves submitted text.',
    author: { name: 'Aceternity UI', handle: '@aceternity', color: '#2563eb' },
    tags: ['input', 'placeholder', 'vanish', 'search'],
    dependencies: ['motion', 'lucide-react'],
    installs: 24700,
    likes: 2380,
    inspiredBy: 'ui.aceternity.com',
    cliCommand: 'npx 21st@latest add placeholders-vanish-input',
    aiPrompt: 'Create a pill search input that cycles animated placeholder strings vertically and clears with a dissolve burst on submit.',
    controls: [],
    code: `import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export function VanishInput() {
  const [val, setVal] = useState('')
  return (
    <form onSubmit={(e) => { e.preventDefault(); setVal('') }} className="flex w-72 items-center rounded-full border bg-white px-4 py-2 shadow-sm">
      <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask Aceternity anything..." className="w-full text-xs outline-none" />
      <button type="submit" className="rounded-full bg-zinc-900 p-1.5 text-white"><ArrowRight className="h-3 w-3" /></button>
    </form>
  )
}`,
  },
  {
    id: 'kokonut-detent-dial',
    slug: 'detent-rotary-dial',
    name: 'Detent Rotary Dial (IN-05)',
    category: 'Navigation',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Tactile circular hardware dial from Kokonut UI surrounded by radial tick marks, coral-orange indicator, and step snap controls.',
    author: { name: 'Kokonut UI', handle: '@kokonutui', color: '#f43f5e' },
    tags: ['dial', 'knob', 'hardware', 'interactive'],
    dependencies: [],
    installs: 15600,
    likes: 2140,
    inspiredBy: 'kokonutui.com',
    cliCommand: 'npx 21st@latest add detent-rotary-dial',
    aiPrompt: 'Create a circular Detent Rotary Dial component with 24 radial tick marks, active coral accent, and step +/- or drag rotation.',
    controls: [],
    code: `import { useState } from 'react'

export function DetentDial() {
  const [temp, setTemp] = useState(21)
  return (
    <button onClick={() => setTemp((t) => (t >= 28 ? 16 : t + 1))} className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-zinc-200 bg-white shadow-inner">
      <span className="text-[10px] text-zinc-400">TEMP</span>
      <span className="font-mono text-lg font-bold">{temp}.0°</span>
    </button>
  )
}`,
  },
  {
    id: 'aicss-thinking-reasoning',
    slug: 'ai-thinking-reasoning',
    name: 'Thinking + Reasoning Accordion',
    category: 'AI chats',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'AICSS collapsible reasoning block that streams agent thought steps and folds neatly into a "Thought for 3s" summary toggle.',
    author: { name: 'AICSS Lab', handle: '@aicss_dev', color: '#111111' },
    tags: ['ai', 'reasoning', 'thinking', 'accordion'],
    dependencies: ['motion', 'lucide-react'],
    installs: 19800,
    likes: 2490,
    inspiredBy: 'aicss.dev',
    cliCommand: 'npx 21st@latest add ai-thinking-reasoning',
    aiPrompt: 'Create an AI Thinking & Reasoning accordion with shimmering status label, expandable multi-line trace, and elapsed duration badge.',
    controls: [],
    code: `import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function ThinkingBlock() {
  const [open, setOpen] = useState(true)
  return (
    <div className="w-72 rounded-xl border border-zinc-200 bg-white p-3 text-xs">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between font-medium">
        <span>Thought for 2.4s</span>
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && <p className="mt-2 text-zinc-500">Checked design tokens, verified WCAG contrast, generated TSX.</p>}
    </div>
  )
}`,
  },
  {
    id: 'aicss-reasoning-effort',
    slug: 'reasoning-effort-slider',
    name: 'Reasoning Effort Stepped Pill',
    category: 'AI chats',
    publishedDate: '12/09/2026',
    description: 'Stepped pill slider from AICSS with 4 graduated effort levels (Low, Medium, High, Extra High) and animated indicator badge.',
    author: { name: 'AICSS Lab', handle: '@aicss_dev', color: '#111111' },
    tags: ['ai', 'effort', 'slider', 'controls'],
    dependencies: ['motion'],
    installs: 14100,
    likes: 1790,
    inspiredBy: 'aicss.dev',
    cliCommand: 'npx 21st@latest add reasoning-effort-slider',
    aiPrompt: 'Build a stepped pill Reasoning Effort selector (Low, Medium, High, Extra High) with vertical tick marks and smooth pill indicator.',
    controls: [],
    code: `import { useState } from 'react'

const LEVELS = ['Low', 'Medium', 'High', 'Extra']

export function ReasoningEffort() {
  const [idx, setIdx] = useState(2)
  return (
    <div className="inline-flex items-center gap-1 rounded-full border bg-zinc-100 p-1">
      {LEVELS.map((l, i) => (
        <button key={l} onClick={() => setIdx(i)} className={\`rounded-full px-3 py-1 text-xs font-medium \${idx === i ? 'bg-zinc-950 text-white' : 'text-zinc-500'}\`}>
          {l}
        </button>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'kokonut-tool-trace',
    slug: 'ai-tool-calls-trace',
    name: 'AI Tool Calls & Elapsed Trace',
    category: 'AI chats',
    publishedDate: '12/08/2026',
    description: 'Kokonut UI AI-12 tool execution trace showing live tool steps, status dots, and latency timers with collapsible summary.',
    author: { name: 'Kokonut UI', handle: '@kokonutui', color: '#10b981' },
    tags: ['ai', 'tool-calls', 'trace', 'agent'],
    dependencies: ['lucide-react'],
    installs: 16200,
    likes: 1920,
    inspiredBy: 'kokonutui.com',
    cliCommand: 'npx 21st@latest add ai-tool-calls-trace',
    aiPrompt: 'Build an inline AI Tool Calls trace component showing step-by-step tool calls, green completion dots, and millisecond latency.',
    controls: [],
    code: `export function ToolTrace() {
  const steps = [
    { tool: 'search_registry', ms: '18ms' },
    { tool: 'extract_tokens', ms: '42ms' },
    { tool: 'verify_build', ms: '120ms' },
  ]
  return (
    <div className="w-64 space-y-1.5 rounded-xl border bg-white p-3 text-xs">
      {steps.map((s) => (
        <div key={s.tool} className="flex items-center justify-between">
          <span className="font-mono text-zinc-700">{s.tool}</span>
          <span className="font-mono text-emerald-600">{s.ms}</span>
        </div>
      ))}
    </div>
  )
}`,
  },

  // 21ST.DEV / AI / MOTION COMMUNITY COMPONENTS
  {
    id: 'comp-thinking-orb',
    slug: 'ai-thinking-orb',
    name: 'Organic AI Thinking Orb',
    category: 'AI chats',
    publishedDate: '12/07/2026',
    description: 'Fluid multi-layered voice & reasoning orb with distinct Idle, Listening, Thinking, and Responding kinetic states.',
    author: { name: 'Elena Vance', handle: '@elena_motion', badge: 'AI Kit', color: '#8b5cf6' },
    tags: ['ai', 'orb', 'voice', 'ambient'],
    dependencies: ['motion', 'lucide-react'],
    installs: 16820,
    likes: 1890,
    isNew: true,
    inspiredBy: 'orbs.jakubantalik.com',
    cliCommand: 'npx 21st@latest add ai-thinking-orb',
    aiPrompt: 'Design an interactive AI Thinking Orb component with smooth state transitions between idle, listening, thinking, and responding using layered rotating conic/radial gradients.',
    controls: [
      { key: 'state', label: 'Agent State', type: 'select', defaultValue: 'thinking', options: ['idle', 'listening', 'thinking', 'responding'] },
      { key: 'palette', label: 'Color Aura', type: 'select', defaultValue: 'Violet', options: ['Violet', 'Cyan', 'Rose'] },
    ],
    code: `import { motion } from 'motion/react'

type OrbState = 'idle' | 'listening' | 'thinking' | 'responding'

export function AIThinkingOrb({ state = 'thinking' }: { state?: OrbState }) {
  const speed = state === 'thinking' ? 2.2 : state === 'responding' ? 3.2 : 7
  const scale = state === 'listening' ? [1, 1.09, 1] : state === 'responding' ? [1, 1.14, 0.96, 1] : [1, 1.03, 1]

  return (
    <motion.div
      animate={{ scale }}
      transition={{ duration: speed, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex h-28 w-28 items-center justify-center rounded-full"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: speed * 1.5, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full bg-[conic-gradient(from_90deg,#6366f1,#a855f7,#06b6d4,#6366f1)] blur-md opacity-85"
      />
      <div className="relative h-24 w-24 rounded-full bg-zinc-950/70 backdrop-blur-md ring-1 ring-white/25" />
    </motion.div>
  )
}`,
  },
  {
    id: 'comp-ai-composer',
    slug: 'ai-agent-composer',
    name: 'AI Agent Prompt Composer',
    category: 'AI chats',
    publishedDate: '12/06/2026',
    description: 'AI-native chat input with "/" slash command palette, model switcher pill, context chips, and live streaming demo.',
    author: { name: 'aicss Lab', handle: '@aicss_dev', badge: 'AI UI', color: '#06b6d4' },
    tags: ['ai-chat', 'composer', 'slash-menu', 'streaming'],
    dependencies: ['motion', 'lucide-react'],
    installs: 12940,
    likes: 1120,
    isNew: true,
    inspiredBy: 'aicss.dev',
    cliCommand: 'npx 21st@latest add ai-agent-composer',
    aiPrompt: 'Create a modern AI Agent Prompt Composer with slash command suggestions, model selector dropdown, file context pills, and simulated token streaming output.',
    controls: [
      { key: 'placeholder', label: 'Placeholder', type: 'text', defaultValue: 'Ask anything or type "/" for commands...' },
      { key: 'showTools', label: 'Show Context Chips', type: 'boolean', defaultValue: true },
    ],
    code: `import { useState } from 'react'
import { Sparkles, Send, Paperclip } from 'lucide-react'

export function AIAgentComposer() {
  const [prompt, setPrompt] = useState('')
  const [model, setModel] = useState('Gemini 3 Pro')

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg dark:border-white/10 dark:bg-zinc-900">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask anything or type '/' for commands..."
        rows={2}
        className="w-full resize-none bg-transparent text-sm focus:outline-none"
      />
      <div className="mt-2 flex items-center justify-between border-t border-zinc-200 pt-2 dark:border-white/10">
        <div className="flex items-center gap-2">
          <button className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs dark:bg-white/5">{model}</button>
          <button className="rounded-lg p-1.5 text-zinc-500"><Paperclip className="h-3.5 w-3.5" /></button>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-lg bg-[#0055FF] px-3 py-1.5 text-xs font-medium text-white">
          <Sparkles className="h-3.5 w-3.5" /> Run <Send className="h-3 w-3" />
        </button>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'comp-liquid-metal-btn',
    slug: 'liquid-metal-button',
    name: 'Liquid Metal Magnetic Button',
    category: 'Buttons',
    publishedDate: '12/05/2026',
    description: 'Cursor-reactive specular metallic sheen with spring magnetism and crisp 120ms tactile press feedback.',
    author: { name: 'Jakub Studio', handle: '@jakub_ui', badge: 'Core', color: '#6366f1' },
    tags: ['button', 'liquid-metal', 'magnetic'],
    dependencies: ['motion', 'lucide-react'],
    installs: 14280,
    likes: 1290,
    inspiredBy: 'metal.jakubantalik.com',
    cliCommand: 'npx 21st@latest add liquid-metal-button',
    aiPrompt: 'Create a Liquid Metal Magnetic Button in React + Motion that tracks pointer coordinates for a radial metallic sheen, gently translates toward the cursor on hover, and compresses smoothly on tap.',
    controls: [
      { key: 'label', label: 'Button Label', type: 'text', defaultValue: 'Deploy to Production' },
      { key: 'sheenTone', label: 'Specular Tone', type: 'select', defaultValue: 'Silver', options: ['Silver', 'Indigo', 'Emerald', 'Amber'] },
      { key: 'magnetic', label: 'Magnetic Pull', type: 'boolean', defaultValue: true },
    ],
    code: `import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export function LiquidMetalButton({ label = 'Deploy to Production' }: { label?: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, glowX: 50, glowY: 50 })

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const relX = e.clientX - rect.left
    const relY = e.clientY - rect.top
    setPos({
      x: (relX - rect.width / 2) * 0.18,
      y: (relY - rect.height / 2) * 0.22,
      glowX: (relX / rect.width) * 100,
      glowY: (relY / rect.height) * 100,
    })
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0, glowX: 50, glowY: 50 })}
      animate={{ x: pos.x, y: pos.y }}
      whileTap={{ scale: 0.96 }}
      className="rounded-full border border-white/25 bg-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-xl"
      style={{
        backgroundImage: \`radial-gradient(circle at \${pos.glowX}% \${pos.glowY}%, rgba(255,255,255,0.28), rgba(255,255,255,0.03) 55%)\`,
      }}
    >
      <span className="flex items-center gap-2">{label} <ArrowUpRight className="h-4 w-4" /></span>
    </motion.button>
  )
}`,
  },
  {
    id: 'comp-border-beam',
    slug: 'border-beam-card',
    name: 'Border Beam SaaS Card',
    category: 'Cards',
    publishedDate: '12/04/2026',
    description: 'High-craft SaaS feature card with a GPU-accelerated rotating conic light beam traveling along a 1px hairline border.',
    author: { name: 'Jakub Antalik', handle: '@jakub_beam', color: '#06b6d4' },
    tags: ['border-beam', 'card', 'saas'],
    dependencies: ['lucide-react'],
    installs: 19450,
    likes: 1640,
    inspiredBy: 'beam.jakubantalik.com',
    cliCommand: 'npx 21st@latest add border-beam-card',
    aiPrompt: 'Build a Border Beam Card using a 1px masked conic-gradient wrapper that rotates smoothly around the perimeter over a sleek dark glass surface.',
    controls: [
      { key: 'title', label: 'Card Title', type: 'text', defaultValue: 'Edge Inference Engine' },
      { key: 'beamColor', label: 'Beam Color', type: 'select', defaultValue: '#6366f1', options: ['#6366f1', '#06b6d4', '#ec4899', '#10b981'] },
      { key: 'speed', label: 'Orbit Speed (s)', type: 'range', defaultValue: 4, min: 2, max: 10, step: 1 },
    ],
    code: `export function BorderBeamCard({ title = 'Edge Inference Engine', beamColor = '#6366f1', speed = 4 }) {
  return (
    <div className="relative overflow-hidden rounded-2xl p-[1px]">
      <div
        className="animate-border-beam absolute inset-[-120%]"
        style={{
          ['--beam-duration' as string]: \`\${speed}s\`,
          background: \`conic-gradient(from 0deg, transparent 72%, \${beamColor} 88%, #ffffff 95%, transparent 100%)\`,
        }}
      />
      <div className="relative rounded-[15px] bg-zinc-950 p-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-1.5 text-sm text-zinc-400">Zero-cold-start global edge routing.</p>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'comp-spotlight-bento',
    slug: 'spotlight-bento-grid',
    name: 'Spotlight Bento Grid',
    category: 'Cards',
    publishedDate: '12/03/2026',
    description: 'Pointer-tracking radial spotlight bento layout that illuminates card borders and surfaces at 60fps.',
    author: { name: 'Aceternity', handle: '@aceternity', color: '#10b981' },
    tags: ['bento', 'spotlight', 'dashboard'],
    dependencies: ['lucide-react'],
    installs: 21300,
    likes: 1750,
    inspiredBy: 'ui.aceternity.com',
    cliCommand: 'npx 21st@latest add spotlight-bento-grid',
    aiPrompt: 'Create a 3-cell Bento Grid where each tile tracks pointer position via radial-gradient spotlight glow on hover without layout thrashing.',
    controls: [
      { key: 'glowColor', label: 'Spotlight Color', type: 'select', defaultValue: 'Indigo', options: ['Indigo', 'Cyan', 'Emerald'] },
      { key: 'compact', label: 'Compact Density', type: 'boolean', defaultValue: false },
    ],
    code: `import { useState } from 'react'

export function SpotlightCard({ title, metric }: { title: string; metric: string }) {
  const [coords, setCoords] = useState({ x: -200, y: -200 })
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setCoords({ x: e.clientX - r.left, y: e.clientY - r.top })
      }}
      onMouseLeave={() => setCoords({ x: -200, y: -200 })}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950 p-4"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: \`radial-gradient(220px circle at \${coords.x}px \${coords.y}px, rgba(99,102,241,0.18), transparent 70%)\` }}
      />
      <p className="text-xs text-zinc-400">{title}</p>
      <p className="mt-1 text-xl font-semibold text-white">{metric}</p>
    </div>
  )
}`,
  },
  {
    id: 'comp-physics-dock',
    slug: 'macos-physics-dock',
    name: 'macOS Physics Magnification Dock',
    category: 'Navigation',
    publishedDate: '12/02/2026',
    description: 'Spring-driven floating dock with smooth cursor proximity scaling, floating tooltips, and active app dots.',
    author: { name: 'Skiper UI', handle: '@skiper_ui', color: '#f59e0b' },
    tags: ['dock', 'macos', 'spring', 'navigation'],
    dependencies: ['motion', 'lucide-react'],
    installs: 15110,
    likes: 1410,
    inspiredBy: 'skiper-ui.com',
    cliCommand: 'npx 21st@latest add macos-physics-dock',
    aiPrompt: 'Build a macOS-style interactive icon dock using Motion springs where hovered icons smoothly magnify and neighboring icons scale proportionally.',
    controls: [
      { key: 'magnification', label: 'Magnify Scale', type: 'range', defaultValue: 1.5, min: 1.2, max: 1.9, step: 0.1 },
      { key: 'showLabels', label: 'Hover Tooltips', type: 'boolean', defaultValue: true },
    ],
    code: `import { useState } from 'react'
import { motion } from 'motion/react'
import { Home, Search, Layers, Terminal, Sparkles } from 'lucide-react'

const ITEMS = [Home, Search, Layers, Terminal, Sparkles]

export function PhysicsDock({ magnification = 1.5 }: { magnification?: number }) {
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-zinc-900/90 px-3 py-2">
      {ITEMS.map((Icon, i) => {
        const dist = hovered === null ? 99 : Math.abs(hovered - i)
        const scale = dist === 0 ? magnification : dist === 1 ? 1 + (magnification - 1) * 0.45 : 1
        return (
          <motion.button
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            animate={{ scale, y: dist === 0 ? -6 : 0 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white"
          >
            <Icon className="h-4 w-4" />
          </motion.button>
        )
      })}
    </div>
  )
}`,
  },
  {
    id: 'comp-holo-tilt',
    slug: 'holographic-tilt-card',
    name: '3D Foil Holographic Card',
    category: 'Cards',
    publishedDate: '12/01/2026',
    description: 'Pointer-driven 3D perspective tilt card with iridescent foil glare and layered Z-depth typography.',
    author: { name: 'Hover Craft', handle: '@hover_dev', color: '#ec4899' },
    tags: ['3d', 'tilt', 'holographic', 'card'],
    dependencies: [],
    installs: 11840,
    likes: 1060,
    inspiredBy: 'hover.dev',
    cliCommand: 'npx 21st@latest add holographic-tilt-card',
    aiPrompt: 'Create an interactive 3D tilt card with perspective rotation derived from mouse coordinates and an iridescent specular glare overlay.',
    controls: [
      { key: 'maxTilt', label: 'Max Tilt (deg)', type: 'range', defaultValue: 16, min: 6, max: 24, step: 2 },
      { key: 'foilGlare', label: 'Holographic Glare', type: 'boolean', defaultValue: true },
    ],
    code: `import { useState } from 'react'

export function HolographicTiltCard({ maxTilt = 16 }: { maxTilt?: number }) {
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
      style={{ transform: \`perspective(900px) rotateX(\${tilt.rx}deg) rotateY(\${tilt.ry}deg)\` }}
      className="relative h-44 w-72 rounded-2xl border border-white/15 bg-zinc-950 p-5 transition-transform"
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-60" style={{ background: \`radial-gradient(circle at \${tilt.gx}% \${tilt.gy}%, rgba(168,85,247,0.35), transparent 60%)\` }} />
      <h4 className="mt-20 text-lg font-bold text-white">Design Engineer Pass</h4>
    </div>
  )
}`,
  },
  {
    id: 'comp-fluid-tabs',
    slug: 'fluid-segmented-tabs',
    name: 'Fluid Shared-Layout Tabs',
    category: 'Transitions',
    publishedDate: '11/28/2026',
    description: 'Accessible segmented control with Motion layoutId spring indicator and crossfading panel transitions.',
    author: { name: 'Coss Studio', handle: '@coss_ui', color: '#3b82f6' },
    tags: ['tabs', 'layoutId', 'transitions'],
    dependencies: ['motion'],
    installs: 17650,
    likes: 1340,
    inspiredBy: 'transitions.dev',
    cliCommand: 'npx 21st@latest add fluid-segmented-tabs',
    aiPrompt: 'Implement a fluid segmented tab switcher using Motion layoutId for the active pill indicator and smooth AnimatePresence content transitions.',
    controls: [
      { key: 'pillStyle', label: 'Indicator Style', type: 'select', defaultValue: 'solid', options: ['solid', 'glass', 'underline'] },
    ],
    code: `import { useState } from 'react'
import { motion } from 'motion/react'

const TABS = ['Overview', 'Tokens', 'Motion']

export function FluidTabs() {
  const [active, setActive] = useState('Overview')
  return (
    <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900 p-1">
      {TABS.map((tab) => (
        <button key={tab} onClick={() => setActive(tab)} className="relative px-3.5 py-1.5 text-xs font-medium text-zinc-300">
          {active === tab && (
            <motion.span layoutId="active-pill" transition={{ type: 'spring', stiffness: 420, damping: 32 }} className="absolute inset-0 rounded-lg bg-white/15" />
          )}
          <span className="relative z-10">{tab}</span>
        </button>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'comp-text-scramble',
    slug: 'kinetic-text-scramble',
    name: 'Kinetic Glyph Scramble',
    category: 'Text',
    publishedDate: '11/25/2026',
    description: 'Cyber-editorial text decoder that scrambles characters on hover or trigger and resolves cleanly left-to-right.',
    author: { name: 'Kinetics Co', handle: '@colorion', color: '#06b6d4' },
    tags: ['typography', 'scramble', 'kinetic'],
    dependencies: ['lucide-react'],
    installs: 9820,
    likes: 870,
    inspiredBy: 'kinetics.colorion.co',
    cliCommand: 'npx 21st@latest add kinetic-text-scramble',
    aiPrompt: 'Create a monospace kinetic text scramble hook/component that cycles randomized glyphs before resolving each character sequentially on hover or click.',
    controls: [
      { key: 'text', label: 'Display Text', type: 'text', defaultValue: 'SHIP AT 60FPS' },
      { key: 'speedMs', label: 'Tick Interval (ms)', type: 'range', defaultValue: 32, min: 18, max: 65, step: 4 },
    ],
    code: `import { useState } from 'react'
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*'

export function KineticScramble({ text = 'SHIP AT 60FPS' }: { text?: string }) {
  const [display, setDisplay] = useState(text)
  const trigger = () => {
    let iter = 0
    const id = setInterval(() => {
      setDisplay(text.split('').map((ch, i) => (ch === ' ' ? ' ' : i < iter ? text[i] : CHARS[Math.floor(Math.random() * CHARS.length)])).join(''))
      iter += 0.5
      if (iter >= text.length) clearInterval(id)
    }, 30)
  }
  return <button onMouseEnter={trigger} className="font-mono text-lg font-semibold">{display}</button>
}`,
  },
  {
    id: 'comp-saas-pricing',
    slug: 'saas-pricing-card',
    name: 'SaaS Pricing Toggle & Tier',
    category: 'Pricing',
    publishedDate: '11/22/2026',
    description: 'Conversion-focused SaaS pricing module with animated billing pill, dynamic discount badge, and feature checklist.',
    author: { name: 'SaaS Curated', handle: '@bestsaas', color: '#4f46e5' },
    tags: ['pricing', 'saas', 'toggle'],
    dependencies: ['motion', 'lucide-react'],
    installs: 14120,
    likes: 1180,
    inspiredBy: 'bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add saas-pricing-card',
    aiPrompt: 'Build a SaaS pricing card with an animated Monthly/Annual switch, dynamic savings badge, rolling price transition, and crisp feature bullets.',
    controls: [
      { key: 'discountPct', label: 'Annual Discount %', type: 'range', defaultValue: 20, min: 10, max: 40, step: 5 },
      { key: 'highlightPopular', label: 'Glow Border', type: 'boolean', defaultValue: true },
    ],
    code: `import { useState } from 'react'
import { Check } from 'lucide-react'

export function SaaSPricingCard({ discountPct = 20 }: { discountPct?: number }) {
  const [annual, setAnnual] = useState(true)
  const price = annual ? Math.round(49 * (1 - discountPct / 100)) : 49
  return (
    <div className="w-72 rounded-2xl border border-indigo-500/40 bg-zinc-950 p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-white">Pro Studio</span>
        <button onClick={() => setAnnual(!annual)} className="rounded-full bg-indigo-500/15 px-2.5 py-1 text-[11px] text-indigo-300">
          {annual ? \`Annual (-\${discountPct}%)\` : 'Monthly'}
        </button>
      </div>
      <div className="mt-4 text-3xl font-bold text-white">\${price}<span className="text-xs text-zinc-400">/mo</span></div>
    </div>
  )
}`,
  },
  {
    id: 'comp-toast-deck',
    slug: 'stacked-toast-deck',
    name: 'Expandable Toast Stack',
    category: 'Transitions',
    publishedDate: '11/19/2026',
    description: 'Layered notification stack that stays compact at rest and fans out smoothly on hover or click with spring physics.',
    author: { name: 'Sonner Craft', handle: '@emil_ui', color: '#10b981' },
    tags: ['toast', 'notifications', 'stack'],
    dependencies: ['motion', 'lucide-react'],
    installs: 10420,
    likes: 940,
    inspiredBy: '21st.dev',
    cliCommand: 'npx 21st@latest add stacked-toast-deck',
    aiPrompt: 'Create a stacked toast notification deck that compresses overlapping items with Z-scale depth and expands smoothly on hover.',
    controls: [{ key: 'maxVisible', label: 'Stack Depth', type: 'range', defaultValue: 3, min: 2, max: 4, step: 1 }],
    code: `import { useState } from 'react'
import { motion } from 'motion/react'

export function ToastDeck() {
  const [expanded, setExpanded] = useState(false)
  const items = ['Registry published', 'Tokens synced', 'Build passed']
  return (
    <div onMouseEnter={() => setExpanded(true)} onMouseLeave={() => setExpanded(false)} className="relative h-36 w-64">
      {items.map((msg, i) => (
        <motion.div
          key={msg}
          animate={{ y: expanded ? i * 44 : i * 8, scale: expanded ? 1 : 1 - i * 0.05, zIndex: 10 - i }}
          className="absolute inset-x-0 top-0 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2.5 text-xs text-white shadow-lg"
        >
          {msg}
        </motion.div>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'comp-canvas-mesh',
    slug: 'canvas-particle-mesh',
    name: 'Interactive Canvas Constellation',
    category: 'Shaders',
    publishedDate: '11/15/2026',
    description: 'Real-time HTML5 Canvas particle network that connects nearby nodes and gently repels from pointer motion.',
    author: { name: 'CanvasUI', handle: '@canvasui_dev', color: '#ec4899' },
    tags: ['canvas', 'particles', 'interactive'],
    dependencies: [],
    installs: 8940,
    likes: 990,
    inspiredBy: 'canvasui.dev',
    cliCommand: 'npx 21st@latest add canvas-particle-mesh',
    aiPrompt: 'Build a responsive HTML5 Canvas particle constellation background that draws proximity edges and smoothly reacts to mouse coordinates.',
    controls: [
      { key: 'particleCount', label: 'Node Count', type: 'range', defaultValue: 36, min: 16, max: 64, step: 4 },
      { key: 'lineDistance', label: 'Link Radius', type: 'range', defaultValue: 95, min: 60, max: 140, step: 5 },
    ],
    code: `import { useEffect, useRef } from 'react'

export function CanvasConstellation({ count = 36 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const nodes = Array.from({ length: count }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8 }))
    let raf = 0
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      nodes.forEach((n) => {
        n.x = (n.x + n.vx + canvas.width) % canvas.width
        n.y = (n.y + n.vy + canvas.height) % canvas.height
        ctx.fillStyle = 'rgba(129,140,248,0.85)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2)
        ctx.fill()
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [count])
  return <canvas ref={canvasRef} width={380} height={190} className="rounded-xl bg-zinc-950" />
}`,
  },
  {
    id: 'comp-agentation-pin',
    slug: 'agentation-pin-canvas',
    name: 'Visual UI Annotator (Agentation)',
    category: 'AI chats',
    publishedDate: '11/12/2026',
    description: 'Click anywhere on a live UI surface to drop numbered feedback pins and compile structured instructions for coding agents.',
    author: { name: 'Agentation', handle: '@agentation', color: '#f43f5e' },
    tags: ['annotation', 'agent-brief', 'qa'],
    dependencies: ['lucide-react'],
    installs: 7620,
    likes: 910,
    inspiredBy: 'agentation.com',
    cliCommand: 'npx 21st@latest add agentation-pin-canvas',
    aiPrompt: 'Create an interactive UI annotation overlay where clicking places numbered pins with comment popovers and exports a Markdown agent brief.',
    controls: [],
    code: `import { useState } from 'react'

export function UIAnnotator() {
  const [pins, setPins] = useState([{ x: 28, y: 36, note: 'Tighten headline tracking' }])
  return (
    <div
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPins([...pins, { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, note: 'Refine spacing' }])
      }}
      className="relative h-44 w-full cursor-crosshair rounded-xl border border-white/10 bg-zinc-900 p-4"
    >
      {pins.map((p, idx) => (
        <span key={idx} style={{ left: \`\${p.x}%\`, top: \`\${p.y}%\` }} className="absolute -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white">
          {idx + 1}
        </span>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'comp-command-palette',
    slug: 'mini-command-palette',
    name: 'Keyboard Command Palette',
    category: 'Navigation',
    publishedDate: '11/10/2026',
    description: 'Raycast-grade filterable command menu with live search, arrow-key navigation, and shortcut keycaps.',
    author: { name: 'Eldora UI', handle: '@eldoraui', color: '#a855f7' },
    tags: ['command-k', 'search', 'keyboard'],
    dependencies: ['lucide-react'],
    installs: 16210,
    likes: 1320,
    inspiredBy: 'eldoraui.site',
    cliCommand: 'npx 21st@latest add mini-command-palette',
    aiPrompt: 'Build a keyboard-navigable Command Palette component with fuzzy filtering, grouped actions, and crisp kbd shortcut badges.',
    controls: [],
    code: `import { useState } from 'react'
import { Search } from 'lucide-react'

const COMMANDS = ['Copy TSX Snippet', 'Toggle Theme', 'Export Registry JSON']

export function MiniCommandPalette() {
  const [q, setQ] = useState('')
  const filtered = COMMANDS.filter((c) => c.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="w-72 overflow-hidden rounded-xl border border-white/10 bg-zinc-950 shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <Search className="h-3.5 w-3.5 text-zinc-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command..." className="w-full bg-transparent text-xs text-white focus:outline-none" />
      </div>
      <div className="p-1.5">
        {filtered.map((item) => (
          <button key={item} className="block w-full rounded-lg px-2.5 py-1.5 text-left text-xs text-zinc-300 hover:bg-white/10">{item}</button>
        ))}
      </div>
    </div>
  )
}`,
  },

  // BESTSAASWEBDESIGNS MCP COMPONENTS
  {
    id: 'bswd-vorflux-hero',
    slug: 'vorflux-cloud-hero',
    name: 'Cloud Agent SDLC Hero',
    category: 'Heroes',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Dark minimal developer SaaS hero with interactive SDLC / Tests / Deploy terminal switcher, modeled after Vorflux.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#121213' },
    tags: ['hero', 'terminal', 'agents', 'bestsaas'],
    dependencies: ['lucide-react'],
    installs: 8420,
    likes: 760,
    inspiredBy: 'vorflux.com · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add vorflux-cloud-hero',
    aiPrompt: 'Create a dark minimal SaaS hero card (#121213 surface, #dadbd7 primary ink) with a live SDLC / Tests / Deploy terminal tab switcher.',
    controls: [
      { key: 'stage', label: 'Default Stage', type: 'select', defaultValue: 'SDLC', options: ['SDLC', 'Tests', 'Deploy'] },
    ],
    code: `import { useState } from 'react'

export function VorfluxHero() {
  const [tab, setTab] = useState<'SDLC' | 'Tests' | 'Deploy'>('SDLC')
  return (
    <section className="rounded-2xl border border-white/10 bg-[#121213] p-6 text-[#dadbd7]">
      <span className="rounded-full bg-[#262629] px-3 py-1 text-xs">Vorflux Harness</span>
      <h2 className="mt-4 text-2xl font-bold text-white">Cloud agents that ship production code.</h2>
      <div className="mt-4 flex gap-2">
        {(['SDLC', 'Tests', 'Deploy'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={tab === t ? 'rounded bg-[#dadbd7] px-2.5 py-1 text-xs text-[#121213]' : 'px-2.5 py-1 text-xs text-[#989996]'}>
            {t}
          </button>
        ))}
      </div>
    </section>
  )
}`,
  },
  {
    id: 'bswd-browser-use-bento',
    slug: 'browser-use-feature-bento',
    name: 'Browser Agent Step Bento',
    category: 'Cards',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'High-contrast dark automation feature bento with selectable Navigate / Extract / Verify telemetry tiles.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#fe750e' },
    tags: ['features', 'bento', 'automation', 'bestsaas'],
    dependencies: ['lucide-react'],
    installs: 9150,
    likes: 845,
    inspiredBy: 'browser-use.com · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add browser-use-feature-bento',
    aiPrompt: 'Build a dark #010101 SaaS feature bento grid with #fe750e highlights and interactive Navigate / Extract / Verify step tiles.',
    controls: [
      { key: 'accent', label: 'Highlight Color', type: 'select', defaultValue: '#fe750e', options: ['#fe750e', '#10b981', '#3b82f6'] },
    ],
    code: `import { useState } from 'react'

const STEPS = [
  { label: 'Navigate', metric: '120ms', detail: 'Stealth Chromium spun up' },
  { label: 'Extract', metric: 'JSON', detail: 'DOM parsed to clean schema' },
  { label: 'Verify', metric: '99.4%', detail: 'Self-healing selector match' },
]

export function BrowserUseBento() {
  const [idx, setIdx] = useState(0)
  return (
    <div className="rounded-2xl border border-white/10 bg-[#010101] p-5 text-white">
      <div className="grid grid-cols-3 gap-2">
        {STEPS.map((s, i) => (
          <button key={s.label} onClick={() => setIdx(i)} className="rounded-lg border border-white/10 bg-[#181818] p-3 text-left">
            <div className="text-xs text-zinc-400">{s.label}</div>
            <div className="font-mono text-sm font-bold text-[#fe750e]">{s.metric}</div>
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-zinc-300">{STEPS[idx].detail}</p>
    </div>
  )
}`,
  },
  {
    id: 'bswd-polar-pricing',
    slug: 'polar-usage-pricing',
    name: 'Metered Usage Pricing Slider',
    category: 'Pricing',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Developer-first Merchant of Record pricing card with live metered events slider and Annual/Monthly toggle.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#090909' },
    tags: ['pricing', 'usage-billing', 'slider', 'bestsaas'],
    dependencies: [],
    installs: 11300,
    likes: 1040,
    inspiredBy: 'polar.sh · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add polar-usage-pricing',
    aiPrompt: 'Create a Polar-inspired dark minimal (#090909) usage-based SaaS pricing card with an interactive metered-events range slider and annual toggle.',
    controls: [
      { key: 'events', label: 'Default Events (k)', type: 'range', defaultValue: 100, min: 25, max: 500, step: 25 },
    ],
    code: `import { useState } from 'react'

export function PolarUsagePricing() {
  const [eventsK, setEventsK] = useState(100)
  const [annual, setAnnual] = useState(true)
  const total = (annual ? 39 : 49) + Math.round(eventsK * 0.18)

  return (
    <div className="w-80 rounded-2xl border border-white/15 bg-[#090909] p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold">Merchant of Record</span>
        <button onClick={() => setAnnual(!annual)} className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs">
          {annual ? 'Annual -20%' : 'Monthly'}
        </button>
      </div>
      <div className="mt-4 text-3xl font-bold">\${total}</div>
      <input type="range" min={25} max={500} step={25} value={eventsK} onChange={(e) => setEventsK(Number(e.target.value))} className="mt-3 w-full" />
    </div>
  )
}`,
  },
  {
    id: 'bswd-kernel-why-us',
    slug: 'kernel-why-us-comparison',
    name: 'Editorial Why-Us Benchmark Card',
    category: 'Cards',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Warm stone editorial comparison module switching between modern cloud infra and legacy setups.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#1c1f24' },
    tags: ['why-us', 'comparison', 'editorial', 'bestsaas'],
    dependencies: [],
    installs: 6890,
    likes: 610,
    inspiredBy: 'kernel.sh · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add kernel-why-us-comparison',
    aiPrompt: 'Design a warm stone (#f3f0e7) SaaS why-us comparison card toggling between Kernel Infra and Legacy metrics.',
    controls: [],
    code: `import { useState } from 'react'

export function KernelWhyUs() {
  const [mode, setMode] = useState<'kernel' | 'legacy'>('kernel')
  return (
    <div className="w-80 rounded-2xl border border-[#d6d4cd] bg-[#f3f0e7] p-5 text-[#1c1f24]">
      <div className="flex justify-between">
        <span className="text-xs font-semibold uppercase">Benchmark</span>
        <button onClick={() => setMode(mode === 'kernel' ? 'legacy' : 'kernel')} className="rounded-full bg-[#1c1f24] px-3 py-1 text-xs text-[#f3f0e7]">
          {mode}
        </button>
      </div>
      <div className="mt-3 rounded-lg bg-white/80 p-3 text-xs">
        Cold spin-up: <strong>{mode === 'kernel' ? '140 ms' : '4,800 ms'}</strong>
      </div>
    </div>
  )
}`,
  },
  {
    id: 'bswd-opentag-faq',
    slug: 'opentag-faq-accordion',
    name: 'Spring SaaS FAQ Accordion',
    category: 'Navigation',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Clean SaaS FAQ accordion with smooth height transitions, inspired by OpenTag’s light-editorial palette.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#49144a' },
    tags: ['faq', 'accordion', 'motion', 'bestsaas'],
    dependencies: ['motion', 'lucide-react'],
    installs: 7450,
    likes: 690,
    inspiredBy: 'tryopentag.com · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add opentag-faq-accordion',
    aiPrompt: 'Create a spring-animated SaaS FAQ accordion using AnimatePresence and a clean #fefdfa / #49144a / #3a95fb palette.',
    controls: [],
    code: `import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ITEMS = [
  { q: 'How does workspace indexing work?', a: 'Scoped read-only OAuth tokens keep every channel isolated.' },
  { q: 'Is human approval supported?', a: 'Yes, require confirmation before any write action executes.' },
]

export function SaaSFaqAccordion() {
  const [open, setOpen] = useState(0)
  return (
    <div className="w-80 space-y-2 rounded-2xl bg-[#fefdfa] p-4">
      {ITEMS.map((item, i) => (
        <div key={item.q} className="rounded-lg border border-zinc-200 bg-white p-3">
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between text-xs font-semibold">
            {item.q} <ChevronDown className="h-3.5 w-3.5" />
          </button>
          {open === i && <p className="mt-2 text-xs text-zinc-600">{item.a}</p>}
        </div>
      ))}
    </div>
  )
}`,
  },
  {
    id: 'bswd-clarify-logos',
    slug: 'clarify-logo-cloud',
    name: 'Interactive Customer Logo Cloud',
    category: 'Testimonials',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'SaaS social proof logo cloud where selecting any customer badge surfaces its verified outcome metric.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#121f31' },
    tags: ['logos', 'social-proof', 'testimonials', 'bestsaas'],
    dependencies: [],
    installs: 8940,
    likes: 815,
    inspiredBy: 'clarify.ai · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add clarify-logo-cloud',
    aiPrompt: 'Build an interactive SaaS customer logo cloud (#121f31 navy with #f9e7cb warm cream active pill) revealing customer metrics on click.',
    controls: [],
    code: `import { useState } from 'react'

const LOGOS = [
  { name: 'Linear', metric: '3.4x faster deal handoff' },
  { name: 'Retool', metric: '42% fewer CRM updates' },
  { name: 'Stytch', metric: '11 hrs saved weekly' },
  { name: 'Vercel', metric: '98% call context capture' },
]

export function ClarifyLogoCloud() {
  const [idx, setIdx] = useState(0)
  return (
    <div className="w-80 rounded-2xl bg-[#121f31] p-4 text-white">
      <div className="grid grid-cols-2 gap-2">
        {LOGOS.map((l, i) => (
          <button key={l.name} onClick={() => setIdx(i)} className={idx === i ? 'rounded-lg bg-[#f9e7cb] py-2 text-xs font-bold text-[#121f31]' : 'rounded-lg bg-white/5 py-2 text-xs'}>
            {l.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-[#f9e7cb]">{LOGOS[idx].metric}</p>
    </div>
  )
}`,
  },
  {
    id: 'bswd-asymptote-cta',
    slug: 'asymptote-cta-vault',
    name: 'Environment & API Key CTA Banner',
    category: 'CTAs',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Conversion-ready developer SaaS CTA banner with Prod/Staging switcher and one-click token copy.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#006cff' },
    tags: ['cta', 'api-key', 'developer', 'bestsaas'],
    dependencies: ['lucide-react'],
    installs: 7810,
    likes: 720,
    inspiredBy: 'asymptotelabs.ai · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add asymptote-cta-vault',
    aiPrompt: 'Create an Asymptote-inspired SaaS CTA card (#0d1d33 to #081221 with #006cff accent) featuring a Prod/Staging toggle and copyable SDK key.',
    controls: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'Govern every AI agent in production' },
    ],
    code: `import { useState } from 'react'

export function AsymptoteCTA() {
  const [env, setEnv] = useState<'Prod' | 'Staging'>('Prod')
  const key = env === 'Prod' ? 'asym_live_98f2a4c1' : 'asym_test_31b7d0e9'
  return (
    <div className="rounded-2xl bg-[#0d1d33] p-5 text-white">
      <div className="flex justify-between">
        <span className="text-xs font-semibold text-[#98c4fa]">Agent Guardrails</span>
        <button onClick={() => setEnv(env === 'Prod' ? 'Staging' : 'Prod')} className="rounded-full bg-[#006cff] px-2.5 py-0.5 text-xs">{env}</button>
      </div>
      <code className="mt-3 block rounded bg-black/40 p-2 text-xs text-[#cce2ff]">{key}</code>
    </div>
  )
}`,
  },
  {
    id: 'bswd-slash-footer',
    slug: 'slash-fintech-footer',
    name: 'Fintech Multi-Column Footer',
    category: 'Footers',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Obsidian dark fintech footer featuring currency rail selector and changelog opt-in toggle.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#030304' },
    tags: ['footer', 'fintech', 'sitemap', 'bestsaas'],
    dependencies: ['lucide-react'],
    installs: 6940,
    likes: 645,
    inspiredBy: 'slash.com · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add slash-fintech-footer',
    aiPrompt: 'Design a dark #030304 fintech SaaS footer with #35363a hairline borders, currency rail switcher (USD/EUR/GBP), and changelog button.',
    controls: [],
    code: `import { useState } from 'react'

export function SlashFooter() {
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD')
  return (
    <footer className="rounded-2xl border border-[#35363a] bg-[#030304] p-6 text-[#a7a7a8]">
      <div className="flex items-center justify-between">
        <span className="font-bold text-white">Slash</span>
        <div className="flex gap-1">
          {(['USD', 'EUR', 'GBP'] as const).map((c) => (
            <button key={c} onClick={() => setCurrency(c)} className={currency === c ? 'rounded bg-white px-2 py-0.5 text-xs text-black' : 'px-2 py-0.5 text-xs'}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}`,
  },
  {
    id: 'bswd-auth0-signin',
    slug: 'auth0-passkey-signin',
    name: 'Passkey & Enterprise SSO Card',
    category: 'Sign-in',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Deep plum enterprise authentication card switching cleanly between WebAuthn Passkey and SAML SSO.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#280148' },
    tags: ['auth', 'passkey', 'sso', 'signin', 'bestsaas'],
    dependencies: ['lucide-react'],
    installs: 9320,
    likes: 880,
    inspiredBy: 'auth0.com · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add auth0-passkey-signin',
    aiPrompt: 'Create an Auth0-inspired #280148 / #d74b68 SaaS sign-in card supporting Passkey biometric and SAML SSO mode switching.',
    controls: [],
    code: `import { useState } from 'react'

export function Auth0PasskeySignIn() {
  const [method, setMethod] = useState<'Passkey' | 'SSO'>('Passkey')
  return (
    <div className="w-72 rounded-2xl bg-[#280148] p-5 text-white">
      <div className="flex gap-2">
        {(['Passkey', 'SSO'] as const).map((m) => (
          <button key={m} onClick={() => setMethod(m)} className={method === m ? 'rounded-full bg-[#d74b68] px-3 py-1 text-xs' : 'px-3 py-1 text-xs text-zinc-300'}>
            {m}
          </button>
        ))}
      </div>
      <button className="mt-4 w-full rounded-lg bg-[#d74b68] py-2 text-xs font-semibold">Continue with {method}</button>
    </div>
  )
}`,
  },
  {
    id: 'bswd-entelligence-dash',
    slug: 'entelligence-pr-telemetry',
    name: 'PR Risk & Model Router Panel',
    category: 'Dashboards',
    isNew: true,
    publishedDate: '12/10/2026',
    description: 'Light-first engineering intelligence widget showing PR incident checks, model cost routing, and flagged filters.',
    author: { name: 'BestSaaS Catalog', handle: '@bestsaas', badge: 'MCP', color: '#7cd701' },
    tags: ['dashboard', 'pr-review', 'routing', 'bestsaas'],
    dependencies: ['lucide-react'],
    installs: 8140,
    likes: 750,
    inspiredBy: 'entelligence.ai · bestsaaswebdesigns.com',
    cliCommand: 'npx 21st@latest add entelligence-pr-telemetry',
    aiPrompt: 'Build a light-mode SaaS PR telemetry widget (#fefefe surface, #7cd701 lime status pills) with All vs Flagged PR filtering.',
    controls: [],
    code: `import { useState } from 'react'

const PRS = [
  { id: '#412', title: 'Migrate webhook signer', flagged: false },
  { id: '#415', title: 'Update RLS policy check', flagged: true },
]

export function EntelligenceRouter() {
  const [onlyFlagged, setOnlyFlagged] = useState(false)
  const list = onlyFlagged ? PRS.filter((p) => p.flagged) : PRS
  return (
    <div className="w-80 rounded-2xl border border-zinc-200 bg-[#fefefe] p-4 text-zinc-900">
      <button onClick={() => setOnlyFlagged(!onlyFlagged)} className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-white">
        {onlyFlagged ? 'Showing Flagged' : 'All PRs'}
      </button>
      <div className="mt-3 space-y-1.5">
        {list.map((p) => <div key={p.id} className="rounded border p-2 text-xs">{p.id} {p.title}</div>)}
      </div>
    </div>
  )
}`,
  },
]
