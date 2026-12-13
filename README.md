# Tessera — `[ LIVING UI MATRIX ]`

An authentic UI resource discovery platform, interactive component playground, and WebGL/motion exhibition built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

Instead of generating synthetic placeholder widgets, Tessera curates and previews **real upstream React/TSX, CSS, and Three.js implementations** alongside **73 audited UI libraries and design inspiration sources** documented in [`SOURCE_INVENTORY.md`](SOURCE_INVENTORY.md).

---

## Key Features

- **Interactive Optical Matrix Hero**: A `22×10` beveled translucent glass matrix layered over switchable ambient scenes (`01 Botanical Rain`, `02 Cobalt Relief`, `03 Glacial Abyss`), optional pentatonic Web Audio hover synthesis, and 45° pinned callouts linking directly to live React and WebGL primitives.
- **Below-the-Fold Exhibition (`[ 01 ]` – `[ 03 ]`)**:
  - **`[ 01 ] [ COMPONENT INDEX ]`**: Live 6-specimen interactive carousel with real `RealComponentPreviewEngine` stages, `[ LIVE ]`, `[ CODE ]`, `[ CLI ]`, and `[ AGENT PROMPT ]` modes.
  - **`[ 02 ] [ CATEGORY ARCHITECTURE ]`**: Live taxonomy grid across unified component categories.
  - **`[ 03 ] [ CURATED ECOSYSTEM & AGENT SKILL ]`**: Source provenance ledger and `.agents/skills/ui-library/SKILL.md` workflow overview.
- **Component Explorer & Docs View**: Filter and search interactive components by category, source registry, framework, animation runtime, and verification status (`Verified`, `Needs Testing`, `Reference Only`), with Quick Peek modal inspection.
- **Interactive Playground**: Isolated error-bounded live rendering with Desktop/Tablet/Mobile viewport toggles, Optical Obsidian / Daylight Lab stage themes, zoom scale, stage padding, syntax-highlighted `CodeBlockViewer`, multi-package-manager CLI commands (`npm`, `pnpm`, `yarn`, `bun`), and extracted props tables.
- **Collections Hub & Design Directory**: Create and export custom Launch Kits (`JSON`), save favourites, browse motion/shader showcases, and explore the curated directory.
- **AI Coding Agent Integration**: One-click deterministic integration prompts containing real dependencies, target paths, install commands, and extracted TypeScript props, paired with a local project skill at `.agents/skills/ui-library/SKILL.md`.

---

## Tech Stack

- **Core**: React 19, TypeScript 5.7, Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), self-hosted `Encode Sans` & `JetBrains Mono`
- **Motion & 3D**: `motion`, `three`, `@react-three/fiber`, `@react-three/drei`, `ogl`, `gsap`, `animejs`, `tsparticles`
- **Icons & Primitives**: `lucide-react`, `@base-ui/react`, `@radix-ui/react-slot`, `@hugeicons/react`

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

### Catalog & Ingestion Scripts

```bash
# Ingest registry/source items
npm run ingest

# Sync frontend catalog metadata
npm run sync-catalog

# Verify catalog integrity
npm run verify:catalog

# Build catalog and sync
npm run catalog:build
```

---

## Project Structure

```text
├── src/
│   ├── components/
│   │   ├── hero/               # Interactive 22x10 Optical Matrix hero stage
│   │   ├── unified/            # Explorer, Playground, Quick Inspect & Launch Kits
│   │   ├── inspo/              # Motion & WebGL shader showcases
│   │   ├── preview/            # Isolated preview engine & component registry
│   │   └── ui/                 # Shared HUD panels & toast notifications
│   ├── data/                   # Unified catalog, ThreeUI 40 metadata & directory data
│   ├── lib/                    # Web Audio synth, ambient scenes & code utilities
│   └── shaders/                # Original Three.js / GLSL shader bundles
├── registry/                   # Stored original component source bundles
├── catalog/                    # Structured animation & component catalog metadata
├── scripts/                    # Catalog ingestion & verification scripts
├── apps/preview-runner/        # Standalone isolated preview runner
├── .agents/skills/ui-library/  # Antigravity agent skill & search script
├── DESIGN.md                   # Tessera Optical design system specification
├── PRODUCT.md                  # Product definition & mode guidance
└── SOURCE_INVENTORY.md         # 73-source audit (Tiers A–D) & licensing rules
```

---

## Design System & Licensing

- Visual tokens, typography hierarchy, and component anatomy are documented in [`DESIGN.md`](DESIGN.md) and [`.impeccable/design.json`](.impeccable/design.json).
- Upstream components retain original author attribution, SHA-256 verification metadata, and license status per [`SOURCE_INVENTORY.md`](SOURCE_INVENTORY.md). Restricted or commercial libraries are indexed as **Reference Only** links rather than recreated from screenshots.
