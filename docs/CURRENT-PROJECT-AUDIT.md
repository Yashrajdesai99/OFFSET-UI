# CURRENT-PROJECT-AUDIT.md

**Audit Date:** 2026-12-11  
**Mode:** Read-only diagnostic audit (no component generation, no UI edits).

---

## 1. Existing Application Framework and Folder Structure

- **Main Web App Framework:** React `^19.0.0`, React DOM `^19.0.0`, TypeScript `~5.7.2` (`strict: true`), Vite `^6.0.0`, Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.0`), `motion` `^12.0.0`, `lucide-react`, `class-variance-authority`, `@radix-ui/react-slot`, `react-use-measure`, `@base-ui/react`, `@tsparticles/react@^3.0.0`.
- **Isolated Preview Runner (`apps/preview-runner/`):** Standalone Vite + React app (`@universal-ui/preview-runner`) configured on `127.0.0.1:4174`, rendering components inside a separate `<iframe>` origin (`apps/preview-runner/src/PreviewApp.tsx`).
- **Modular Ingestion Packages (`packages/`):**
  - `packages/catalog-schema/index.ts` — `SourceRecord`, `InstallableComponentRecord`, `DesignReferenceRecord`.
  - `packages/import-core/index.ts` — writes `catalog/{sources,components,blocks,animations,references,original}/`, computes SHA-256 digests, detects imports/animations.
  - `packages/adapter-registry/index.ts` — `shadcn` registry importer (supports optional `Bearer ${ENV_VAR}`).
  - `packages/adapter-github/index.ts` — GitHub contents API importer with SPDX license guard.
  - `packages/adapter-npm/index.ts` — npm registry metadata & `node_modules` importer.
  - `packages/adapter-reference/index.ts` — records `DesignReferenceRecord` entries.
  - `packages/component-verifier/index.ts` — verifies SHA-256 digests, `@/` aliases, relative files, and `package.json` dependencies; writes `docs/IMPORT-STATUS.md`.
- **Legacy Ingestion Scripts (`scripts/ingest/`):** Earlier Phase 2/3 CLI (`cli.ts`, `storage.ts`, `licenseGuard.ts`, `verifyCatalog.ts`, `syncFrontendCatalog.ts`) writing into `registry/{original,catalog}/`.
- **Agent Skill (`.agents/skills/ui-library/`):** `SKILL.md` + `scripts/search-catalog.mjs`.

---

## 2. Existing Generated / Non-Original Components Still in Repo

While the active main catalog view (`src/components/unified/UnifiedCatalogView.tsx`) renders only verified original components from `src/data/ingestedCatalog.ts`, the following legacy generated/approximated files remain present on disk in `src/`:

- `src/components/showcase/LiveComponents.tsx` — Contains **31** platform-written demo approximations (`LiquidMetalDemo`, `BorderBeamDemo`, `ThinkingOrbDemo`, `AIComposerDemo`, `SpotlightBentoDemo`, `PhysicsDockDemo`, `HoloTiltDemo`, `FluidTabsDemo`, `TextScrambleDemo`, `SaaSPricingDemo`, `ToastDeckDemo`, `CanvasMeshDemo`, `SupaheroDemo`, `ConversionCTADemo`, `StudioFooterDemo`, `SignInCardDemo`, `TelemetryDashDemo`, `TestimonialQuoteDemo`, `DynamicIslandDemo`, `MorphSurfaceDemo`, `AnimatedTooltipStackDemo`, `PlaceholdersVanishDemo`, `DetentDialDemo`, `ThinkingReasoningDemo`, `ReasoningEffortDemo`, `AIToolTraceDemo`, `AgentationPinDemo`, `CommandPaletteDemo`, plus wrappers for 7 OriginKit components).
- `src/components/showcase/BestSaaSComponents.tsx` — Contains **10** platform-written SaaS section approximations (`VorfluxHeroDemo`, `BrowserUseBentoDemo`, `PolarPricingDemo`, `KernelWhyUsDemo`, `OpenTagFaqDemo`, `ClarifyLogoCloudDemo`, `AsymptoteCtaDemo`, `SlashFooterDemo`, `Auth0PasskeySignInDemo`, `EntelligenceTelemetryDemo`) modeled on marketing sites rather than imported from upstream code.
- `src/data/componentsData.ts` — `45` legacy records (`7` pointing to `src/components/originkit/*`, `38` pointing to the generated demos above).
- `src/components/CuratedThumbnails.tsx` — Miniature CSS illustrations for directory cards (`CuratedMasonryView.tsx`).

Note: `HomeView.tsx` still receives `REGISTRY_COMPONENTS` from `src/App.tsx`, though the default route (`'library'`) uses `UnifiedCatalogView` + `INGESTED_CATALOG`.

---

## 3. Current Data, APIs, Catalog, and Preview Implementation

- **Structured Catalog (`catalog/index.json`):** `15` tracked sources, `75` installable components (verbatim files in `catalog/original/`), `19` design reference records (`catalog/references/`).
- **Frontend Sync (`src/data/ingestedCatalog.ts`):** `94` entries synced from `registry/catalog/index.json` by `scripts/ingest/syncFrontendCatalog.ts`.
- **Curated External Directory (`src/data/directoryData.ts`):** `72` external design/library links (`CURATED_RESOURCES`), currently excluded from `UnifiedCatalogView` and shown only in `CuratedMasonryView` (`route === 'curated'`).
- **Preview Engine (`src/components/preview/RealComponentPreviewEngine.tsx` + `originalPreviewRegistry.tsx`):**
  - Renders `75` verbatim components via `React.lazy` from `@registry/...`.
  - Supports `Inline` (`IsolatedPreviewBoundary` + `Suspense`) and `Iframe Sandbox` (`http://127.0.0.1:4174/?id=...` served by `apps/preview-runner`).
  - Note: Currently `originalPreviewRegistry.tsx` still imports from `@registry/` (`registry/original/`) and contains manual host wrappers for components requiring props (`DynamicIsland`, `Dock`, `DirectionAwareTabs`, `ReviewsCarousel`, etc.).

---

## 4. Missing Functionality / Gaps Preventing Seamless Original Imports

1. **No `.env.local` / `.env` Loader or Token Credentials Configured:**
   - `.env`, `.env.local`, `.env.development`, and `components.json` are all absent (`False`).
   - `BREEZE_TOKEN`, `21ST_API_KEY`, `ACETERNITY_PRO_TOKEN`, `SKIPER_LICENSE_KEY`, and `ORIGINKIT_API_KEY` are all `NOT_SET`.
   - `packages/import-core/index.ts` reads `process.env` directly and does not auto-parse `.env.local` unless Node is launched with `--env-file=.env.local`.
2. **Duplicate Parallel Catalog Storage (`registry/` vs `catalog/`):**
   - `src/data/ingestedCatalog.ts` and `originalPreviewRegistry.tsx` read from `registry/`, while `packages/*` write to `catalog/`. Consolidating onto `catalog/` as the single source of truth eliminates dual-sync drift.
3. **No Duplicate Content / Slug Deduplication Across Sources:**
   - Importing the same component slug or identical SHA-256 content from both a `shadcn` registry and its upstream GitHub repo creates separate entries unless deduplication is implemented.
4. **No Recursive `registryDependencies` Auto-Installer:**
   - `packages/adapter-registry/index.ts` records `registryDependencies` in metadata, but does not automatically fetch/resolve nested `@namespace/item` or shadcn UI primitive dependencies during a single import command.
5. **No Automated Preview Registration Generator:**
   - Every newly imported component still requires adding a `React.lazy` case in `src/components/preview/originalPreviewRegistry.tsx` rather than dynamic manifest resolution for zero-required-prop components.
6. **External Asset / Peer CSS Gaps for Complex Registries:**
   - Components using external demo images, Tailwind v4 keyframes (`tw-animate-css`), or framework-specific APIs (`next/image`, custom CSS tokens) require per-source dependency & asset checks before claiming verification.
