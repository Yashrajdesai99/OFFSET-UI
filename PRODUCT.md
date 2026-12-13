# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are frontend developers, design engineers, and AI vibe-coders discovering, previewing, and integrating real interactive UI components, WebGL/Three.js scenes, icons, and curated design references into production React and Tailwind projects or AI-assisted workflows.

## Product Purpose

A discovery-first UI component library, live exhibition, and developer workbench. Visitors arrive into an immediate interactive showcase of flagship live specimens and switchable environments, then seamlessly drill into full category filtering, an isolated live playground, verified source code viewing, CLI installation, and AI coding-agent prompt export.

## Positioning

Aggregates authentic, verified open-source and registry UI components, Three.js shader studies, SVG brand assets, and curated external design references with transparent Tier A–D licensing and original author attribution—never replacing real implementations with synthetic mockups.

## Operating Context

Browser web application (React 19, Vite 6, TypeScript, Tailwind CSS v4, Motion, Three.js / React Three Fiber / OGL / GSAP / AnimeJS) run locally via `vite` (`http://localhost:5173/`). Integrates with coding agents through one-click CLI install snippets (`npx shadcn@latest add ...`), detailed AI integration prompts, and the workspace skill `.agents/skills/ui-library/SKILL.md`. Bookmarks and custom Launch Kits persist locally in `localStorage`.

## Capabilities and Constraints

- Full-site capabilities to preserve across the UI overhaul:
  - Unified catalog browsing across 18 categories (`All` + 17 resource categories), search, source/verification/license filters, and keyboard Command Palette (`Ctrl/Cmd+K`).
  - Real interactive component preview engine (`RealComponentPreviewEngine`) and isolated component Playground (`UnifiedDetailView` with viewport toggles, theme/surface controls, code viewer tabs, multi-package-manager CLI commands, prop summaries, and AI agent prompt export) plus Quick Inspect preview modal.
  - Collections Hub supporting Saved Favourites, user-created Launch Kits collections, Section Inspo showcase, 73-source Curated Directory, and custom submission modal.
  - Documentation view covering setup, registry structure, AI skill usage, and token specifications.
- Authenticity & licensing constraints: preserve original React/TSX/CSS/shader code verbatim where open/permitted, preserve original author credit and Tier A/B/C/D attribution (`SOURCE_INVENTORY.md`), and keep `Reference Only` external galleries clearly labeled rather than fabricated.
- Audio-optional showcase behavior: preserve an opt-in sound/generative hover audio experience inspired by the pinned interactive reference across compatible showcase surfaces (muted/optional by control, never breaking accessibility or reduced-motion settings).
- Brand name status: open decision to mint a fresh original studio/registry name during visual direction redesign (replacing legacy `SAKURA WASHI`, `FORME`, and `nexus-ui-registry` display labels).

## Brand Commitments

- **Pinned Design Reference (binding):** `https://www.lapa.ninja/post/fabian-tjoe-a-on/` (`https://fabiantjoeaon.com/`) — full replacement of the previous Sakura Washi visual theme and imagery.

## Evidence on Hand

- `src/data/ingestedCatalog.ts` — 34 ingested open-source/registry components (Kokonut UI, SmoothUI, Cult UI, OriginKit).
- `src/data/threeUi40Slugs.ts` & `src/shaders/` — 40 interactive Three.js / WebGL scenes and shader studies.
- `src/data/sectionInspoData.ts` — 26 interactive section & animation demos.
- `src/data/directoryData.ts` & `SOURCE_INVENTORY.md` — 72 indexed directory records covering 73 audited design & component sources.
- `src/data/iconsAndPrompts.ts` — SVG brand marks and UI prompt library items.
- `.agents/skills/ui-library/SKILL.md` — Antigravity skill for searching and retrieving real local components before writing custom UI.
- Note: Do not fabricate download metrics, user testimonials, pricing tiers, or commercial claims not backed by catalog files.

## Product Principles

- **Show Real Execution First:** Let visitors touch running components and shader scenes before reading explanatory prose.
- **Authentic Code Over Decoration:** Every interactive preview must trace cleanly to real imported source code, verified dependencies, or explicit Reference Only attribution.
- **Frictionless Handoff:** Move a developer from visual discovery to copy-paste source, CLI command, or AI agent prompt in one action.
- **Respect Restraint & Accessibility:** Keep audio optional, motion respect `prefers-reduced-motion`, and developer tooling readable under dark/HUD surfaces.
