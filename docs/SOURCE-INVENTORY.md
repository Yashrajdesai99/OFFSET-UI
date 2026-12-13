# SOURCE-INVENTORY.md — Verified Source Distribution & Authentication Audit

**Audit Date:** 2026-12-11  
**Policy:** No MCP used. Every claim is backed by HTTP status checks, GitHub REST API SPDX metadata, or official documentation. Unverified attributes are explicitly marked `UNKNOWN`.

---

## Classification Key
- **A. Direct registry import** (`shadcn`-compatible JSON)
- **B. GitHub source import** (public repo + permissive license)
- **C. npm package integration**
- **D. Official documentation / source-code extraction**
- **E. Visual-reference-only** (no reusable component code)
- **F. Restricted or unavailable** (commercial paywall, missing token, or redistribution-prohibited license)

---

## 1. Primary & Registry-Backed Component Sources

| Website & Canonical Domain | Class | Resources Provided | Public React/TSX/CSS? | Official Install Command | Registry / API (Evidence) | GitHub / npm | Auth / Subscription | License & Redistribution | Animations & Assets Accessible? | Bulk Import? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Eldora UI** (`eldoraui.site`) — `https://www.eldoraui.site` | **A, B** | UI components, text animations, backgrounds, device mockups | Yes (`registry/eldoraui/*.tsx`) | `npx shadcn@latest add https://www.eldoraui.site/r/{name}.json` | `https://www.eldoraui.site/r/registry.json` (`200 OK`) | GH: `karthikmudunuri/eldoraui` · npm: None | None | **MIT** (GitHub SPDX `MIT`) | Yes (`motion`, `lucide-react`, Canvas) | Yes |
| **Kokonut UI** (`kokonutui.com`) — `https://kokonutui.com` | **A, B** | Buttons, cards, AI chat/prompts, navbars, dashboard cards | Yes (`components/kokonutui/*.tsx`) | `npx shadcn@latest add @kokonutui/{name}` | `https://kokonutui.com/r/{name}.json` (`200 OK` on `particle-button.json`) | GH: `kokonut-labs/kokonutui` · npm: None | None | **MIT** (GitHub SPDX `MIT` + JSDoc `@license: MIT`) | Yes (`motion/react`, `lucide-react`) | Yes (via GitHub `public/r` or repo) |
| **SmoothUI** (`smoothui.dev`) — `https://smoothui.dev` | **A, B, C** | Animated primitives, CTAs, heroes, FAQs, pricing, AI UI | Yes (`index.tsx` + CSS modules) | `npx shadcn@latest add @smoothui/{name}` or `smoothui-cli` | `https://smoothui.dev/r/registry.json` (`200 OK`) | GH: `educlopez/smoothui` · npm: `smoothui-cli` | None | **MIT** (GitHub SPDX `MIT`) | Yes (`motion/react`, CSS modules, shared data) | Yes (`registry.json`) |
| **Cult UI** (`cult-ui.com`) — `https://www.cult-ui.com` | **A, B** (Core) / **F** (Pro) | Animated cards, dynamic islands, docks, textures | Yes (Core) / Paid (Pro) | `npx shadcn@latest add @cult-ui/{name}` | `https://www.cult-ui.com/r/registry.json` (`200 OK`, 107 KB) | GH: `nolly-studio/cult-ui` · npm: None | None (Core) / Paid (Pro templates) | **MIT** (GitHub SPDX `MIT` on core) | Yes (`motion/react`, `react-use-measure`) | Yes (Core) |
| **Animata** (`animata.design`) — `https://animata.design` | **B, A** | Animated buttons, cards, text effects, bento widgets | Yes (`animata/**/*.tsx`) | `npx shadcn@latest add https://animata.design/r/{cat}/{name}.json` | `https://animata.design/r/{cat}/{name}.json` | GH: `codse/animata` · npm: None | None | **MIT** (GitHub SPDX `MIT`) | Yes (CSS, `framer-motion`/`motion`, `@tsparticles/react@^3.0.0`) | Yes |
| **coss.com/ui** (`coss.com`) — `https://coss.com/ui` | **A** | Accessible Base UI primitives (`@coss/*`) | Yes | `npx shadcn@latest add @coss/{name}` | `https://coss.com/ui/r/registry.json` (`200 OK`, 307 KB) | GH: `UNKNOWN` (previous `cosscom/coss` returned `404`) | None | `UNKNOWN` exact SPDX on site (`UNKNOWN` root repo; UI registry public) | Yes (`@base-ui/react`) | Yes (`registry.json`) |
| **BundUI** (`bundui.io`) — `https://bundui.io` | **B** (Free) / **F** (Pro) | Dashboard kits, cards, landing blocks | Yes (Free repo) | `shadcn` CLI / GitHub copy | `UNKNOWN` public JSON index | GH: `bundui/components` · npm: None | None (Free) / Paid (Pro) | **MIT** (`bundui/components` GitHub SPDX `MIT`) | Yes (`motion`) | Yes (Free repo) |
| **21st.dev** (`21st.dev`) — `https://21st.dev` | **A, F** | Community React/Tailwind components, blocks, themes | Partial (per-author) | `npx shadcn@latest add @21st/{slug}` or `npx @21st-dev/cli` (`21st add <user>/<slug>`) | `https://21st.dev/r/{style}/{name}.json` | GH: `21st-dev/registry` (MIT) · npm: `@21st-dev/cli` | **Account / Membership & `21ST_API_KEY`** (`NOT_SET`) for protected installs | MIT for tooling; **per-author component licenses vary** | Yes when authorized | Via CLI/API with membership |
| **Breeze UI** (`breezeui.com`) — `https://www.breezeui.com` | **A (Token), F** | Hand-crafted components, WebGL shaders, landing templates | **No** (private registry) | `pnpm dlx shadcn@latest add @breeze/{name}` (requires `BREEZE_TOKEN`) | `https://www.breezeui.com/r/{name}.json` (`401 Unauthorized` unauthenticated) | GH: None public · npm: None | **Paid per-seat license + `BREEZE_TOKEN` (`bz_*`)** (`NOT_SET`) | **Proprietary Commercial**; redistribution/open-sourcing prohibited | Only with valid user license token | No (per-seat private CLI) |
| **Aceternity UI** (`ui.aceternity.com`) — `https://ui.aceternity.com` | **A (End-app), F** | 100+ free effects + Pro blocks/templates | Yes (Free snippets) / No (Pro) | `npx shadcn@latest add` (`https://ui.aceternity.com/registry/{name}.json`) | `https://ui.aceternity.com/registry/3d-card.json` (`200 OK`) | GH: None public · npm: None | None (Free) / **`ACETERNITY_PRO_TOKEN`** (`NOT_SET`) for Pro | **Custom Proprietary**; redistribution as UI kit restricted | Free snippets accessible; Pro gated | No (redistribution restricted) |
| **Animate UI** (`animate-ui.com`) — `https://animate-ui.com` | **F (Mirror) / A (End-app)** | Animated Radix/Base UI/React Aria primitives | Yes (source-available) | `@animate-ui/cli` / `shadcn` CLI | `https://animate-ui.com/r/registry.json` (`200 OK`, 136 KB) | GH: `imskyleen/animate-ui` · npm: `@animate-ui/cli` | None to use in apps | **MIT + Commons Clause** (GitHub SPDX `NOASSERTION`) — forbids redistributing as competing kit | Accessible for end apps; kit mirroring restricted | Restricted |
| **Skiper UI** (`skiper-ui.com`) — `https://skiper-ui.com` | **A (Free) / F (Pro)** | Animated UI primitives, dynamic islands, cursor trails | Partial (Free JSON) | `npx shadcn add @skiper-ui/{name}` | `https://skiper-ui.com/r/skiper40.json` (`200 OK`) | GH: None monolithic · npm: None | **`SKIPER_LICENSE_KEY`** (`NOT_SET`) for Pro | Commercial Free / Pro (`gxuri`) | Free items accessible; Pro gated | No |
| **Hover.dev** (`hover.dev`) — `https://hover.dev` | **D, F** | Animated React + Tailwind + Framer Motion UI & templates | Partial (Free web copy-paste) | Manual copy-paste | None documented | GH: None · npm: None | **Pro membership** for full library | Commercial / Proprietary Pro | Only Free web snippets | No |
| **OriginKit** (`originkit.dev`) — `https://originkit.dev` | **A, F** | WebGL shaders, 3D cards, animated text/buttons | Auth API + 7 local files | `npx originkit add {slug}` | Remote registry | GH: `UNKNOWN` · npm: `UNKNOWN` | **`ORIGINKIT_API_KEY`** (`NOT_SET`) | Custom OriginKit (prohibits rebundling in kits/templates) | 7 local workspace files accessible | No |
| **Metal FX / Border Beam / Thinking Orbs** | **B** | Specular metal shader, conic border beam, organic orbs | Yes (`src/*.tsx`) | GitHub file import | None | GH: `Jakubantalik/metal-fx`, `Jakubantalik/Libraries.dev` | None | **MIT** (GitHub SPDX `MIT`) | Yes (Canvas/WebGL/SVG) | Yes |
| **SVGL** (`svgl.app`) — `https://svgl.app` | **A, B** | Brand & tech SVG logos | Yes | `npx shadcn@latest add @svgl/{logo}` | `@svgl` registry | GH: `pheralb/svgl` · npm: None | None | **MIT** app code (brand logos trademarked) | Yes (SVG) | Yes |

---

## 2. Additional Open-Source & Restricted Directory Sources

| Website & Domain | Class | Resources | Public TSX/CSS | GitHub / npm | Auth | License & Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **UseLayouts** (`uselayouts.com`) | **B** | Layout shells & motion blocks | Yes | `iurvish/uselayouts` | None | MIT License (reported via web search; root `LICENSE` check recommended on import) |
| **EasyUI** (`easyui.site`) | **B** | Next.js landing templates & UI | Yes | `Surajmaurya1/easyui` / `DarkInventor/easy-ui` | None | MIT License |
| **Systaliko UI** (`systaliko-ui.vercel.app`) | **B, A** | Scroll choreography & UI blocks | Yes | `YoucefBnm/Systaliko-UI` | None | MIT License |
| **Ovio UI** (`ovioui.vercel.app`) | **B, A** | Presentation & GitHub/npm widgets | Yes | `JanaSundar/ovio` | None | MIT License |
| **BeUI** (`beui.dev`) | **B (Free) / F (Pro)** | Product UI blocks | Yes (Free) | `starc007/ui-components` | Pro paid | MIT (Free) / Commercial (Pro) |
| **Lightswind** (`lightswind.com`) | **B (Free) / F (Pro)** | Tailwind/React blocks | Yes (Free) | `codingstella/Lightswind-UI-Library` | Pro paid | MIT (Free) / Commercial (Pro) |
| **Animated Buttons** (`animatedbuttons.colorion.co`) | **B** | Pure CSS animated buttons | Yes (CSS/HTML) | `ckissi/css-animated-buttons` | None | MIT License |
| **aicss.dev** (`aicss.dev`) | **B (Free) / F (Pro)** | AI chat & reasoning primitives | Yes (Free) | `kvnkld/aicss` | Pro paid | MIT (Free) / Commercial (Pro) |
| **Beautiful UI** (`beautiful-ui-five.vercel.app`) | **B** | AI-native React primitives | Yes | `slev12397/beautiful-ui` | None | MIT (core; optional commercial `@central-icons-react` peer) |
| **23rd.dev** (`23rd.dev`) | **B / F** | React/Tailwind blocks | Yes | `radiumcoders/23rd.dev` | None | `UNKNOWN` (no confirmed root `LICENSE` file) |
| **Lunar UI** (`lunarui.dev`) | **F** | Dark-first UI primitives | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| **iTom UI** (`itom-ui-components.vercel.app`) | **D / F** | Vanilla JS/CSS UI sketchbook | Yes | `ITomPoland/ui-components` | None | `UNKNOWN` explicit SPDX license |
| **ReactDrops** (`reactdrops.dev`) | **F** | Animated React effects | Yes (source-available) | `crisjavr/reactdrops` | None | ReactDrops Component License 1.0 (forbids kit/registry redistribution) |
| **CanvasUI** (`canvasui.dev`) | **F** | WebGL overlays & shaders | Yes (source-available) | `DavidHDev/canvas-ui` | None | MIT + Commons Clause v1.0 (forbids redistribution) |
| **Transitions.dev** (`transitions.dev`) | **F** | Spatial transitions | Yes (source-available) | `Jakubantalik/transitions.dev` | None | Custom License (forbids kit redistribution) |
| **Kinetics** (`kinetics.colorion.co`) | **F** | Motion effects | Yes (source-available) | `ckissi/kinetics` | None | MIT + Commons Clause |
| **Agentation** (`agentation.com`) | **C, F** | DOM annotation tool | Yes (source-available) | `benjitaylor/agentation` (`agentation`) | None | PolyForm Shield 1.0.0 |

---

## 3. Visual-Reference-Only Design Galleries & SaaS Sites (Class E)

None of the sources below expose redistributable React/TSX UI component source code. They are strictly **Class E (Visual-reference-only)** and must be stored as `DesignReferenceRecord` entries with canonical URLs only.

| Website & Domain | Class | Resources | Auth / API |
| :--- | :--- | :--- | :--- |
| **Mobbin** (`mobbin.com`) | **E** | Real iOS, Android, and web app screenshots & user flows | Team/Enterprise REST API (`api.mobbin.com`) with Bearer token; ToS forbids scraping |
| **Godly.website** (`godly.website`) | **E** | Curated web design video/screenshot gallery | None (public browsing) |
| **Refero Design** (`refero.design`) | **E** | Web product screen & pattern archive | Proprietary archive |
| **BestSaaSWebDesigns** (`bestsaaswebdesigns.com`) | **E** | 553+ curated SaaS marketing websites & sections | Proprietary directory |
| **60fps.design** (`60fps.design`) | **E** | High-framerate UI motion clips | Proprietary gallery |
| **Land-book** (`land-book.com`) | **E** | Landing page screenshot gallery | Proprietary gallery |
| **Supahero** (`supahero.io`) | **E** | Hero section inspiration gallery | Proprietary (Screens Design) |
| **CTA Gallery** (`cta.gallery`) | **E** | CTA section inspiration gallery | Proprietary gallery |
| **Footer.design** (`footer.design`) | **E** | Footer inspiration gallery | Proprietary gallery |
| **Oversight Supply** (`supply.madebyoversight.com`) | **E / F** | Commercial design references & sections | Commercial |
| **Component Gallery** (`component.gallery`) | **E** | Taxonomy index across 95+ design systems (`inbn/component-gallery`) | Public site, no open-source license |
| **Movin.design / ShotReel / The Internet Designs / DesignBookmark / SlidShift / Dject Studio / Memorabl.es / Inspora / Devault / On.design / LogoSystem / IconCreator / NeatIcons / VibePrompts / OnePromptDesign / UX Pilot Labs / InvoiceGenerator / SaaS Showcase Sites (`vorflux.com`, `browser-use.com`, `polar.sh`, `kernel.sh`, `stagehand.dev`, `asymptotelabs.ai`, `entelligence.ai`, `slash.com`, `tavus.io`, `modeinspect.com`)** | **E** | Design inspiration, commercial packs, prompt vaults, utilities, or SaaS brand marketing sites | Proprietary / commercial |
