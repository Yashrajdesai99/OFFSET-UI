<div align="center">

# OFFSET UI — `[ LIVING UI MATRIX ]`

**An optical-instrument UI resource library, isolated component playground, and WebGL/motion exhibition.**  
Built with **React 19**, **TypeScript 5.7**, **Vite 6**, and **Tailwind CSS v4** — preserving authentic upstream React/TSX, CSS, and Three.js implementations alongside **73 audited sources**.

[![React 19](https://img.shields.io/badge/React-19.0-0038FF?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-11181B?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6.0-0A1010?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0038FF?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Audited Sources](https://img.shields.io/badge/Audited_Sources-73_Tiers_A--D-FF3B30?style=flat-square)](./SOURCE_INVENTORY.md)

<br />

<img src="./docs/images/tessera-hero.png" alt="OFFSET UI Optical Glass Matrix Hero" width="100%" />

</div>

---

## Visual Tour

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/images/tessera-explorer.png" alt="OFFSET UI Component Explorer" width="100%" />
      <br />
      <strong>Component Explorer (<code>[ EXPLORE ]</code>)</strong><br />
      Browse 149 interactive React, Motion, and WebGL primitives across unified categories, filter by source, framework, motion runtime, and verification status, or launch Quick Peek inspection.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/images/tessera-playground.png" alt="OFFSET UI Interactive Playground" width="100%" />
      <br />
      <strong>Isolated Playground (<code>[ LIVE ] / [ CODE ]</code>)</strong><br />
      Render real upstream components inside error-bounded stages with Desktop/Tablet/Mobile viewports, Obsidian &amp; Daylight Lab themes, zoom scale, stage padding, syntax-highlighted code, CLI commands, and deterministic AI agent prompts.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/images/tessera-tokens.png" alt="OFFSET UI Design System Tokens" width="100%" />
      <br />
      <strong>Architecture &amp; Design Tokens (<code>[ DOCS ]</code>)</strong><br />
      Interactive Abyss Black (<code>#000000</code>), Obsidian Slate (<code>#0A1010</code>), Cobalt Pulse (<code>#0038FF</code>), and Daylight Lab (<code>#F2F4F7</code>) token swatches paired with SHA-256 verification tiers and agent setup workflows.
    </td>
    <td width="50%" valign="top">
      <br />
      <strong>Optical Matrix &amp; Below-the-Fold Index</strong>
      <ul>
        <li><code>22×10</code> beveled glass tile matrix with pointer-wave physics &amp; opt-in pentatonic Web Audio hover synthesis</li>
        <li>3 switchable ambient backdrops (<code>01 Botanical Rain</code>, <code>02 Cobalt Relief</code>, <code>03 Glacial Abyss</code>)</li>
        <li>45° pinned callouts wired directly to live specimens (<code>Particle Button</code>, <code>Dynamic Island</code>, <code>Silk Ribbon</code>, <code>Border Beam Card</code>, <code>Pagoda Shader</code>, <code>Orbital Sphere</code>, <code>Detent Dial</code>, <code>Koi Scene</code>)</li>
        <li><code>[ 01 ]</code> live specimen carousel, <code>[ 02 ]</code> category taxonomy grid &amp; <code>[ 03 ]</code> 73-source provenance ledger</li>
      </ul>
    </td>
  </tr>
</table>

---

## Core Architecture

```mermaid
flowchart LR
  S["73 Audited Sources\n(SOURCE_INVENTORY.md)"] --> I["Modular Ingestion Scripts\n(scripts/ingest/*)"]
  I --> R["Original Code Vault\n(registry/ & src/shaders/)"]
  I --> C["Structured Metadata\n(catalog/ & unifiedCatalog.ts)"]
  R --> P["Isolated Preview Engine\n(RealComponentPreviewEngine)"]
  C --> E["OFFSET UI Web App\nExplorer · Playground · Launch Kits"]
  C --> A["Antigravity Skill\n(.agents/skills/ui-library/SKILL.md)"]
```

---

## Design Tokens

| Role | Token | Dark (Optical Obsidian) | Light (Daylight Lab) |
| :--- | :--- | :--- | :--- |
| **Root Canvas** | `--bg-canvas` | `#000000` (Abyss Black) | `#F2F4F7` (Daylight Lab) |
| **Primary Surface** | `--bg-surface` | `#0A1010` (Obsidian Slate) | `#FFFFFF` (Pure Plate) |
| **Elevated Surface** | `--bg-elevated` | `#11181B` (Optical Elevated) | `#E4E8EE` (Cool Slate) |
| **Primary Text** | `--text-primary` | `#F2F2F2` (Optical Ice) | `#0D1117` (Deep Ink) |
| **Brand Accent** | `--accent-blue` | `#0038FF` (Cobalt Pulse) | `#0038FF` (Cobalt Pulse) |
| **Live Telemetry** | `--accent-coral` | `#FF3B30` (Signal Crimson) | `#FF3B30` (Signal Crimson) |

Full specifications live in [`DESIGN.md`](DESIGN.md) and [`.impeccable/design.json`](.impeccable/design.json).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check and build for production
npm run build

# 4. Preview the production bundle locally
npm run preview
```

### Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Run `tsc -b` and build production bundle into `dist/` |
| `npm run preview` | Serve production `dist/` locally via Vite preview |
| `npm run ingest` | Run modular ingestion CLI (`scripts/ingest/cli.ts`) |
| `npm run sync-catalog` | Sync catalog metadata into frontend catalog (`scripts/ingest/syncFrontendCatalog.ts`) |
| `npm run verify:catalog` | Verify SHA-256 hashes, imports, and catalog integrity |
| `npm run catalog:build` | Build catalog and sync workspace assets |
| `npm run preview:runner` | Preview standalone runner in `apps/preview-runner/` |

---

<details>
<summary><strong>Project Structure &amp; Key Files</strong></summary>

```text
├── src/
│   ├── components/
│   │   ├── OffsetLogo.tsx      # Animated OFFSET UI geometric mark & wordmark lockup
│   │   ├── hero/               # 22x10 OpticalMatrixStage + 45° elbow specimen pins
│   │   ├── unified/            # UnifiedCatalogView, UnifiedDetailView, QuickInspectModal, Launch Kits
│   │   ├── inspo/              # 147 Motion & WebGL shader showcases (SectionInspoView)
│   │   ├── preview/            # RealComponentPreviewEngine & originalPreviewRegistry
│   │   └── ui/                 # SpotlightPanel & ToastBanner
│   ├── data/                   # unifiedCatalog.ts, ingestedCatalog.ts, threeUi40Catalog.ts, directoryData.ts
│   ├── lib/                    # Web Audio synth (audioSynth.ts), ambientScenes.ts, codeUtils.ts
│   └── shaders/                # Original Three.js / GLSL shader & interactive HTML bundles
├── registry/                   # Original MIT component bundles (Kokonut UI, SmoothUI, Cult UI, etc.)
├── catalog/                    # Structured JSON catalog entries & animation definitions
├── scripts/                    # Ingestion, sync & SHA-256 verification tooling
├── docs/images/                # README showcase screenshots
├── apps/preview-runner/        # Standalone preview runner app
├── .agents/skills/ui-library/  # Coding agent skill for catalog discovery & authentic integration
├── DESIGN.md                   # OFFSET UI Optical design system spec
├── PRODUCT.md                  # Product identity & mode definitions
└── SOURCE_INVENTORY.md         # Complete 73-source audit & Tier A–D licensing matrix
```

</details>

<details>
<summary><strong>Source Provenance &amp; Licensing Tiers (Tiers A–D)</strong></summary>

OFFSET UI strictly separates authentic open-source implementations from external inspiration links:

- **Tier A — Direct Open-Source / Registry Import (MIT)**: Verbatim `.tsx`/`.css` source code stored with SHA-256 verification and author attribution (e.g. Kokonut UI, SmoothUI, ThreeUI).
- **Tier B — Source-Available / Free-Tier Import**: Free public items attributed cleanly without bypassing Pro tokens or paywalls.
- **Tier C — Commercial / Paywalled**: Indexed as **Reference Only** links without scraping or cloning gated source code.
- **Tier D — Design Reference / Gallery**: Curated directory entries linked directly to canonical studios (e.g. Mobbin, Godly, Land-book, BestSaaSWebDesigns).

See [`SOURCE_INVENTORY.md`](SOURCE_INVENTORY.md) for the full 73-source audit table.

</details>

---

<div align="center">

Built for developers and AI coding agents — [`DESIGN.md`](DESIGN.md) · [`PRODUCT.md`](PRODUCT.md) · [`SOURCE_INVENTORY.md`](SOURCE_INVENTORY.md)

</div>
