---
name: ui-library
description: >-
  Workflow for discovering, retrieving, verifying, and integrating authentic
  UI components from the local Universal UI Resource & Component Library
  catalog before writing any custom UI code. Use whenever building, styling,
  or updating React/Tailwind UI components, sections, animations, or pages.
---

# Universal UI Library Integration Skill

Follow this 7-step procedure before creating any new UI component or page section.
Never invent or imitate an existing library component when a real original
implementation is available in the catalog or an authorized MIT registry.
Do not use MCP tools or bypass paywalls, auth tokens, or license restrictions.

## Mandatory 7-Step Workflow

### 1. Search the Local UI Resource Catalog First
Before writing new UI markup or animations, inspect the local catalog and
source inventory:
- Read `registry/catalog/index.json` (master machine-readable manifest) or
  search `registry/catalog/<source>/<slug>.json`.
- Check `SOURCE_INVENTORY.md` for source licensing, registry endpoints, and
  import feasibility tiers (`Tier A` MIT/registry vs `Tier D` Reference Only).
- Check `src/data/unifiedCatalog.ts` for category mappings across all 17
  categories (`UI Components`, `Buttons`, `Cards`, `Navigation`, `Hero Sections`,
  `Background Effects`, `Text Animations`, `Motion & Transitions`,
  `3D Components`, `Icons & Logos`, `Website Sections`, `Landing Pages`,
  `SaaS Designs`, `Dashboard Designs`, `Mobile App Designs`,
  `Design Inspiration`, `Complete Templates`).

### 2. Prefer Exact Existing Components Over New Implementations
- If a matching component already exists in `registry/catalog/index.json` with
  `originalFiles.length > 0` and `verificationStatus` of `Verified` or
  `Needs Testing`, use that exact component rather than writing a replacement.
- If the component is listed under a `Tier A` MIT source in
  `SOURCE_INVENTORY.md` (e.g., `kokonutui`, `smoothui`, `cult-ui`, `animata`,
  `metal-fx`, `coss.com/ui apps/ui/`) but is not yet ingested locally, fetch the
  real original file using the Phase 2 ingestion CLI (`npm run ingest -- ...`)
  rather than generating an imitation.
- If the matched entry is marked `Reference Only` (e.g., `Breeze UI`, `Mobbin`,
  `Hover.dev`, `Skiper UI` Pro, `BestSaaSWebDesigns`), never reconstruct source
  code from screenshots or claim it is the original implementation; surface the
  canonical `sourceUrl` or build clearly original project UI only when explicitly
  requested.

### 3. Retrieve Original Source Code and Dependencies
Read the component's metadata JSON (`registry/catalog/<source>/<slug>.json`) and
verbatim source file(s) under `registry/original/<source>/<slug>/`:
- Collect all `dependencies` (npm packages such as `motion`, `lucide-react`,
  `class-variance-authority`, `react-use-measure`, `@base-ui/react`,
  `@tsparticles/react`) and `registryDependencies` (e.g., `@/components/ui/button`,
  `@/lib/utils`, `@/components/smoothui/*`).
- Verify the file SHA-256 hash matches `originalFiles[].sha256` if integrity
  matters.
- Preserve original author headers, JSDoc comments, and `license` attribution.

### 4. Preserve Animations and Interactions
- Copy the original React/TSX, CSS modules, Tailwind CSS classes, shaders,
  spring configs, and event handlers verbatim.
- Do not strip `motion/react` transitions, WebGL loops, pointer listeners, or
  keyboard handlers, and never substitute static images for live animations.

### 5. Verify Compatibility with the Current Project
- Inspect `package.json`, `vite.config.ts`, `tsconfig.app.json`, and
  `src/index.css` to confirm:
  - Required npm packages and matching major versions are installed (for
    example, `@tsparticles/react@^3.0.0` for Animata's `ai-button`).
  - Path aliases (`@/*` -> `src/*`, `@registry/*` -> `registry/original/*`)
    resolve cleanly.
  - Required Tailwind v4 theme variables (`--background`, `--foreground`,
    `--border`, `--primary`, `--muted`, `--radius`) exist in `src/index.css`.
- Install any missing permissive peer dependencies via `npm install` instead of
  rewriting the original component to remove its dependencies.

### 6. Integrate the Original Implementation
- Import directly from `@registry/<source>/<slug>/...` or place an unmodified
  copy in the target project path while keeping `registry/original/` untouched.
- Provide only minimal host props required by the component's TypeScript
  signature (e.g., `tabs` for `DirectionAwareTabs`, `DynamicIslandProvider`
  for `DynamicIsland`) inside an ErrorBoundary-protected host wrapper.
- Retain original author, source URL, and license attribution alongside the
  integration.

### 7. Test the Final Component
- Run `npm run build` (`tsc -b && vite build`) to confirm strict TypeScript
  compilation and Vite bundling succeed with zero errors.
- Verify the component in `RealComponentPreviewEngine`
  (`src/components/preview/RealComponentPreviewEngine.tsx`) across:
  - Desktop, Tablet (`768px`), and Mobile (`375px`) viewports.
  - Dark and Light surface modes.
  - Hover, click, and animation replay behavior.
- Confirm no runtime errors are caught by `IsolatedPreviewBoundary`, and record
  the resulting status honestly (`Verified`, `Needs Testing`, `Reference Only`,
  or `Unavailable`).
