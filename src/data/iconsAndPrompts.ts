import { IconAsset, PromptTemplate } from '../types/registry'

export const ICON_ASSETS: IconAsset[] = [
  {
    id: 'icon-kinetix',
    name: 'Kinetix Prism',
    category: 'Brand',
    tags: ['logo', 'prism', '3d', 'ui'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/><path d="M12 22V12"/><path d="M21 7l-9 5-9-5"/></svg>`,
  },
  {
    id: 'icon-orbit-ai',
    name: 'Agent Orbit',
    category: 'AI',
    tags: ['ai', 'agent', 'orb', 'neural'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/></svg>`,
  },
  {
    id: 'icon-spark-core',
    name: 'Neural Spark',
    category: 'AI',
    tags: ['sparkle', 'ai', 'prompt', 'magic'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/></svg>`,
  },
  {
    id: 'icon-beam-frame',
    name: 'Border Beam',
    category: 'Motion',
    tags: ['beam', 'border', 'glow', 'card'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 3h6" stroke-width="2.5"/><path d="M21 11v6" stroke-width="2.5"/></svg>`,
  },
  {
    id: 'icon-bento-grid',
    name: 'Bento Layout',
    category: 'UI',
    tags: ['bento', 'grid', 'dashboard', 'layout'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></svg>`,
  },
  {
    id: 'icon-spring-wave',
    name: 'Spring Curve',
    category: 'Motion',
    tags: ['curve', 'easing', 'motion', '60fps'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19C7 19 8 5 12 5s4 14 9 14"/><circle cx="12" cy="5" r="1.5" fill="currentColor"/></svg>`,
  },
  {
    id: 'icon-command-k',
    name: 'Command Node',
    category: 'UI',
    tags: ['command', 'shortcut', 'palette', 'keyboard'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>`,
  },
  {
    id: 'icon-layers-stack',
    name: 'Token Stack',
    category: 'UI',
    tags: ['layers', 'tokens', 'stack', 'design'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/></svg>`,
  },
  {
    id: 'icon-vercel-mark',
    name: 'Delta Triangle',
    category: 'Brand',
    tags: ['triangle', 'deploy', 'brand', 'minimal'],
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L22 20H2L12 3z"/></svg>`,
  },
  {
    id: 'icon-raycast-ring',
    name: 'Aperture Hex',
    category: 'Brand',
    tags: ['hex', 'aperture', 'brand', 'studio'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 20.66 7 20.66 17 12 22 3.34 17 3.34 7 12 2"/><circle cx="12" cy="12" r="3.5"/></svg>`,
  },
  {
    id: 'icon-voice-pulse',
    name: 'Voice Waveform',
    category: 'AI',
    tags: ['voice', 'audio', 'orb', 'stream'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4"/><path d="M8 7v10"/><path d="M12 4v16"/><path d="M16 7v10"/><path d="M20 10v4"/></svg>`,
  },
  {
    id: 'icon-liquid-drop',
    name: 'Liquid Mesh',
    category: 'Motion',
    tags: ['liquid', 'metal', 'shader', 'blur'],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5C12 2.5 5 10.2 5 15a7 7 0 0 0 14 0c0-4.8-7-12.5-7-12.5z"/><path d="M9.5 15.5a2.5 2.5 0 0 0 2.5 2.5"/></svg>`,
  },
]

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'prompt-21st-hero',
    title: 'Precision Developer Hero + Interactive Terminal',
    category: 'Landing Page',
    model: 'Gemini / Claude / Cursor',
    description: '21st.dev & Linear-inspired SaaS hero with hairline grid, radial spotlight, animated pill badge, and live code-copy block.',
    tags: ['Hero', 'Linear Style', 'Tailwind v4', 'Motion'],
    likes: 842,
    prompt: `Build a dark-mode developer tool hero section in React + Tailwind CSS + Motion:
- Canvas: #070709 with a subtle 20px dot-matrix background and soft top radial indigo glow.
- Top pill badge: 1px hairline border, animated shimmer sweep, status dot, and "v2.4 Registry Live ->" link.
- Display headline: Plus Jakarta Sans 700, tight tracking (-0.03em), subtle vertical white-to-zinc gradient.
- Dual CTAs: Primary liquid-sheen button ("Browse Components") + secondary ghost button with Cmd+K hint.
- Below fold: Interactive tabbed preview card with 1px border-white/10, window chrome dots, live component demo on the left and syntax-highlighted TSX snippet on the right with one-click copy feedback.`,
  },
  {
    id: 'prompt-ai-chat',
    title: 'AI Agent Chat Composer with Thinking Orb & Tool Trace',
    category: 'AI Chat UI',
    model: 'Gemini / v0 / Antigravity',
    description: 'aicss.dev & Beautiful UI inspired conversational workspace with organic thinking orb, collapsible reasoning steps, and slash commands.',
    tags: ['AI Chat', 'Thinking Orb', 'Slash Menu', 'Streaming'],
    likes: 731,
    prompt: `Create an AI-native chat composer and response trace component in React + TypeScript:
- Header bar showing an animated multi-layer Thinking Orb (Idle / Listening / Thinking / Responding states).
- Collapsible "Thought & Tool Trace" accordion above assistant messages showing tool calls, latency ms, and status badges.
- Floating prompt composer with auto-growing textarea, "/" slash-command popover for templates, model selector pill, attachment chips, and tactile send button with spring scale on press.
- Enforce crisp 1px hairline borders, accessible contrast (>= 4.5:1), and reduced-motion fallbacks.`,
  },
  {
    id: 'prompt-bento-motion',
    title: '60fps Spotlight Bento Grid with Cursor Tracking',
    category: 'Motion System',
    model: 'Cursor / Claude / Gemini',
    description: 'Aceternity & 60fps.design style asymmetric bento grid where each card tracks pointer coordinates for a subtle radial border glow.',
    tags: ['Bento', 'Spotlight', '60fps', 'GPU Composited'],
    likes: 689,
    prompt: `Implement a responsive 6-column Bento Grid with pointer-tracking radial spotlight cards:
- Track mousemove relative to each card via CSS custom properties (--mouse-x, --mouse-y) to avoid React re-renders at 60fps.
- Render a subtle radial-gradient spotlight mask on hover revealing a 1px luminous border and soft interior wash.
- Include 4 distinct interactive cells: live sparkline metric, interactive toggle matrix, animated border-beam highlight card, and real-time activity feed.
- Animate only transform and opacity for all transitions; use cubic-bezier(0.22, 1, 0.36, 1).`,
  },
  {
    id: 'prompt-saas-pricing',
    title: 'High-Converting SaaS Pricing Matrix (BestSaaS Pattern)',
    category: 'SaaS Dashboard',
    model: 'Any LLM',
    description: 'BestSaaSWebDesigns-inspired 3-tier pricing grid with spring-animated Monthly/Annual pill, rolling digit transitions, and featured border beam.',
    tags: ['Pricing', 'SaaS', 'Spring Toggle', 'Conversion'],
    likes: 615,
    prompt: `Build a 3-tier SaaS pricing section (Starter, Pro Studio, Enterprise):
- Centered Monthly / Annual segmented toggle with Motion layoutId spring pill and "-20% Save" green badge.
- Animate price numbers cleanly when switching billing intervals.
- Highlight the middle "Pro Studio" card with an animated conic border beam, subtle top gradient wash, and elevated contrast CTA.
- Include a clean feature comparison checklist with crisp checkmarks and keyboard-accessible focus states.`,
  },
  {
    id: 'prompt-agentation-qa',
    title: 'Visual UI Critique & Agent Brief Checklist',
    category: 'Design Critique',
    model: 'Gemini / Antigravity',
    description: 'Agentation-inspired structured UI audit prompt to turn any rough mockup into a production-grade design system.',
    tags: ['Design Audit', 'A11y', 'Polish', 'Contrast'],
    likes: 540,
    prompt: `Audit the current React component UI against senior design-engineer standards:
1. Visual hierarchy: tighten heading tracking (-0.025em), ensure clear contrast between primary text, secondary metadata, and 1px hairline borders.
2. Tactile feedback: add 120ms active scale(0.97) press states, focus-visible rings, and loading/copied confirmation states.
3. Spatial rhythm: standardize padding scale (4/8/12/16/24/32px) and align icon sizes to 16px inside buttons and 20px in cards.
4. Motion: replace generic ease with cubic-bezier(0.22, 1, 0.36, 1) and respect prefers-reduced-motion.
Output exact Tailwind class diffs and refactored JSX.`,
  },
]
