# IMPORT-FEASIBILITY.md

**Audit Date:** 2026-12-11  
**Classification Key:**  
- **A.** Direct registry import (`shadcn`-compatible JSON)  
- **B.** GitHub source import (public repo + permissive license)  
- **C.** npm package integration  
- **D.** Official documentation / source-code extraction  
- **E.** Visual-reference-only (no reusable component code)  
- **F.** Restricted or unavailable (paywall / Commons Clause / redistribution ban without token)

---

## Feasibility Matrix (Primary & Supplied Sources)

| Source | Class | Code Available? | Auth / Subscription | Redistribution Permitted? | Bulk Import Supported? | Feasibility Verdict & Blocker |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Kokonut UI** (`kokonutui.com`) | **A / B** | Yes (MIT) | None | Yes (MIT) | Yes (`kokonut-labs/kokonutui` or `/r/{name}.json`) | **High — Ready.** Official `shadcn` registry + MIT repo. |
| **SmoothUI** (`smoothui.dev`) | **A / B** | Yes (MIT) | None | Yes (MIT) | Yes (`smoothui.dev/r/registry.json`) | **High — Ready.** Single `registry.json` index with inline TSX. |
| **Eldora UI** (`eldoraui.site`) | **A / B** | Yes (MIT) | None | Yes (MIT) | Yes (`eldoraui.site/r/registry.json`) | **High — Ready.** Single `registry.json` index + MIT GitHub repo (`karthikmudunuri/eldoraui`). |
| **Cult UI** (`cult-ui.com`) | **A / B** | Yes (Core MIT) | None (Pro templates paid) | Yes (Core MIT) | Yes (`cult-ui.com/r/registry.json` / `nolly-studio/cult-ui`) | **High — Ready (Core).** Pro templates are separate (Class F). |
| **Animata** (`animata.design`) | **B / A** | Yes (MIT) | None | Yes (MIT) | Yes (`codse/animata`) | **High — Ready.** Clean MIT GitHub tree; some components use `tsparticles` v3. |
| **coss.com/ui** (`coss.com/ui`) | **A** | Yes (UI registry) | None | Yes (UI registry) | Yes (`coss.com/ui/r/registry.json`) | **High — Ready.** Built on `@base-ui/react`. |
| **BundUI** (`bundui.io`) | **B** | Yes (Free MIT) | None for free (`bundui/components`); Pro paid | Yes (`bundui/components` MIT) | Yes via GitHub (`bundui/components`) | **High (Free MIT) / Blocked (Pro).** |
| **Metal FX / Border Beam / Thinking Orbs** | **B** | Yes (MIT) | None | Yes (MIT) | Yes (`Jakubantalik/metal-fx`, `Libraries.dev`) | **High — Ready.** Multi-file `engine/` trees require recursive dir import. |
| **SVGL** (`svgl.app`) | **A / B** | Yes (MIT app) | None | Code MIT (brand logos trademarked) | Yes (`pheralb/svgl`) | **High (SVG assets).** Preserve brand trademark notices. |
| **UseLayouts / EasyUI / Systaliko UI / Ovio UI / Animated Buttons** | **B / A** | Yes (MIT) | None | Yes (MIT) | Yes via GitHub | **High — Ready.** Standard React + Tailwind + Motion. |
| **Breeze UI** (`breezeui.com`) | **A (Token) / F** | Private registry only | **Paid seat + `BREEZE_TOKEN` (`bz_*`)** | **No** (redistribution prohibited) | Private `shadcn` CLI only | **Blocked without `BREEZE_TOKEN`.** Currently `NOT_SET`; `401 Unauthorized` unauthenticated. |
| **21st.dev** (`21st.dev`) | **A / F** | Per-author | **Account / Membership + `21ST_API_KEY`** for protected installs | Varies per author | `@21st-dev/cli` / registry | **Blocked for gated/team items without `21ST_API_KEY`.** Public MIT items must be license-checked individually. |
| **Aceternity UI** (`ui.aceternity.com`) | **A (End-app) / F** | Free snippets + Pro token | None (Free) / `ACETERNITY_PRO_TOKEN` (Pro) | **No** (custom license restricts kit redistribution) | No bulk open mirroring | **Restricted for redistribution.** Treat as Class E/F in public aggregator unless authorized. |
| **Animate UI** (`animate-ui.com`) | **F (Mirror) / A (End-app)** | Source-available | None to use in end apps | **No** (MIT + Commons Clause) | Registry exists (`136 KB`), redistribution restricted | **Restricted.** Commons Clause blocks mirroring in a competing UI library. |
| **Skiper UI** (`skiper-ui.com`) | **A (Free) / F (Pro)** | Hybrid Free + Pro | `SKIPER_LICENSE_KEY` for Pro | Pro proprietary; Free terms `UNKNOWN` | Registry `/r/{name}.json` | **Verify Free terms / Blocked on Pro (`SKIPER_LICENSE_KEY` NOT_SET).** |
| **Hover.dev** (`hover.dev`) | **D / F** | Free snippets + Pro | Pro membership | **No** (proprietary Pro) | No public registry/repo | **Reference Only / Restricted.** |
| **OriginKit** (`originkit.dev`) | **A / F** | Remote API + local files | `ORIGINKIT_API_KEY` | **No** (rebundling restricted) | Remote API requires key | **Local 7 files authorized only; remote blocked (`ORIGINKIT_API_KEY` NOT_SET).** |
| **ReactDrops / CanvasUI / Transitions.dev / Kinetics / Agentation** | **F** | Source-available | None to read | **No** (custom/Commons Clause/PolyForm Shield) | Prohibited for kit redistribution | **Restricted — Reference Only.** |
| **Mobbin** (`mobbin.com`) | **E** | No (screenshots/flows) | Team/Enterprise API token | **No** | No component code | **Visual-Reference-Only.** |
| **Godly / Refero / BestSaaSWebDesigns / 60fps.design / Land-book / Supahero / CTA Gallery / Footer.design / Component Gallery** | **E** | No | Varies (mostly public web) | **No** | No | **Visual-Reference-Only.** |

---

## Recommended Top 2 Sources for a Real Import Proof-of-Concept

1. **Eldora UI (`https://www.eldoraui.site`)** — **Class A + B (`MIT`)**:
   - **Why:** Official public `https://www.eldoraui.site/r/registry.json` (`200 OK`), verified `MIT` SPDX license on `karthikmudunuri/eldoraui` (`1,980` stars), zero auth required, rich animated React + `motion` components (`clerk-otp`, `hacker-background`, `svg-ripple-effect`, `animated-badge`, `blur-in-text`, `wavy-text`).
2. **Kokonut UI (`https://kokonutui.com`)** or **SmoothUI (`https://smoothui.dev`)** — **Class A + B (`MIT`)**:
   - **Why:** Both have verified `MIT` SPDX licenses on GitHub (`kokonut-labs/kokonutui` / `educlopez/smoothui`), live public `shadcn` JSON endpoints (`200 OK`), clean `@author` / `@license` headers, and rich interactive `motion/react` components (`particle-button`, `card-flip`, `smooth-tab`, `aurora-curtain`, `expandable-cards`).

*(Note: Once the user supplies `BREEZE_TOKEN` or `21ST_API_KEY` in `.env.local`, the token-authenticated registry adapter can also install private Breeze UI / 21st.dev components directly into the user's local workspace without exposing tokens or redistributing protected code.)*
