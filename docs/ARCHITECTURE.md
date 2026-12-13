# Universal UI Resource & Component Library — Architecture

## 1. Core Principle: Aggregator, Not Generator
This platform **aggregates** real, existing UI components and design references from their authoritative upstream sources rather than generating lookalike substitutes. Every entry in `catalog/` is strictly typed into one of two schemas (`packages/catalog-schema/index.ts`):

- **`InstallableComponentRecord`** (`catalog/components/`, `catalog/blocks/`, `catalog/animations/`): Backed by verbatim original files stored in `catalog/original/<source>/<slug>/`, SHA-256 digests, original author & license, tracked dependencies, install command, and verification status (`Verified`, `Needs Testing`, `Unavailable`).
- **`DesignReferenceRecord`** (`catalog/references/`): Design inspiration galleries and restricted/commercial showcases where source code cannot be mirrored (`Mobbin`, `Godly`, `Refero`, `BestSaaSWebDesigns`, `Breeze UI` without token, etc.). Never falsely labeled as installable code.

---

## 2. Directory & Package Responsibilities

- `apps/preview-runner/` — Standalone Vite + React + Tailwind v4 runtime (`http://127.0.0.1:4174/`) executing third-party imported components inside an isolated `<iframe>` sandbox (`Iframe Sandbox` toggle in `RealComponentPreviewEngine.tsx`).
- `src/` — Discovery web application (`http://127.0.0.1:4173/`) providing search, 17-category navigation, source/framework/motion filters, in-app interactive previews, multi-file verbatim code viewer, bookmarks, and collections.
- `packages/catalog-schema/` — Strict TypeScript schemas (`SourceRecord`, `InstallableComponentRecord`, `DesignReferenceRecord`).
- `packages/import-core/` — Storage manager (`catalog/`), SHA-256 hashing, dependency/animation detection, and env-token lookup.
- `packages/adapter-registry/` — Official & token-authenticated `shadcn` registry importer (supports `BREEZE_TOKEN`, `21ST_API_KEY`, `eldoraui.site/r/`, `kokonutui.com/r/`, `smoothui.dev/r/`, `cult-ui.com/r/`, `coss.com/ui/r/`).
- `packages/adapter-github/` — Public GitHub repository importer that verifies permissive SPDX licenses (`MIT`, `Apache-2.0`, `ISC`, `BSD`) before downloading raw files.
- `packages/adapter-npm/` — Public npm package registry metadata & local `node_modules` importer.
- `packages/adapter-reference/` — Design reference recorder (stores canonical URLs, descriptions, and attribution without scraping or imitating code).
- `packages/component-verifier/` — Automated SHA-256 digest & dependency verifier generating `docs/IMPORT-STATUS.md`.
- `.agents/skills/ui-library/` — Agent workflow (`SKILL.md` + `scripts/search-catalog.mjs`) instructing Antigravity to reuse verified original components before authoring custom UI.

---

## 3. Four-Gate Workflow

1. **Task 1 / Gate 1 (`docs/SOURCE-INVENTORY.md`):** Evidence-backed audit of distribution methods, licenses, and authentication requirements.
2. **Task 2 / Gate 2 (Import Proof):** End-to-end import and isolated execution proof (`eldoraui--clerk-otp` in `apps/preview-runner`).
3. **Task 3 / Gate 3 (`packages/*`, `catalog/*`, `docs/IMPORT-STATUS.md`):** Modular adapters, structured catalog separation, SHA-256 verification, and dependency isolation across multiple open sources.
4. **Task 4 (`src/`, `apps/preview-runner/`):** Unified discovery website rendering only live verified components in-app with isolated iframe sandbox support and zero external redirect clutter.
