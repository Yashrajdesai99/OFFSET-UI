# SOURCE_INVENTORY.md — Universal UI Resource & Component Library (Phase 1)

**Audit Date:** 2026-12-10  
**Scope:** All 9 flagship platforms named in the project brief (`21st.dev`, `Breeze UI`, `Aceternity UI`, `Mobbin`, `Animate UI`, `Hover.dev`, `Kokonut UI`, `SmoothUI`, `Skiper UI`) plus all 64 additional reference websites currently indexed in `src/data/directoryData.ts` (73 sources total).  
**Policy:** No MCP tools were used. No source code was scraped behind paywalls or reconstructed from screenshots. Unconfirmed details are marked explicitly rather than assumed.

---

## Import Feasibility Legend

| Tier | Meaning | Ingestion Policy |
| :--- | :--- | :--- |
| **Tier A — Direct Open-Source / Registry Import** | Permissive open-source license (e.g., MIT) with public GitHub repo and/or open `shadcn`-compatible registry JSON. | Ingest exact verbatim `.tsx`/`.css` source code + preserve license & author attribution. |
| **Tier B — Source-Available / Hybrid / Free-Tier Import** | Free tier or MIT+Commons-Clause / custom source-available license, or free public registry with paid Pro tier. | May ingest **only** free/MIT-permitted items with attribution & license compliance; **never** bypass Pro tokens/paywalls; **never** redistribute restricted kits as competing component bundles without explicit permission. |
| **Tier C — Commercial / Paywalled** | Paid-only registry or gated Pro library (e.g., Breeze UI, paid Pro blocks). | **Reference Only** unless user provides authorized credentials/license; no automated scraping or paywall bypass. |
| **Tier D — Design Reference / Inspiration / Utility** | Screenshot gallery, SaaS showcase, or prompt/utility site without redistributable component source code (e.g., Mobbin, Godly, BestSaaSWebDesigns). | **Reference Only**: store metadata, palette/typography notes, preview card, and canonical original source link. |

---

## 1. Flagship Platforms Named in Brief (9 Sources)

| # | Website & URL | Resource Categories | Public Source Code | Official GitHub Repo | npm / CLI Packages | Component Registry | Installation Method | Framework Support | Animation Tech | License & Attribution | Import Feasibility |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **21st.dev** (`https://21st.dev`) | UI Components, Buttons, Cards, Heroes, Website Sections, Complete Templates | Yes (community registry items; per-component license varies by author) | `21st-dev/registry` (and `21st-dev/*` org repos) | `@21st-dev/cli` | Yes (`shadcn`-compatible `registry.json` ecosystem) | `npx 21st ...` / `@21st-dev/cli` / `npx shadcn@latest add` / copy-paste | React, Next.js, Vite, Tailwind CSS | Motion (`motion/react`), CSS, Tailwind | MIT for registry tooling; per-component author attribution & license required | **Tier A / B** (Check per-component license before verbatim ingestion) |
| 2 | **Breeze UI** (`https://www.breezeui.com`) | UI Components, Background Effects (WebGL shaders), Website Sections, Complete Templates | No (commercial gated registry) | None public | None public | Private / authenticated `shadcn`-format registry | Authenticated `shadcn` CLI with paid license key | React, Next.js, Tailwind CSS | Motion, WebGL shaders | Proprietary commercial per-seat license; redistribution prohibited | **Tier C — Reference Only** (Requires paid license; no redistribution) |
| 3 | **Aceternity UI** (`https://ui.aceternity.com`) | UI Components, Cards, Hero Sections, Background Effects, Text Animations, 3D Components | Partial (100+ Free snippets on site/registry; Pro blocks gated) | None official for core library | None | Yes (`https://ui.aceternity.com/registry/{name}.json`; Pro via `@aceternity` + `ACETERNITY_PRO_TOKEN`) | `npx shadcn@latest add` (free registry) or copy-paste; Pro requires token | React, Next.js, Tailwind CSS | Motion (`motion/react`), Three.js / CSS 3D | Custom proprietary license; free items usable in end projects, redistribution as UI kit restricted | **Tier B** (Free tier reference / personal import; verify redistribution terms before bundling in public library) |
| 4 | **Mobbin** (`https://mobbin.com`) | Mobile App Designs, Dashboard Designs, Landing Pages, Design Inspiration | No (screenshot & flow archive) | `mobbin/*` (small MIT helper utilities/skills only, not screen library) | None for UI components | No component registry (Enterprise/Team REST API at `api.mobbin.com` for metadata/images) | N/A (Reference gallery) | Framework-agnostic (design reference) | Recorded flows / static screens | Proprietary platform ToS; underlying app UIs belong to respective owners; no verbatim cloning | **Tier D — Reference Only** (Metadata + canonical Mobbin link only) |
| 5 | **Animate UI** (`https://animate-ui.com`) | UI Components, Buttons, Motion & Transitions, Text Animations | Yes (source-available) | `imskyleen/animate-ui` | `@animate-ui/cli` | Yes (`shadcn`-compatible registry) | `@animate-ui/cli` or `shadcn` CLI | React, Radix UI, Base UI, React Aria, Tailwind CSS | Motion (`motion/react`) | **MIT + Commons Clause** (Free for apps/products; prohibits reselling/redistributing as competing kit/bundle) | **Tier B** (Verify Commons Clause compatibility before hosting raw source mirror) |
| 6 | **Hover.dev** (`https://hover.dev`) | UI Components, Buttons, Cards, Navigation, Hero Sections, Pricing, Website Sections | Partial (Free subset copy-paste; Pro gated) | None public for core library | None | No public `shadcn` JSON registry verified | Manual copy-paste from docs (Free / Pro account) | React, Tailwind CSS, TypeScript | Framer Motion / Motion | Commercial product; Pro source proprietary; public kit redistribution restricted | **Tier B / C — Reference Only** for Pro; verify Free snippet terms before mirroring |
| 7 | **Kokonut UI** (`https://kokonutui.com`) | UI Components, Buttons, Cards, AI UI & Agents, Navigation, Pricing | Yes (open-source) | `kokonut-labs/kokonutui` | None required (CLI-copied) | Yes (`@kokonutui` -> `https://kokonutui.com/r/{name}.json`) | `npx shadcn@latest add @kokonutui/<name>` | React, Next.js, Tailwind CSS, shadcn/ui | Motion (`motion/react`) | **MIT License** (Preserve copyright & MIT notice) | **Tier A — Direct Import** |
| 8 | **SmoothUI** (`https://smoothui.dev`) | UI Components, Cards, Motion & Transitions, Website Sections | Yes (open-source) | `educlopez/smoothui` | `smoothui-cli` | Yes (`@smoothui` `shadcn`-compatible registry) | `npx shadcn@latest add @smoothui/<name>` or `smoothui-cli` | React, Next.js, Tailwind CSS | Motion (`motion/react`) | **MIT License** (Eduardo Calvo; preserve MIT notice) | **Tier A — Direct Import** |
| 9 | **Skiper UI** (`https://skiper-ui.com`) | UI Components, Cards, Motion & Transitions, Navigation | Partial (Free registry items + paid Pro items) | None monolithic public repo (`gxuri` commercial site) | None | Yes (`https://skiper-ui.com/r/{name}.json`; Pro requires `SKIPER_LICENSE_KEY`) | `npx shadcn add @skiper-ui/<name>` | React, Next.js, Tailwind CSS | Framer Motion / Motion | Tiered Free + Pro commercial license (Polar); Pro requires key | **Tier B / C** (Free items only if license permits; never bypass `SKIPER_LICENSE_KEY`) |

---

## 2. Open-Source & Registry UI Libraries (From Current Directory)

| # | Website & URL | Resource Categories | Public Source Code | Official GitHub Repo | npm / CLI Packages | Component Registry | Installation Method | Framework Support | Animation Tech | License & Attribution | Import Feasibility |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 10 | **OriginKit** (`https://originkit.dev`) | UI Components, Background Effects (WebGL), Text Animations, Cards, Buttons | Partial (Free/API-accessible registry; CDN backed) | Community / registry client tooling | CLI / remote registry | Yes (OriginKit remote registry; 7 components already in `src/components/originkit/`) | CLI / authorized registry fetch | React, Next.js, Vite, Tailwind CSS | WebGL, HTML5 Canvas, Motion | Custom terms (commercial app use allowed; rebundling as paid kits/templates restricted) | **Tier B** (7 verified components already present locally) |
| 11 | **Cult UI** (`https://cult-ui.com`) | UI Components, Cards, Buttons, Motion & Transitions, Complete Templates | Yes | `nolly-studio/cult-ui` | None | Yes (`@cult-ui` `shadcn` registry) | `npx shadcn@latest add @cult-ui/<name>` | React, Next.js, Tailwind CSS | Motion (`motion/react`) | **MIT License** (Free core components; Pro templates separate) | **Tier A — Direct Import** (Free core) |
| 12 | **Animata** (`https://animata.design`) | UI Components, Text Animations, Cards, Buttons, Motion & Transitions | Yes | `codse/animata` | None | Yes (`https://animata.design/r/{cat}/{name}.json`) | `npx shadcn@latest add <url>` or copy-paste | React, Tailwind CSS | Motion, CSS | **MIT License** | **Tier A — Direct Import** |
| 13 | **Eldora UI** (`https://eldoraui.site`) | UI Components, Website Sections, Text Animations, Testimonials | Yes | `karthikmudunuri/eldoraui` | None | Yes (`@eldoraui` `shadcn` community registry) | `npx shadcn@latest add` / copy-paste | React, Next.js, TypeScript, Tailwind CSS | Motion | Open-source (verify root `LICENSE` file in `karthikmudunuri/eldoraui` before bulk import) | **Tier A / B** |
| 14 | **coss.com/ui** (`https://coss.com/ui`) | UI Components, Navigation, Sign-in, Forms | Yes | `cosscom/coss` (`apps/ui/`) | Base UI primitives | Yes (`shadcn`-style copy/registry) | Copy-paste / registry | React, Base UI, Tailwind CSS | CSS / Base UI transitions | **MIT License** on `apps/ui/` (parent monorepo is AGPLv3 — import strictly from `apps/ui/`) | **Tier A — Direct Import** (`apps/ui/` only) |
| 15 | **BundUI** (`https://bundui.io`) | Dashboard Designs, UI Components, Landing Pages | Yes (public components repo) | `bundui/components` | None | Yes (`shadcn`-compatible) | `shadcn` CLI / copy-paste | React, Next.js, Tailwind CSS | Motion | **MIT License** (`bundui/components`; Pro templates separate) | **Tier A — Direct Import** (MIT repo) |
| 16 | **BeUI** (`https://beui.dev`) | UI Components, Website Sections | Partial (Free repo + BeUI Pro) | `starc007/ui-components` | None | Yes (`shadcn`-style) | Copy-paste / CLI | React, Tailwind v4 | CSS / Motion | **MIT License** (free library); BeUI Pro commercial/restricted | **Tier A** (Free MIT) / **Tier C** (Pro) |
| 17 | **23rd.dev** (`https://23rd.dev`) | UI Components, Website Sections | Yes | `radiumcoders/23rd.dev` | None | Community registry / 21st.dev | CLI / copy-paste | React, Tailwind CSS | CSS / Motion | Open-source (root license file unverified — check before mirroring) | **Tier B** (Verify repo `LICENSE` first) |
| 18 | **UseLayouts** (`https://uselayouts.com`) | Website Sections, Cards, Motion & Transitions | Yes | `iurvish/uselayouts` | None | Copy-paste / registry | Copy-paste | React, Tailwind CSS | Framer Motion | **MIT License** | **Tier A — Direct Import** |
| 19 | **EasyUI** (`https://easyui.site`) | Landing Pages, Complete Templates, UI Components | Yes | `Surajmaurya1/easyui` / `DarkInventor/easy-ui` | None | Copy-paste / registry | Copy-paste / GitHub clone | React, Next.js, Tailwind CSS | Motion | **MIT License** | **Tier A — Direct Import** |
| 20 | **ReactDrops** (`https://reactdrops.dev`) | UI Components, Motion & Transitions | Yes (source-available) | `crisjavr/reactdrops` | None | Copy-paste / CLI | Copy-paste | React, Tailwind CSS | Motion | **ReactDrops Component License 1.0** (Permits end apps; **prohibits** redistribution as standalone UI kit/code registry) | **Tier D / Restricted** (Link only; do NOT mirror code in public registry) |
| 21 | **Systaliko UI** (`https://systaliko-ui.vercel.app`) | UI Components, Motion & Transitions, Website Sections | Yes | `YoucefBnm/Systaliko-UI` | None | Yes (`shadcn` registry) | `shadcn` CLI / copy-paste | React, Tailwind CSS | Motion / GSAP / CSS | **MIT License** | **Tier A — Direct Import** |
| 22 | **Ovio UI** (`https://ovioui.vercel.app`) | UI Components, Cards, Dashboard Widgets | Yes | `JanaSundar/ovio` | Ovio CLI | Yes (`shadcn` registry) | CLI / copy-paste | React, Tailwind CSS | CSS / Motion | **MIT License** | **Tier A — Direct Import** |
| 23 | **Lightswind** (`https://lightswind.com`) | UI Components, Cards, Website Sections | Partial (Free MIT + Pro commercial) | `codingstella/Lightswind-UI-Library` | None | Copy-paste / registry | Copy-paste | React, Tailwind CSS | CSS / Motion | Dual: **MIT** (free components) / Commercial (Pro) | **Tier A** (Free MIT) / **Tier C** (Pro) |
| 24 | **Lunar UI** (`https://lunarui.dev`) | UI Components, Cards | Unverified | Unverified (multiple unrelated repos share name) | Unverified | Unverified | Copy-paste | React, Tailwind CSS | CSS / Motion | Unverified — inspect site terms & license before import | **Tier D — Reference Only** (Until verified) |
| 25 | **iTom UI** (`https://itom-ui-components.vercel.app`) | UI Components, Buttons, Cards | Yes | `ITomPoland/ui-components` | None | None | Copy-paste | Vanilla JS / HTML / CSS (and React demos) | CSS / JS | Open-source learning sketchbook (verify explicit `LICENSE` in repo) | **Tier B** |
| 26 | **Component Gallery** (`https://component.gallery`) | Design Inspiration, UI Taxonomy | Yes (site source) | `inbn/component-gallery` (Astro) | None | No | N/A (Reference index of 95+ design systems) | Framework-agnostic | N/A | No open-source `LICENSE` file in repo; reference index only | **Tier D — Reference Only** |

---

## 3. Motion, WebGL & AI-Native Component Libraries (From Current Directory)

| # | Website & URL | Resource Categories | Public Source Code | Official GitHub Repo | npm / CLI Packages | Component Registry | Installation Method | Framework Support | Animation Tech | License & Attribution | Import Feasibility |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 27 | **Kinetics by Colorion** (`https://kinetics.colorion.co`) | Motion & Transitions, Text Animations | Yes (source-available) | `ckissi/kinetics` | None | No | Copy-paste | React / CSS / JS | CSS / Motion | **MIT + Commons Clause** (no redistribution as competing bundle) | **Tier B** (Link or verify Commons Clause scope) |
| 28 | **Animated Buttons** (`https://animatedbuttons.colorion.co`) | Buttons, Motion & Transitions | Yes | `ckissi/css-animated-buttons` | None | No | Copy-paste CSS/HTML | Framework-agnostic (CSS/HTML) | Pure CSS transitions/keyframes | **MIT License** | **Tier A — Direct Import** |
| 29 | **CanvasUI** (`https://canvasui.dev`) | Background Effects, 3D Components, Shaders | Yes (source-available) | `DavidHDev/canvas-ui` | None | No | Copy-paste | React / WebGL | WebGL / Shaders | **MIT + Commons Clause v1.0** (prohibits redistributing components alone/in bundles) | **Tier D / Restricted** (Link only; do not redistribute source) |
| 30 | **Border Beam** (`https://beam.jakubantalik.com`) | Cards, Motion & Transitions | Yes | `Jakubantalik/Libraries.dev` | None | Yes / Copy-paste | Copy-paste / GitHub | React, Tailwind CSS | CSS conic/keyframe + Motion | **MIT License** | **Tier A — Direct Import** |
| 31 | **Liquid Metal** (`https://metal.jakubantalik.com`) | Buttons, Background Effects, Motion & Transitions | Yes | `Jakubantalik/metal-fx` | None | Copy-paste / GitHub | Copy-paste / GitHub | React, Tailwind CSS | CSS / Shaders | **MIT License** | **Tier A — Direct Import** |
| 32 | **Transitions.dev** (`https://transitions.dev`) | Motion & Transitions | Yes (source-available) | `Jakubantalik/transitions.dev` | CLI/Refine tooling (MIT) | Custom CLI | CLI / Copy-paste | React, Tailwind CSS | Motion | **Custom Transitions.dev License** (CLI MIT; component code prohibits redistribution as competing library) | **Tier D / Restricted** (Reference link; do not mirror code) |
| 33 | **Thinking Orbs** (`https://orbs.jakubantalik.com`) | AI UI, Background Effects, Motion & Transitions | Yes | `Jakubantalik/Libraries.dev` | None | Copy-paste / GitHub | Copy-paste / GitHub | React, Tailwind CSS | Canvas / WebGL / Motion | **MIT License** | **Tier A — Direct Import** |
| 34 | **aicss.dev** (`https://aicss.dev`) | UI Components, AI UI & Chat | Partial (Free MIT + Pro paid) | `kvnkld/aicss` | CLI in repo | Yes (`shadcn`-compatible) | CLI / Copy-paste | React, Tailwind CSS | CSS / Motion | **MIT License** (public free packages); Pro components proprietary | **Tier A** (Free MIT) / **Tier C** (Pro) |
| 35 | **Beautiful UI** (`https://beautiful-ui-five.vercel.app`) | UI Components, AI UI | Yes | `slev12397/beautiful-ui` | None (`@central-icons-react` optional commercial peer) | Copy-paste | Copy-paste / GitHub | React, Tailwind CSS | Motion | **MIT License** (core primitives; omit/replace commercial icon dependency if present) | **Tier A — Direct Import** |
| 36 | **Agentation** (`https://agentation.com`) | UI Components, AI Agent QA Tooling | Yes (source-available) | `benjitaylor/agentation` | `agentation` (npm) | No | `npm install` / GitHub | React | CSS / Motion | **PolyForm Shield 1.0.0** (free internal use; prohibits competing product/service) | **Tier D / Restricted** (Reference + npm pointer only) |
| 37 | **60fps.design** (`https://60fps.design`) | Motion & Transitions, Design Inspiration | No | None | No | No | N/A | N/A (Video/motion gallery) | Showcase clips | Proprietary gallery copyright | **Tier D — Reference Only** |
| 38 | **Movin.design** (`https://movin.design`) | Motion & Transitions, Design Inspiration | No | None | No | No | N/A | N/A | Showcase gallery | Proprietary gallery copyright | **Tier D — Reference Only** |
| 39 | **ShotReel** (`https://shotreel.app`) | Motion & Transitions, Design Inspiration | No | None | No | No | N/A | N/A | Product demo video reels | Proprietary platform copyright | **Tier D — Reference Only** |
| 40 | **UX Pilot Labs** (`https://uxpilot.ai/labs`) | AI UI, Design Inspiration | Partial (platform snippets) | None verified | No | No | Platform export | HTML / Tailwind / Figma | CSS | Proprietary platform terms | **Tier D — Reference Only** |

---

## 4. Icons, SVG Assets, Prompts & Utilities (From Current Directory)

| # | Website & URL | Resource Categories | Public Source Code | Official GitHub Repo | npm / CLI Packages | Component Registry | Installation Method | Framework Support | Animation Tech | License & Attribution | Import Feasibility |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 41 | **SVGL** (`https://svgl.app`) | Icons & Logos | Yes | `pheralb/svgl` | None required | Yes (`@svgl` `shadcn` registry) | `npx shadcn@latest add @svgl/<logo>` / SVG copy | Framework-agnostic (SVG / React) | Static SVG | **MIT License** for codebase (`pheralb/svgl`); brand trademarks belong to respective owners | **Tier A** (Registry/API integration; respect brand logo trademarks) |
| 42 | **NeatIcons** (`https://neaticons.com`) | Icons & Logos | No (commercial icon pack) | None for pack (`next-icons` MIT helper separate) | None | No | Commercial purchase / Figma plugin | SVG / React / Figma | Static SVG | Commercial lifetime license | **Tier C / D — Reference Only** |
| 43 | **LogoSystem** (`https://logosystem.co`) | Icons & Logos, Design Inspiration | No (brand gallery) | Related `logos-co` org separate | No | No | N/A | N/A (Design inspiration) | Static identity marks | Proprietary gallery / brand copyrights | **Tier D — Reference Only** |
| 44 | **IconCreator** (`https://iconcreator.dev`) | Icons & Logos (Utility tool) | No (web app "Forma") | None verified for `iconcreator.dev` | No | No | Browser export | SVG / PNG | N/A | Proprietary web tool | **Tier D — Reference Only** |
| 45 | **VibePrompts** (`https://vibeprompts.dev`) | Design Inspiration, Prompts | No component library | None verified | No | No | Prompt copy | AI-agent prompts | N/A | Proprietary prompt site | **Tier D — Reference Only** |
| 46 | **OnePromptDesign** (`https://onepromptdesign.com`) | Design Inspiration, Prompts | No component library | None verified | No | Read-only MCP endpoint | Prompt / Figma copy | Figma / AI prompts | N/A | Proprietary commercial resource | **Tier D — Reference Only** |
| 47 | **InvoiceGenerator.io** (`https://invoicegenerator.io`) | Utility Tool | No | None verified | No | No | Web utility | N/A | N/A | Proprietary web tool | **Tier D — Reference Only** |

---

## 5. SaaS, Landing Page, Section & Inspiration Galleries (26 Sources in Current Directory)

All 26 sources below are **design inspiration directories or live SaaS product marketing websites** rather than public UI component code registries. Under Critical Rules 5–8, **none of these provide redistributable UI component source code**, and their designs/layouts/assets belong to their respective operators or featured SaaS companies.

- **Import Feasibility for all 26 entries:** **Tier D — Reference Only** (Store metadata, categories, design notes, and canonical original source URLs only; never claim reconstructed demos are original source code).

| # | Website & URL | Resource Categories | Public Source Code | GitHub / npm / Registry | License & Attribution |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 48 | **Best SaaS Web Designs** (`https://bestsaaswebdesigns.com/curated-designs`) | SaaS Designs, Landing Pages, Website Sections | No | None / None / None | Proprietary curation directory; screenshots belong to featured SaaS brands |
| 49 | **Oversight Supply** (`https://supply.madebyoversight.com`) | SaaS Designs, Website Sections, Design Inspiration | No (commercial kit/gallery) | None / None / None | Proprietary terms & commercial license |
| 50 | **Godly.website** (`https://godly.website`) | Landing Pages, Design Inspiration | No | None / None / None | Proprietary curation gallery |
| 51 | **Land-book** (`https://land-book.com`) | Landing Pages, SaaS Designs, Design Inspiration | No | None / None / None | Proprietary curation gallery |
| 52 | **Refero Design** (`https://refero.design`) | SaaS Designs, Dashboard Designs, Website Sections | No (`referodesign/refero_skill` MIT helper only) | `referodesign/refero_skill` (agent skill) / None / None | Proprietary web archive |
| 53 | **CTA Gallery** (`https://cta.gallery`) | Website Sections (CTAs), Design Inspiration | No | None / None / None | Proprietary curation gallery |
| 54 | **Footer.design** (`https://footer.design`) | Website Sections (Footers), Design Inspiration | No | None / None / None | Proprietary curation gallery |
| 55 | **Supahero** (`https://supahero.io`) | Hero Sections, Design Inspiration | No | None / None / None | Proprietary (Screens Design) |
| 56 | **The Internet Designs** (`https://theinternetdesigns.com`) | Landing Pages, Design Inspiration | No | None / None / None | Proprietary curation gallery |
| 57 | **DesignBookmark** (`https://designbookmark.com/m`) | Design Inspiration | No | None / None / None | Proprietary curation gallery |
| 58 | **SlidShift** (`https://slidshift.com`) | Design Inspiration (Decks/Slides) | No | None / None / None | Proprietary gallery |
| 59 | **Dject Studio** (`https://djectstudio.com`) | Design Inspiration, Landing Pages | No | None / None / None | Proprietary studio showcase |
| 60 | **Memorabl.es** (`https://memorabl.es`) | Design Inspiration, Motion | No | None / None / None | Proprietary gallery |
| 61 | **Inspora Design** (`https://inspora.design`) | Design Inspiration | No | None / None / None | Proprietary gallery |
| 62 | **Devault Design** (`https://devault.design`) | Design Inspiration | No | None / None / None | Proprietary gallery |
| 63 | **On.design** (`https://on.design`) | Design Inspiration | No | None / None / None | Proprietary community showcase |
| 64 | **Vorflux** (`https://vorflux.com/`) | SaaS Designs, Hero Sections | No (commercial SaaS site) | None / None / None | Proprietary brand site |
| 65 | **Browser Use** (`https://browser-use.com/`) | SaaS Designs, Landing Pages | No (site code proprietary; OSS project separate) | None for marketing site | Proprietary site design |
| 66 | **Polar** (`https://polar.sh/`) | SaaS Designs, Pricing Sections | No (marketing site) | `polarsource/polar` (product repo separate) | Proprietary brand site |
| 67 | **Kernel** (`https://www.kernel.sh/`) | SaaS Designs, Landing Pages | No | None / None / None | Proprietary brand site |
| 68 | **Stagehand** (`https://www.stagehand.dev/`) | SaaS Designs, Landing Pages | No (marketing site; Browserbase SDK separate) | None for marketing site | Proprietary site design |
| 69 | **Asymptote** (`https://asymptotelabs.ai/`) | SaaS Designs, Website Sections | No | None / None / None | Proprietary brand site |
| 70 | **Entelligence** (`https://entelligence.ai/`) | SaaS Designs, Dashboard Designs | No | None / None / None | Proprietary brand site |
| 71 | **Slash** (`https://www.slash.com/`) | SaaS Designs, Landing Pages | No | None / None / None | Proprietary brand site |
| 72 | **Tavus** (`https://www.tavus.io/`) | SaaS Designs, Landing Pages | No | None / None / None | Proprietary brand site |
| 73 | **Modeinspect** (`https://modeinspect.com/`) | SaaS Designs, UI Tooling | No | None / None / None | Proprietary brand site |
| 74 | **React Bits** (`https://reactbits.dev`) | Background Effects, Text Animations, 3D Components, UI Components | Yes (`DavidHDev/react-bits`, 110+ components) | `DavidHDev/react-bits` / `@react-bits` shadcn CLI | **MIT + Commons Clause v1.0** — free for end apps; prohibits redistributing raw components in a competing UI library (**Tier B — Reference Only**) |
| 75 | **React Bits Pro** (`https://pro.reactbits.dev`) | Complete Templates, Website Sections, AI Kits | No (paid Pro access) | Private Pro registry | **Commercial Pro License** — requires annual/lifetime license (**Tier C — Reference Only**) |

---

## 6. Key Findings & Gap Analysis vs. Critical Rules

1. **Authentic Original Implementations Already Present:** Only the **7 files** in `src/components/originkit/` (`bloom-wave-text.tsx`, `crystal-glow.tsx`, `hexagon-hyperspace.tsx`, `holo-flip-badge.tsx`, `qr-code-assemble.tsx`, `satin-crescent-bloom.tsx`, `status-dot-picker.tsx`) are genuine ingested implementations.
2. **Existing Imitations / Recreations Requiring Remediation in Phases 2–3:** The 38 other component entries in `src/data/componentsData.ts` (rendered via `src/components/showcase/LiveComponents.tsx` and `src/components/showcase/BestSaaSComponents.tsx`) are platform-written demo approximations labeled with external `inspiredBy` domains (`21st.dev`, `cult-ui.com`, `ui.aceternity.com`, `kokonutui.com`, `hover.dev`, `eldoraui.site`, `bestsaaswebdesigns.com`, etc.). Under **Critical Rules 1, 2, 8, and 9**, they must **not** be presented as original implementations:
   - Tier A MIT/registry sources (`Kokonut UI`, `SmoothUI`, `Cult UI`, `Animata`, `coss.com/ui` `apps/ui/`, `BundUI`, `BeUI` free, `UseLayouts`, `EasyUI`, `Systaliko UI`, `Ovio UI`, `Lightswind` free, `Border Beam`, `Liquid Metal`, `Thinking Orbs`, `aicss.dev` free, `Beautiful UI`, `Animated Buttons`, `SVGL`) should be replaced with **real verbatim ingested source code** fetched directly from their official GitHub repos or `shadcn` registries in Phase 2.
   - Tier C/D & restricted sources (`Mobbin`, `Breeze UI`, `Hover.dev` Pro, `Skiper UI` Pro, `ReactDrops`, `CanvasUI`, `Transitions.dev`, `Agentation`, `BestSaaSWebDesigns` / SaaS marketing sites) must be classified explicitly as **Reference Only** with canonical source links rather than imitated code snippets.
