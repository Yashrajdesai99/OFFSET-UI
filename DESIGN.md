---
name: Tessera Optical Design System
description: Refracted glass matrix and 1px optical obsidian instrument for authentic UI primitives, shaders, and agent specs.
colors:
  abyss-black: "#000000"
  obsidian-secondary: "#050908"
  obsidian-surface: "#0A1010"
  obsidian-elevated: "#11181B"
  optical-ice: "#F2F2F2"
  hud-silver: "#B4BCBE"
  hud-muted: "#828A8C"
  cobalt-pulse: "#0038FF"
  signal-crimson: "#FF3B30"
  sage-signal: "#58B88A"
  ice-sky: "#75B8FF"
  daylight-canvas: "#F2F4F7"
  daylight-ink: "#0D1117"
typography:
  display-xl:
    fontFamily: "Encode Sans, sans-serif"
    fontSize: "42px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  wordmark:
    fontFamily: "Encode Sans, sans-serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Encode Sans, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Encode Sans, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Encode Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
  micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.06em"
  micro-hud:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.59375rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary-light:
    backgroundColor: "{colors.optical-ice}"
    textColor: "{colors.abyss-black}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-cobalt:
    backgroundColor: "{colors.cobalt-pulse}"
    textColor: "{colors.optical-ice}"
    rounded: "{rounded.sm}"
    padding: "6px 14px"
  hud-control:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.optical-ice}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  specimen-card:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.optical-ice}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: Tessera

## Overview
**Creative North Star: "The Optical Instrument Grid"**

Tessera presents React primitives, WebGL shaders, and curated design references inside a high-precision optical apparatus rather than a generic SaaS marketplace. The primary canvas establishes deep nocturnal obsidian clarity (`#000000`) layered over atmospheric botanical plates and 22×10 beveled glass tiles that respond spatially and sonically to cursor motion.

Every structural boundary relies on crisp 1px architectural hairlines, bracketed monospaced telemetry labels (`[ 01 ]`, `[ EXPLORE ]`), and disciplined typography in `Encode Sans` paired with `JetBrains Mono`. Interactive components preserve their authentic upstream implementations, isolated stages, and exact licensing metadata without synthetic decoration or decorative bloat.

**Key Characteristics:**
- Dark-first Optical Obsidian canvas (`#000000`) with a high-contrast Optical Daylight alternative (`#F2F4F7`).
- Shared 1px hairline grids dividing chapters, specification tables, and taxonomy cells.
- Single restrained Electric Cobalt (`#0038FF`) active focus accent and Crimson (`#FF3B30`) live registry status dot.
- Self-hosted variable `Encode Sans` display/body copy paired with `JetBrains Mono` HUD coordinates.

## Colors
Restrained obsidian monochromes paired with high-visibility cobalt active states and single-dot live status cues.

### Primary
- **Cobalt Pulse** (`#0038FF`): Active inspector mode tabs, collection kit actions, and opt-in audio indicators in dark and light themes.
- **Optical Ice** (`#F2F2F2`): High-contrast primary button surface (`--accent-primary` in `.dark`) and crisp foreground ink on obsidian canvases.

### Secondary
- **Ice Sky** (`#75B8FF`): Subtle WebGL badge text and interactive link highlights inside dark surfaces.
- **Signal Crimson** (`#FF3B30`): Live status indicator dot on verified registry entries and destructive clear warnings.
- **Sage Signal** (`#58B88A`): Clipboard confirmation ticks and verified license state readouts.

### Neutral
- **Abyss Black** (`#000000`): Root canvas ground (`--bg-canvas` in `.dark`).
- **Obsidian Surface** (`#0A1010`): Primary card, modal, and interactive stage container ground (`--bg-surface`).
- **Optical Elevated** (`#11181B`): Hover states, active navigation tabs, and nested inspector drawers (`--bg-elevated`).
- **HUD Silver** (`#B4BCBE`): Secondary readable prose and metadata values.
- **HUD Muted** (`#828A8C`): Bracketed coordinates, file sizes, and field captions.
- **Daylight Canvas / Deep Ink** (`#F2F4F7` / `#0D1117`): Alternative high-legibility light workbench theme (`:root`).

**The Single Cobalt Rule.** Keep interactive emphasis concentrated on one Cobalt Pulse tab or CTA per view alongside neutral obsidian hairlines; never stack multi-hue purple/pink gradients across platform chrome.

## Typography
**Display / Body / Label-Mono Fonts:** Self-hosted variable `Encode Sans` (`300`–`800` weights) for crisp geometric headings and UI prose, paired with `JetBrains Mono` for bracketed HUD navigation, coordinate pins, CLI commands, and code listings.

### Hierarchy
- **Display** (`700`, `2.25rem`, line-height `1.08`, `-0.025em` tracking): Brand wordmark and specimen exhibition headlines.
- **Headline** (`600`, `1.875rem`, line-height `1.15`, `-0.02em` tracking): Below-fold section statements and explorer titles.
- **Body** (`400`, `0.875rem`, line-height `1.6`, `0em` tracking): Specimen summaries, integration guidance, and architecture documentation.
- **Label** (`500`, `0.6875rem`, line-height `1.2`, `0.08em` tracking): Bracketed HUD links, status badges, and monospaced table headers.

## Layout
Fluid max-`1440px` desktop grids (`max-w-[1440px]`) collapsing cleanly to single-column mobile (`390px`) stacks. Section divider lines span full container widths, while taxonomy and metadata tables share 1px hairline gaps (`gap-px border border-hairline bg-hairline`) so cells join without doubled borders.

## Elevation & Depth
Flat architectural layering separated by translucent glass tiles (`backdrop-blur`), cursor-tracking radial border spotlights, and 1px optical hairlines rather than muddy drop shadows.

**Shadow Vocabulary**
- `bevel-tile`: `inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.55)` — physical chamfer highlights across the interactive hero matrix tiles.
- `modal-glass`: `0 18px 42px -12px rgba(0, 0, 0, 0.85)` — floating command palette, toast notifications, and quick-inspect overlays.

**The Hairline Boundary Rule.** Prefer 1px borders (`rgba(242, 242, 242, 0.13)`) and subtle tonal steps (`#000000` -> `#0A1010` -> `#11181B`) over soft rounded shadow cards.

## Shapes
Sharp chamfered industrial radii (`2px` badges, `3px` controls/inputs, `4px` panels and modal frames) keep UI chrome aligned with technical instruments and architectural drawings. Reserve circular geometry solely for 6px live telemetry dots, audio indicators, and backdrop reticle rings.

## Components
- **Interactive Matrix Tile (`tessera-tile`)**: Chamfered translucent glass tile with pointer-wave scale feedback, subtle central index dot, and highlighted `[ + ]` callouts pinned to live React/WebGL specimens.
- **HUD Action Button (`button-cobalt` / `button-primary-light`)**: Sharp `3px`–`4px` chamfered triggers with monospace uppercase labels, zero vertical bounce, and high-contrast foreground/background pairing (`--accent-on-primary`).
- **Specimen Stage Card (`specimen-card`)**: Split or grid showcase pairing an isolated interactive canvas (`RealComponentPreviewEngine`), syntax-highlighted `CodeBlockViewer`, package-manager CLI switcher, and deterministic AI agent integration prompt.
- **Sticky Navigation Bar (`Navbar`)**: Full-width translucent header (`h-14`) housing single-line bracketed route tabs (`whitespace-nowrap`), audio toggle, Command Palette shortcut (`⌘K`), theme switch, and mobile drawer.

## Do's and Don'ts

### Do:
- **Do** use `--accent-on-primary` whenever pairing text inside `bg-[var(--accent-primary)]` so both Obsidian dark (`#F2F2F2` / `#000000`) and Daylight light (`#0038FF` / `#FFFFFF`) preserve full legibility.
- **Do** isolate original upstream React, CSS, and Three.js implementations behind error boundaries and explicit MIT/reference attribution.
- **Do** honor `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and keep opt-in Web Audio playback silent until hovered/toggled intentionally.

### Don't:
- **Don't** apply soft `16px`–`24px` bubble corners or macOS traffic-light dots to Tessera platform panels and modals.
- **Don't** re-introduce pink/lavender legacy tokens (`#FF7EB3`, `#5B5CE2`) or synthesize fake implementations in place of real inspected component source code.
- **Don't** allow top navigation bracket labels or filter selects to wrap across lines (`whitespace-nowrap shrink-0`).
