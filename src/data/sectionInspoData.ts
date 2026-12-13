import type { ReactBitsAnimId } from '../components/inspo/ReactBitsAnimationsShowcases'
import type { ReactBitsFlagshipId } from '../components/inspo/ReactBitsFlagshipShowcases'
import type { ReactBitsIndexId } from '../components/inspo/ReactBitsIndexShowcases'
import { REACT_BITS_ANIMATIONS_SPECS } from './reactBitsAnimationsData'
import { REACT_BITS_FLAGSHIP_SPECS } from './reactBitsFlagshipData'
import { REACT_BITS_INDEX_SPECS } from './reactBitsIndexData'
import { THREEUI_40_INSPO_SPECS, type ThreeUI40InspoId } from './threeUi40Catalog'

export interface InspoComponentSpec {
  id:
    | 'inspo--structure-flow'
    | 'inspo--bookshelf'
    | 'inspo--sylva-living-world'
    | 'inspo--warp-field'
    | 'inspo--woven-cloth'
    | 'inspo--ashen-press'
    | 'inspo--typography-vortex'
    | 'inspo--liquid-metal-button'
    | 'inspo--get-started-button'
    | 'inspo--shader-buttons'
    | 'inspo--spark-badge'
    | 'inspo--dust-particle-deletion'
    | 'inspo--free-icons-glass-dock'
    | 'inspo--cover-flow-3d'
    | 'inspo--logo-cluster'
    | 'inspo--frost-cloud'
    | 'inspo--glow-cloud'
    | 'inspo--skeleton-clean'
    | 'inspo--otp-input-clean'
    | 'inspo--clothing-rail-hero'
    | 'inspo--3d-card-effect'
    | 'inspo--aurora-background'
    | 'inspo--3d-galaxy-shader'
    | ReactBitsAnimId
    | ReactBitsFlagshipId
    | ReactBitsIndexId
    | ThreeUI40InspoId
  title: string
  filePath: string
  category:
    | 'Motion & Micro-Interactions'
    | 'Cursor Effects'
    | 'Shaders & WebGL'
    | 'Background Effects'
    | 'Text Animations'
    | 'Navigation'
    | '3D Carousel'
    | 'E-Commerce Hero'
    | 'Icons & Logos'
    | 'Buttons'
    | 'Cards'
    | 'AI UI'
    | '3D Visualizer'
  creatorAttribution: string
  inspiredByUrl: string
  provenanceLabel:
    | 'Own Build · Analyzed from Inspora Post'
    | 'Direct Source · Provided Implementation'
    | 'Direct Source · React Bits (Personal App Copy)'
  summary: string
  durationSpec: string
  animationTech: string
  tokens: string[]
  phases: Array<{
    window: string
    name: string
    detail: string
  }>
  codeSnippet: string
}

export const INSPIRED_COMPONENTS: InspoComponentSpec[] = [
  {
    id: 'inspo--structure-flow',
    title: 'StructureFlowCollection (ThreeUI Exact Source)',
    filePath: 'src/shaders/structure-flow/StructureFlowCollection.tsx',
    category: 'Background Effects',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 40eb5bac81e3',
    inspiredByUrl: 'https://threeui.com/source-code/structure-flow.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'A masked 15,000-particle white dome drifting across a dark field (structure-flow variant) in Three.js with vertical alpha masking and real-time speed, pointSize, and opacity tuning.',
    durationSpec: '60fps Three.js additive Points dome · CSS linear-gradient alpha mask',
    animationTech: 'Three.js (three128) + 15k Additive Points + Mask Gradient',
    tokens: [
      'variant: "structure-flow"',
      'speed: 1.00',
      'pointSize: 0.080',
      'opacity: 0.40',
      'maskStart: 0.20 · maskSolid: 0.50',
    ],
    phases: [
      {
        window: 'Geometry Init',
        name: '15,000-Particle Spherical Cap',
        detail:
          'Distributes 15,000 particles on a radius-25 spherical dome with phi mapped across [0.2, 1.0] in a Float32Array BufferGeometry.',
      },
      {
        window: 'Continuous 60fps',
        name: 'Additive Drift & Vertical Fade Mask',
        detail:
          'Rotates the dome slowly on Y and Z axes under Three.AdditiveBlending while applying maskStart/maskSolid vertical alpha masking.',
      },
      {
        window: 'Live Controls',
        name: 'Real-Time Speed, Point Size & Mask Tuning',
        detail:
          'Updates material.size, material.opacity, rotation rate, and CSS maskImage live via optionsRef without recreating the renderer.',
      },
    ],
    codeSnippet: `import { StructureFlowCollection } from "@/shaders/structure-flow/StructureFlowCollection";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <StructureFlowCollection
        variant="structure-flow"
        speed={1.00}
        pointSize={0.080}
        opacity={0.40}
        maskStart={0.20}
        maskSolid={0.50}
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--bookshelf',
    title: 'BookshelfScene — 7 Volumes (ThreeUI Exact Source)',
    filePath: 'src/shaders/bookshelf/BookshelfScene.tsx',
    category: '3D Visualizer',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source 6ef16625e670',
    inspiredByUrl: 'https://threeui.com/source-code/bookshelf.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Seven-volume Bookshelf collection (Codex, Claude Code, Cursor, Antigravity, Figma, Framer, and Xcode) in Three.js r165 with authored room, carousel shelf, foil cover artwork, book inspection, opening, and page turns.',
    durationSpec: '60fps Three.js r165 PMREM room + interactive cover opening & page-turn animations',
    animationTech: 'Three.js r165 + OrbitControls + RoomEnvironment + RectAreaLightUniformsLib',
    tokens: [
      '7 volumes (Codex..Xcode)',
      'ACESFilmicToneMapping',
      'SRGBColorSpace',
      'RoundedBoxGeometry',
      'RectAreaLight LTC',
    ],
    phases: [
      {
        window: 'Authored Room & Shelf',
        name: 'PMREM RoomEnvironment & Carousel Stage',
        detail:
          'Initializes ACESFilmicToneMapping, RectAreaLight LTC uniforms, RoundedBoxGeometry bindings, and procedural foil cover CanvasTextures across 7 volumes.',
      },
      {
        window: 'Direct Inspection',
        name: 'Hover, Select & Pull-Out Volume Camera',
        detail:
          'Raycasting highlights hovered spines and smoothly animates selected books out of the carousel shelf into front inspection.',
      },
      {
        window: 'Book Mechanics',
        name: 'Open Covers & Interactive Page Turning',
        detail:
          'Toggles hardbound book covers open and advances individual procedural pages forward and backward with OrbitControls camera orbiting.',
      },
    ],
    codeSnippet: `import { BookshelfScene } from "@/shaders/bookshelf/BookshelfScene";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <BookshelfScene />
    </div>
  );
}`,
  },
  {
    id: 'inspo--sylva-living-world',
    title: 'SylvaLivingWorldScene — Living Green (ThreeUI Exact Source)',
    filePath: 'src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx',
    category: '3D Visualizer',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 fd922291297d',
    inspiredByUrl: 'https://threeui.com/source-code/sylva-living-world.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Procedural moss-root bough world in Three.js r149 with pale flowers, ferns, drifting pollen, scan light, a landing butterfly, and four seasonal biome adaptations.',
    durationSpec: '60fps Three.js r149 procedural geometry · IntersectionObserver pause/resume',
    animationTech: 'Three.js r149 (Embedded Runtime) + Procedural CatmullRom Boughs & Flora',
    tokens: [
      'variant: "living-green"',
      'sakura-sunset',
      'maple-autumn',
      'sequoia-mist',
      'BOUGH_SEGS [200..12]',
    ],
    phases: [
      {
        window: 'Scene Isolation',
        name: 'Embedded Three.js r149 Runtime Injection',
        detail:
          'SylvaLivingWorldScene isolates the authored #scene canvas from inner-green-3d.html and injects inner-green-assets/three.min.js inline into the sandboxed document.',
      },
      {
        window: 'Continuous 60fps',
        name: 'Procedural Moss Roots, Pollen & Butterfly',
        detail:
          'Sweeps CatmullRomCurve3 branches, moss cushions, fern fronds, drifting pollen motes, volumetric scan light, and a landing butterfly.',
      },
      {
        window: 'Biome Switcher',
        name: '4 Authored Seasonal Modes',
        detail:
          'Transforms lighting, foliage shaders, and atmospheric gradients across living-green, sakura-sunset, maple-autumn, and sequoia-mist.',
      },
    ],
    codeSnippet: `import { SylvaLivingWorldScene } from "@/shaders/sylva-living-world/SylvaLivingWorldScene";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <SylvaLivingWorldScene
        variant="living-green"
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--warp-field',
    title: 'WarpFieldBackground — Streaks (ThreeUI Exact Source)',
    filePath: 'src/shaders/warp-field/WarpFieldBackground.tsx',
    category: 'Background Effects',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 bd7c486164d8',
    inspiredByUrl: 'https://threeui.com/source-code/warp-field.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'The original hero warp: 400 emerald streaks and 40 luminous tiles through deep-space FogExp2, plus Glyph Corridor, Keycaps, and Hyperspace variants.',
    durationSpec: '60fps Three.js r128 WebGL corridor · ResizeObserver + IntersectionObserver loop',
    animationTech: 'Three.js (three128) + Additive LineSegments + FogExp2',
    tokens: [
      'variant: "streaks"',
      'speed: 15.0',
      'streakOpacity: 0.60',
      'tileOpacity: 0.90',
      'fov: 75',
      'hue / sat / brightness',
    ],
    phases: [
      {
        window: 'Streak Layer',
        name: '400 Emerald Additive Streaks',
        detail:
          'Renders 400 radial BufferGeometry LineSegments in #10b981/#059669/#34d399/#ffffff streaming toward +Z and wrapping at RESET_Z.',
      },
      {
        window: 'Tile / Study Layers',
        name: '40 Luminous Tiles + Bundled Corridors',
        detail:
          'Stacks luminous tile planes or switches cleanly between Glyph Corridor (letters), Keycaps, and Hyperspace star tunnel.',
      },
      {
        window: 'Camera & Color',
        name: 'Live FOV & Optical Grading',
        detail:
          'Dynamically updates PerspectiveCamera FOV and projection matrix while grading hue, saturation, and brightness without restarting physics.',
      },
    ],
    codeSnippet: `import { WarpFieldBackground } from "@/shaders/warp-field/WarpFieldBackground";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <WarpFieldBackground
        speed={15.0}
        streakOpacity={0.60}
        tileOpacity={0.90}
        fov={75}
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--woven-cloth',
    title: 'WovenCloth (ThreeUI Exact Source)',
    filePath: 'src/shaders/woven-cloth/WovenCloth.tsx',
    category: '3D Visualizer',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 9bfd56ef7579',
    inspiredByUrl: 'https://threeui.com/source-code/woven-cloth.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'The packaged Neuform export untouched: an ivory banner with a crimson hem and the Woven Cloth wordmark printed into the weave, pinned along its top edge, plus Iridescent, Atelier, and Washi companion textiles.',
    durationSpec: '60fps Three.js r160 Verlet cloth physics · pointer wind & drag response',
    animationTech: 'Three.js r160 + Verlet Cloth Mesh + NeuformCraftEffects',
    tokens: [
      'variant: "woven-cloth"',
      'hue: 0 (-180..180)',
      'saturation: 1.00 (0..2)',
      'brightness: 1.00 (0.35..1.65)',
      '4 textile variants',
    ],
    phases: [
      {
        window: 'Canonical Neuform',
        name: 'Pinned Ivory Banner & Crimson Hem',
        detail:
          'Renders the isolated lumina-weavers-cloth.html document with embedded Canvas wordmark printed directly into the Three.js r160 weave.',
      },
      {
        window: 'Companion Studies',
        name: 'Iridescent Silk · Atelier Flag · Washi Noren',
        detail:
          'Preserves Verlet cloth constraints across four authored textile material documents.',
      },
      {
        window: 'Color Grading',
        name: 'Real-Time Hue, Saturation & Brightness',
        detail:
          'Applies clamped optical CSS color grading over the live 60fps simulation without restarting physics.',
      },
    ],
    codeSnippet: `import { WovenCloth } from "@/shaders/woven-cloth/WovenCloth";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <WovenCloth
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--ashen-press',
    title: 'AshenPress — Art Book Shelf (ThreeUI Exact Source)',
    filePath: 'src/shaders/ashen-press/AshenPress.tsx',
    category: '3D Visualizer',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 5fe2554e578a',
    inspiredByUrl: 'https://threeui.com/source-code/ashen-press.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'A tactile 3D art-book shelf with ten clothbound volumes, embedded illustrated plates, reflective oak furniture, a torn-paper detail reveal, and direct hover, select, flip, and drag interactions.',
    durationSpec: '60fps Three.js r181 WebGL scene · spring shelf & book inspect physics',
    animationTech: 'Three.js r181 + Custom GLSL + Procedural CanvasTexture Plates',
    tokens: [
      '--bg: #c6ae8e',
      '10 clothbound volumes',
      'Reflective oak shelf',
      'Torn-paper detail reveal',
      'IntersectionObserver paused/ready',
    ],
    phases: [
      {
        window: 'Boot & Plates',
        name: '10 Clothbound Volumes & Illustrated Plates',
        detail:
          'Loads embedded illustrated plates and constructs 10 individually textured Three.js r181 book meshes across reflective oak shelves.',
      },
      {
        window: 'Hover / Drag',
        name: 'Direct Spine Peek & Camera Orbit',
        detail:
          'Pointer hovering pulls volumes forward while direct drag gestures inspect spine typography and cloth grain.',
      },
      {
        window: 'Select / Flip',
        name: 'Torn-Paper Detail Reveal',
        detail:
          'Selecting a volume smoothly stages the book in front of the viewer and reveals a torn-paper editorial synopsis card.',
      },
    ],
    codeSnippet: `import { AshenPress } from "@/shaders/ashen-press/AshenPress";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <AshenPress />
    </div>
  );
}`,
  },
  {
    id: 'inspo--typography-vortex',
    title: 'TypographyVortexCanvas (ThreeUI Exact Source)',
    filePath: 'src/shaders/typography-vortex/TypographyVortexCanvas.tsx',
    category: 'Text Animations',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source 5a736cd3c1f6',
    inspiredByUrl: 'https://threeui.com/source-code/typography-vortex.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Sable’s rotating typography vortex with crisp prerendered Canvas 2D rings, drifting stray glyphs, pointer hover dissolution, particle dust, and click suction across dark and light surfaces.',
    durationSpec: '60fps Canvas 2D bitmap rings · 920ms click suction implosion',
    animationTech: 'Canvas 2D + Offscreen Prerendered Ring Bitmaps + Fragment Mono WOFF2',
    tokens: [
      'mode: "dark" | "light"',
      'speed: 1.00',
      'ringGrowth: 1.21',
      'opacity: 1.00',
      'dissolveRadius: 1.00',
      'particleAmount: 1.00',
      'suctionDuration: 920',
    ],
    phases: [
      {
        window: 'Prerender Cache',
        name: 'Crisp Bitmap Typography Rings',
        detail:
          'Renders concentric circular phrase stamps using deterministic mulberry32 wobble and speed scaling into cached offscreen bitmaps.',
      },
      {
        window: 'Pointer Move',
        name: 'Spatial Dissolution & Dust Emission',
        detail:
          'Pointer proximity dissolves nearby ring pixels onto a secondary layer while emitting swirling dust particles.',
      },
      {
        window: 'Pointer Click',
        name: '920ms Vortex Suction Impulse',
        detail:
          'Clicking triggers a configurable suctionDuration implosion pulling dust particles inward.',
      },
    ],
    codeSnippet: `import { TypographyVortexCanvas } from "@/shaders/typography-vortex/TypographyVortexCanvas";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <TypographyVortexCanvas
        mode="dark"
        speed={1.00}
        ringGrowth={1.21}
        opacity={1.00}
        dissolveRadius={1.00}
        particleAmount={1.00}
        suctionDuration={920}
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--liquid-metal-button',
    title: 'LiquidMetalButton — Play Circle (ThreeUI Exact Source)',
    filePath: 'src/shaders/liquid-metal-button/LiquidMetalButton.tsx',
    category: 'Buttons',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 76624e881a3a',
    inspiredByUrl: 'https://threeui.com/source-code/liquid-metal-button.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'A compact icon-only play control with configurable finish, diameter, outline, and accessible label powered by a multi-pass WebGL 2 liquid-chrome shader with click ripples and pointer rim lift.',
    durationSpec: '60fps multi-pass WebGL2 glow/rim/soft blur + 3-slot click ripple shader',
    animationTech: 'Raw WebGL 2 + DOM/CSS + postMessage Config Bridge',
    tokens: [
      'variant: "play"',
      'rendering: "colored"',
      'diameter: 88',
      'strokeWidth: 3.0',
      'text: "Play"',
    ],
    phases: [
      {
        window: 'Circular Play Adapter',
        name: 'Play Icon SVG & Configurable Ring Outline',
        detail:
          'Patches --bw: var(--h) and playStrokeWidth DPR scaling into liquid-metal-button.html while forwarding diameter (72–160px), strokeWidth (1–8px), finish, and aria-label via postMessage.',
      },
      {
        window: 'WebGL 2 Shader Pass',
        name: 'Chromatic Dispersion & Multi-Pass Bloom',
        detail:
          'Renders the liquid-chrome outline across soft, rim, and glow offscreen framebuffers driven by pointer velocity (uPtr) and click ripples (uRip[3]).',
      },
      {
        window: 'Variant Support',
        name: 'Play Circle · Circle (+) · Sign Up Pill',
        detail:
          'Supports play, circle, and pill shapes alongside colored or monotone rendering with IntersectionObserver pausing.',
      },
    ],
    codeSnippet: `import { LiquidMetalButton } from "@/shaders/liquid-metal-button/LiquidMetalButton";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <LiquidMetalButton
        variant="play"
        rendering="colored"
        diameter={88}
        strokeWidth={3.0}
        text="Play"
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--get-started-button',
    title: 'GetStartedButton — Liquid Chrome (ThreeUI Exact Source)',
    filePath: 'src/shaders/get-started-button/GetStartedButton.tsx',
    category: 'Buttons',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 b1dcac0a1e4c',
    inspiredByUrl: 'https://threeui.com/source-code/get-started-button.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'A tactile liquid-chrome Sign Up control with a refractive spectral ring, crystal center, floating particles, and pointer-drawn WebGL2 light scratches with embedded Geist Mono.',
    durationSpec: '60fps WebGL2 offscreen FBO scratch-map + multi-program shader pass',
    animationTech: 'WebGL 2 FBO + 4 GLSL Programs + DOM/CSS + Embedded Geist Mono',
    tokens: [
      '--bg: #222225',
      'uScratch FBO fade: 1.25/255',
      'alpha + premultipliedAlpha',
      'IntersectionObserver paused/ready',
    ],
    phases: [
      {
        window: 'FBO Pass',
        name: 'Offscreen Scratch Texture & Fading Stroke Decay',
        detail:
          'fadeP attenuates prior pointer scratches by 1.25/255 per frame while lineP draws crisp pointermove strokes into the scratch framebuffer.',
      },
      {
        window: 'Face & Particles',
        name: 'Refractive Chrome Face & Floating Motes',
        detail:
          'face shader samples uScratch height differences for directional upper/lower groove lighting while pts draws drifting spectral particles.',
      },
      {
        window: 'Lifecycle Guard',
        name: 'IntersectionObserver + Page Visibility Pause',
        detail:
          'Unmounts and resets ready state whenever scrolled out of view or when document.hidden becomes true.',
      },
    ],
    codeSnippet: `import { GetStartedButton } from "@/shaders/get-started-button/GetStartedButton";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <GetStartedButton />
    </div>
  );
}`,
  },
  {
    id: 'inspo--shader-buttons',
    title: 'ShaderButtons — Star Portal (ThreeUI Exact Source)',
    filePath: 'src/shaders/shader-buttons/ShaderButtons.tsx',
    category: 'Buttons',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 6f56c4f91814',
    inspiredByUrl: 'https://threeui.com/source-code/star-portal.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Two drifting Canvas 2D star fields with an authored holographic pill button. Runs verbatim via ThreeUI’s NeuformIsolatedEffects srcDoc isolator and ShaderButtons variant switcher.',
    durationSpec: 'Continuous Canvas 2D starfield drift + holographic border specular sweep',
    animationTech: 'Raw WebGL + WebGL2 + Canvas 2D + CSS + postMessage Hover Bridge',
    tokens: [
      'variant: "star-portal"',
      'mode: "dark" | "light"',
      'hue: 0 (-180..180)',
      'saturation: 1.00 (0..2)',
      'brightness: 1.00 (0.35..1.65)',
    ],
    phases: [
      {
        window: 'Isolation Stage',
        name: 'Dual Starfield & Holographic Pill Isolation',
        detail:
          'NeuformIsolatedEffects isolates #ambient-starfield, #portal-stars, and .holo-btn into a dedicated sandboxed document.',
      },
      {
        window: 'Continuous 60fps',
        name: 'Parallax Star Portal & Holographic Surface',
        detail:
          'Renders layered drifting starfields behind an interactive pill CTA with CSS color controls (mode, hue, saturation, brightness).',
      },
      {
        window: 'Bundled Variants',
        name: 'Star Portal + 9 Bundled Shader Studies',
        detail:
          'Switch seamlessly between star-portal, ignition-button, induction-button, plasma-button, tactile-button, thinking-button, raking-light-pill, and SelectedButtonStudies.',
      },
    ],
    codeSnippet: `import { ShaderButtons } from "@/shaders/shader-buttons/ShaderButtons";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <ShaderButtons
        mode="dark"
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--spark-badge',
    title: 'SparkBadge (ThreeUI Exact Source)',
    filePath: 'src/shaders/spark-badge/SparkBadge.tsx',
    category: 'Shaders & WebGL',
    creatorAttribution: 'ThreeUI (@designcodeio/threeui) · Source SHA-256 a8eefdee0d87',
    inspiredByUrl: 'https://threeui.com/source-code/spark-badge.json',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'The original Codex credential assembled from luminous rain and curl-noise embers. Runs the verbatim ThreeUI Canvas 2D simulation in sandboxed iframe isolation with IntersectionObserver lifecycle management and live postMessage controls.',
    durationSpec: '60fps Canvas 2D curl-noise + rain simulation · 180ms iframe reveal',
    animationTech: 'Canvas 2D Curl-Noise + Rain + postMessage Controls',
    tokens: [
      'variant: "badge"',
      'speed: 1.00',
      'particleAmount: 1.00',
      'rainAmount: 1.00',
      'turbulence: 1.00',
      'spread: 1.00',
    ],
    phases: [
      {
        window: 'Boot / Mask',
        name: 'Procedural Glyph & Lanyard Mask Build',
        detail:
          'Precomputes tileable 256×256 dual-octave curl noise potential fields and carves the Codex credential badge, clip, ribbon, or device silhouette mask.',
      },
      {
        window: 'Continuous 60fps',
        name: 'Luminous Rain & Curl-Noise Embers',
        detail:
          'Streams rain streaks toward the lower puddle waterline while spawning edge-pinned and free-drifting ember strands advected by spatial curl noise.',
      },
      {
        window: 'postMessage Bridge',
        name: 'Live Uniform Control Synchronization',
        detail:
          'SparkBadge posts clamped speed, particleAmount, rainAmount, turbulence, and spread values into the sandboxed Canvas 2D runtime on every prop change.',
      },
    ],
    codeSnippet: `import { SparkBadge } from "@/shaders/spark-badge/SparkBadge";
import "@/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <SparkBadge
        variant="badge"
        speed={1.00}
        particleAmount={1.00}
        rainAmount={1.00}
        turbulence={1.00}
        spread={1.00}
      />
    </div>
  );
}`,
  },
  {
    id: 'inspo--dust-particle-deletion',
    title: 'Dust Particle Deletion',
    filePath: 'src/components/inspo/DustParticleDeletion.tsx',
    category: 'Motion & Micro-Interactions',
    creatorAttribution: 'Concept by Irakli Lolashvili (@Irakkkl) · Rebuilt in WebGL2 GLSL',
    inspiredByUrl: 'https://www.inspora.design/posts/dust-particle-deletion',
    provenanceLabel: 'Own Build · Analyzed from Inspora Post',
    summary:
      'Interactive 60fps dual-pass WebGL GLSL photo-card generation and 72,000+ GPU gl.POINTS dust disintegration component analyzed from the 10s Inspora concept video—complete with fragment-shader aurora glow, directional chromatic blur reveal, 4 frosted hover controls, and silky left-to-right curl-noise vertex advection.',
    durationSpec: '0.0s–10.0s full sequence (3.4s aurora · 1.35s chromatic blur · ~2.85s GPU dust)',
    animationTech: 'WebGL2 GLSL Shaders + 72k GPU gl.POINTS',
    tokens: [
      '#121212 dot stage',
      '#1E1E1E card',
      '#F5C56B gold',
      '#E878A8 pink',
      '#9B6EE3 purple',
      '#4CC3D9 cyan',
      '20px card radius',
    ],
    phases: [
      {
        window: '0.0s – 3.4s',
        name: 'Aurora Processing & Generating Ring',
        detail:
          '3px clockwise white SVG stroke with tabular-nums counter (0% → 71% "Processing...", 72% → 100% "Generating..."), diagonal aurora gradient sweep, and 1.5px twinkling sparkles.',
      },
      {
        window: '3.4s – 4.75s',
        name: 'Chromatic Blur-to-Sharp Reveal',
        detail:
          'Procedural overcast portrait fades in behind a soft chromatic veil clearing with cubic-out ease into crisp film grain.',
      },
      {
        window: 'Ready / Hover',
        name: '4 Frosted Glass Action Controls',
        detail:
          'Right-center stack of 40px translucent buttons (Heart, Regenerate, Download, Trash). Hovering Trash activates solid fill + soft outer glow.',
      },
      {
        window: 'On Delete Click (~2.4s)',
        name: 'Pixel-Sampled Left-to-Right Dust Scatter',
        detail:
          '120ms frame ripple -> organic FBM-noise wavefront sweeps left-to-right releasing exact sampled RGBA micro-grains (1.15–2.3px) upward and slightly leftward with curl turbulence.',
      },
    ],
    codeSnippet: `import { DustParticleDeletion } from '@/components/inspo/DustParticleDeletion'

export function Example() {
  return (
    <DustParticleDeletion
      autoPlayLoop={true}
      onLikeChange={(liked) => console.log('liked:', liked)}
      onDeleted={() => console.log('dust scatter completed')}
    />
  )
}`,
  },
  {
    id: 'inspo--free-icons-glass-dock',
    title: 'Free Icons — Liquid Glass Nav Pill',
    filePath: 'src/components/inspo/FreeIconsGlassDock.tsx',
    category: 'Navigation',
    creatorAttribution: 'Concept by Zafar Ismatullaev (@zafarlab) · Rebuilt in WebGL2 GLSL',
    inspiredByUrl: 'https://www.inspora.design/posts/free-icons',
    provenanceLabel: 'Own Build · Analyzed from Inspora Post',
    summary:
      'Interactive 60fps WebGL2 liquid-glass navigation dock over a 9x11 (99-icon) radial spotlight atlas. Features cylindrical lens UV refraction & frosted glass blur, rotating 11x11 dotted halftone matrices, spring capsule tilt (-2.4deg to +2.4deg), 5 fill-morphing SVG icons, and an optional 6.0s teardrop comet auto-loop.',
    durationSpec: '6.0s seamless loop (Home #A99DF9 -> Compass #38A9FF -> Heart #FF7A85 -> Bell #FFB81C -> Profile #3FD5AE)',
    animationTech: 'WebGL2 Lens Refraction + Radial Halftone GLSL + Spring Physics',
    tokens: [
      '#0B0B0D canvas',
      '#222226 idle icon',
      '#A99DF9 lavender',
      '#38A9FF sky blue',
      '#FF7A85 coral',
      '#FFB81C amber',
      '#3FD5AE turquoise',
      '9999px capsule',
    ],
    phases: [
      {
        window: '0.00s – 1.40s',
        name: 'Approach & Home Active (Lavender)',
        detail:
          'Comet cursor arcs to slot 0 while Home morphs from #E8E8EC outline to solid #A99DF9 fill, pill springs to -2.4deg tilt, and the dotted halftone matrix illuminates surrounding grid icons.',
      },
      {
        window: '1.40s – 2.85s',
        name: 'Compass Active (Sky Blue Cutout)',
        detail:
          'Compass outer circle fills solid #38A9FF with a dark negative-space diamond cutout, tilting the capsule to -1.0deg before resetting into the upward arc toward Heart.',
      },
      {
        window: '2.85s – 4.45s',
        name: 'Heart Active (Coral Level Settle)',
        detail:
          'Capsule springs smoothly back to 0deg level as Heart fills solid #FF7A85 and the center radial dot cluster pulses softly inside the frosted pill.',
      },
      {
        window: '4.45s – 6.00s',
        name: 'Bell (Amber) -> Profile (Turquoise) & Reset',
        detail:
          'Pill tilts +1.0deg for Amber Bell (#FFB81C), +2.4deg for Turquoise Profile (#3FD5AE), then lifts and resets back to outline & loop origin with zero jump.',
      },
    ],
    codeSnippet: `import { FreeIconsGlassDock } from '@/components/inspo/FreeIconsGlassDock'

export function Example() {
  return <FreeIconsGlassDock autoPlayLoop={true} />
}`,
  },
  {
    id: 'inspo--cover-flow-3d',
    title: 'Cover Flow — 3D Spring Carousel',
    filePath: 'src/components/inspo/CoverFlow.tsx',
    category: '3D Carousel',
    creatorAttribution: 'Original Self-Contained Implementation (CoverFlow.tsx) · Zero Dependencies',
    inspiredByUrl: 'https://www.apple.com/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Self-contained 3D Cover Flow carousel driven by an off-React spring solver (k = 190, c = 0.92 critical damping). Supports pointer drag/flick with rubber-banding, horizontal trackpad scrubbing, arrow keys, Web Audio mechanical tick synthesis, mirror floor reflection mask, and React 19 hoisted styles.',
    durationSpec: 'Continuous off-React spring simulation (k=190, 0.92 critical damping · 420ms caption settle)',
    animationTech: 'CSS 3D preserve-3d + Spring RAF Solver + Web Audio Tick',
    tokens: [
      'perspective: 1000px',
      'rotateY(±50deg)',
      '12px card radius',
      'k=190 spring',
      'cubic-bezier(0.22,1,0.36,1)',
      'CSS mask reflection',
    ],
    phases: [
      {
        window: 'Pointer / Flick',
        name: '1:1 Scrubbing & Velocity Snap',
        detail:
          'Tracks pointer velocity samples across up to 6 frames, applies 0.3x rubber-band resistance past bounds, and flings via spring velocity with auto-advance on quick flicks.',
      },
      {
        window: 'Spring Settle',
        name: 'Underdamped 3D Transform Solver',
        detail:
          'Computes per-card translate3d, rotateY, zIndex, --ui-cf-t dim/sheen, and --ui-cf-d media parallax outside React state, triggering React only when the front index changes.',
      },
      {
        window: 'Caption & Ticks',
        name: 'Directional Blur Rise & Web Audio Tick',
        detail:
          'Animates title/subtitle along travel direction (420ms ease-out blur fade) while an optional triangle oscillator synthesizes soft mechanical clicks on cover change.',
      },
      {
        window: 'Trackpad & A11y',
        name: 'Horizontal Wheel + Keyboard Controls',
        detail:
          'Intercepts horizontal/Shift-wheel deltaX with 110ms momentum snap, supports ArrowLeft/Right/Home/End/Enter, and honors prefers-reduced-motion.',
      },
    ],
    codeSnippet: `import { CoverFlow } from '@/components/inspo/CoverFlow'

export function Example() {
  return (
    <CoverFlow
      items={[
        { id: 1, title: 'Solaris 01', subtitle: '2026', image: '/cover-1.jpg' },
        { id: 2, title: 'Azure Depth', subtitle: 'Vol. 2', image: '/cover-2.jpg' },
      ]}
      angle={50}
      reflection={true}
      sound={true}
    />
  )
}`,
  },
  {
    id: 'inspo--logo-cluster',
    title: 'Logo Cluster — Orbiting Bubble Marks',
    filePath: 'src/components/inspo/LogoCluster.tsx',
    category: 'Icons & Logos',
    creatorAttribution: 'Original Self-Contained Implementation (LogoCluster.tsx · affectUI + Simple Icons CC0)',
    inspiredByUrl: 'https://affectui.com/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Self-contained container-query SVG logo orbit cluster. Enters via IntersectionObserver: central affectUI disc scales in first (420ms spring), 7 Simple Icons bubbles bounce radially out in sequence (+45ms stagger), then orbit clockwise over a 48s loop while counter-rotating to remain upright.',
    durationSpec: '420ms center pop · 520ms bubble overshoot · 48s continuous clockwise orbit',
    animationTech: 'CSS Container Queries (cqw) + Keyframe Counter-Rotation + IntersectionObserver',
    tokens: [
      '100cqw / 320 grid',
      '132u center disc',
      '48s linear orbit',
      'cubic-bezier(0.34,1.56,0.64,1)',
      'Simple Icons CC0',
      'Light & Dark tokens',
    ],
    phases: [
      {
        window: '0.00s – 0.42s',
        name: 'Center Disc Pop-In',
        detail:
          'IntersectionObserver (threshold 0.35) triggers data-shown so the central 132u affectUI disc scales from 0.6 to 1.0 with back-out overshoot.',
      },
      {
        window: '0.18s – 0.97s',
        name: 'Staggered Bubble Emergence',
        detail:
          'Seven mixed-size circular badges (Notion, Spotify, Stripe, Google Calendar, Linear, GitHub, Figma) bounce outward sequentially (+45ms stagger).',
      },
      {
        window: '0.80s+", loop 48s',
        name: 'Clockwise Orbit + Upright Counter-Spin',
        detail:
          'Orbit wrapper rotates 360deg clockwise every 48s while each logo face spins counter-clockwise at the exact same rate, pausing cleanly when offscreen.',
      },
      {
        window: 'Hover / A11y',
        name: 'Tactile Lift & Reduced Motion',
        detail:
          'Hovering any badge scales it to 1.12x with soft elevation shadow; prefers-reduced-motion locks all bubbles immediately in final positions.',
      },
    ],
    codeSnippet: `import { LogoCluster } from '@/components/inspo/LogoCluster'

export function Example() {
  return <LogoCluster label="Connected tools orbiting affectUI" />
}`,
  },
  {
    id: 'inspo--frost-cloud',
    title: 'Frost Cloud — Interactive Gooey SVG',
    filePath: 'src/components/inspo/FrostCloud.tsx',
    category: 'Motion & Micro-Interactions',
    creatorAttribution: 'Original Self-Contained Implementation (FrostCloud.tsx) · Zero Dependencies',
    inspiredByUrl: 'https://affectui.com/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Self-contained frosted SVG cloud illustration melted via a gooey feColorMatrix filter with cutout eyes, spring-driven pointer gaze tracking, idle random glances and blinks, and a squishy click bounce with wink.',
    durationSpec: 'Continuous spring RAF solver (gaze k=70, c=13 · squish k=220, c=9 · blink 160ms)',
    animationTech: 'SVG Goo Filter + Spring RAF Solver + IntersectionObserver',
    tokens: [
      '240x240 viewBox',
      'feColorMatrix goo',
      '#2475ea / #4ac8f5 blue',
      '#e94135 / #fa9842 orange',
      'gaze k=70 spring',
      'squish k=220 spring',
    ],
    phases: [
      {
        window: 'Idle Loop',
        name: 'Float, Breathe & Random Glances',
        detail:
          'Floats ±5px on a 1.1 rad/s sine wave with subtle squash-breath scaling, shifts idle glances every 1.4–3.6s, and blinks every 2.4–5.4s (25% double-blink chance).',
      },
      {
        window: 'Pointer Move',
        name: 'Spring Gaze Tracking & Parallax',
        detail:
          'Eyes track pointer offsets on a soft spring (k=70, c=13) while the cloud body shifts/tilts subtly and the top shine slides in counter-parallax.',
      },
      {
        window: 'Pointer Down',
        name: 'Squishy Bounce & Wink',
        detail:
          'Clicking applies a 0.9 squish impulse on a bouncy spring (k=220, c=9) and triggers a 340ms right-eye wink.',
      },
      {
        window: 'Visibility / A11y',
        name: 'Offscreen Pause & Reduced Motion',
        detail:
          'Pauses RAF completely when offscreen via IntersectionObserver and keeps still under prefers-reduced-motion (allowing click winks for 1.2s).',
      },
    ],
    codeSnippet: `import { FrostCloud } from '@/components/inspo/FrostCloud'

export function Example() {
  return <FrostCloud color="blue" background={true} followPointer={true} />
}`,
  },
  {
    id: 'inspo--glow-cloud',
    title: 'Glow Cloud — Luminous Rim SVG',
    filePath: 'src/components/inspo/GlowCloud.tsx',
    category: 'Motion & Micro-Interactions',
    creatorAttribution: 'Original Self-Contained Implementation (GlowCloud.tsx) · Zero Dependencies',
    inspiredByUrl: 'https://affectui.com/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Self-contained glowing colored SVG cloud with a luminous white rim gradient reaching inward at the top, inner-shaded glowing eyes, spring pointer gaze tracking, idle glances and blinks, and click squish bounce with wink.',
    durationSpec: 'Continuous spring RAF solver (gaze k=70, c=13 · squish k=220, c=9 · blink 160ms)',
    animationTech: 'SVG Goo Filter + Radial Glow Body + Spring RAF Solver',
    tokens: [
      '240x240 viewBox',
      'feColorMatrix goo',
      '#f45434 / #ffb175 body',
      '#06a3ff / #58cdff blue',
      'gaze k=70 spring',
      'squish k=220 spring',
    ],
    phases: [
      {
        window: 'Idle Loop',
        name: 'Float, Breathe & Random Glances',
        detail:
          'Floats ±5px with subtle breathing squash, triggers idle glances every 1.4–3.6s, and blinks every 2.4–5.4s.',
      },
      {
        window: 'Pointer Move',
        name: 'Spring Gaze Tracking & Shine Counter-Parallax',
        detail:
          'Tracks pointer offsets smoothly on a soft spring (k=70, c=13) while shifting the body, cutout-lit eyes, and top shine.',
      },
      {
        window: 'Pointer Down',
        name: 'Squishy Bounce & Wink',
        detail:
          'Clicking triggers a 0.9 squish impulse (k=220, c=9) and a 340ms right-eye wink.',
      },
      {
        window: 'Visibility / A11y',
        name: 'Offscreen Pause & Reduced Motion',
        detail:
          'Suspends RAF offscreen via IntersectionObserver and honors prefers-reduced-motion.',
      },
    ],
    codeSnippet: `import { GlowCloud } from '@/components/inspo/GlowCloud'

export function Example() {
  return <GlowCloud color="orange" background={true} followPointer={true} />
}`,
  },
  {
    id: 'inspo--skeleton-clean',
    title: 'Skeleton & Loading — Synchronized Sheen',
    filePath: 'src/components/inspo/SkeletonClean.tsx',
    category: 'Cards',
    creatorAttribution: 'Original Self-Contained Implementation (SkeletonClean.tsx) · Zero Dependencies',
    inspiredByUrl: 'https://affectui.com/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Self-contained Skeleton and Loading primitives with synchronized 1.6s sheen sweep across every placeholder, 1lh line-height preservation to eliminate CLS when data lands, and a 150ms delayed fade-in on Loading with role="status" and aria-busy="true".',
    durationSpec: '150ms anti-flash delay · 300ms fade-in · 1.6s synchronized sheen sweep',
    animationTech: 'CSS Keyframes + 1lh Line-Box Sizing + Accessible Loading Wrapper',
    tokens: [
      '1.6s sheen sweep',
      '150ms anti-flash',
      '1lh line box',
      '6px radius',
      'aria-busy="true"',
      'Light & Dark tokens',
    ],
    phases: [
      {
        window: '0ms – 150ms',
        name: 'Anti-Flash Delay Gate',
        detail:
          'Loading wrapper holds opacity: 0 for 150ms so sub-150ms cached loads never flash skeleton placeholders.',
      },
      {
        window: '150ms – 450ms',
        name: 'Smooth Status Fade-In',
        detail:
          'Fades the entire Loading region in over 300ms while announcing role="status" and aria-busy="true" to assistive tech.',
      },
      {
        window: 'Loop 1.6s',
        name: 'Lockstep Sheen Sweep',
        detail:
          'Shared ::after gradient sweep translates -100% -> +100% in sync across every Skeleton cell.',
      },
      {
        window: 'Data Ready',
        name: 'Zero-CLS Line Height Match',
        detail:
          'line={true | length} centers the shape inside an exact text-line box so rows never jump when real text replaces placeholders.',
      },
    ],
    codeSnippet: `import { Loading, Skeleton } from '@/components/inspo/SkeletonClean'

export function Example() {
  return (
    <Loading label="Loading profile">
      <Skeleton width={44} height={44} radius="50%" />
      <Skeleton width={180} height={12} line="20px" />
    </Loading>
  )
}`,
  },
  {
    id: 'inspo--otp-input-clean',
    title: 'OTP Input (Clean) — Gliding Ring & Verified Morph',
    filePath: 'src/components/inspo/OtpInputClean.tsx',
    category: 'Buttons',
    creatorAttribution: 'Original Self-Contained Implementation (OtpInputClean.tsx) · Zero Dependencies',
    inspiredByUrl: 'https://affectui.com/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Self-contained verification code field backed by a single native input (SMS autofill, paste, keyboard nav) with a gliding focus outline, blinking caret, staggered digit pop-in, verifying shimmer, shake-and-clear error flow, Verified chip fold morph, and resend countdown.',
    durationSpec: '260ms gliding ring · 45ms paste stagger · 420ms error shake · 560ms Verified check',
    animationTech: 'Native Input Overlay + Web Animations Shake + CSS Morph Transitions',
    tokens: [
      '40px box · 8px gap',
      '0.5px hairline shadow',
      '260ms focus ring glide',
      '420ms WAAPI shake',
      'Light & Dark tokens',
      'one-time-code',
    ],
    phases: [
      {
        window: 'Type / Paste',
        name: 'Gliding Focus Ring & Staggered Digit Pop',
        detail:
          'Single native <input autoComplete="one-time-code"> drives focus ring glide (260ms) and staggered 45ms digit pop-in.',
      },
      {
        window: 'Verifying',
        name: 'Sequential Cell Shimmer',
        detail:
          'Each cell receives a 70ms staggered shine sweep (1.3s loop) while locking input safely.',
      },
      {
        window: 'Error (700ms–980ms)',
        name: 'Calm Shake, Error Slide & Clear',
        detail:
          'Triggers a 420ms Web Animations horizontal shake, slides in helper text, then fades out wrong digits.',
      },
      {
        window: 'Success',
        name: 'Fold-to-Verified Pill Morph',
        detail:
          'All cells collapse toward center and morph into a softly tinted Verified chip with an animated SVG checkmark stroke.',
      },
    ],
    codeSnippet: `import { OtpInput } from '@/components/inspo/OtpInputClean'

export function Example() {
  return (
    <OtpInput
      length={6}
      separator={true}
      onComplete={(code) => console.log('completed:', code)}
      onResend={() => console.log('resend')}
    />
  )
}`,
  },
  {
    id: 'inspo--clothing-rail-hero',
    title: 'Clothing Rail Hero — 3D Garment Physics',
    filePath: 'src/components/inspo/ClothingRailHero.tsx',
    category: 'E-Commerce Hero',
    creatorAttribution: 'Original Self-Contained Implementation (ClothingRailHero.tsx) · Zero Dependencies',
    inspiredByUrl: 'https://21st.dev/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Interactive 3D clothing rail with spring-physics hanger sliding, pairwise collision separation, pendulum swing & hang-tag lag, Lambert 3D lighting, FLIP lift-to-detail portal modal with front/back drag flip, automatic narrow-viewport carousel mode, and built-in SVG garment fallbacks.',
    durationSpec: '130Hz/150Hz coupled spring RAF solver · 680ms FLIP modal lift · 2600ms autoplay',
    animationTech: 'Coupled Spring Physics + CSS 3D rotateY + FLIP Portal Detail',
    tokens: [
      'REST -70deg',
      'perspective 1100px',
      '130N/m rail spring',
      '150N/m turn spring',
      'wood / matte hangers',
      '6 SVG garment kinds',
    ],
    phases: [
      {
        window: 'Brush / Hover',
        name: 'Turn-to-Front & Neighbor Impulse',
        detail:
          'Hovering or selecting a garment turns it smoothly from -70deg side profile to 0deg front while imparting gentle pendulum impulses to neighbors.',
      },
      {
        window: 'Pointer Drag',
        name: '1:1 Hanger Sliding & Collision Solver',
        detail:
          'Sliding any garment along the chrome bar pushes adjacent hangers with 2-pass overlap resolution, drape skew lag, and swinging price tags.',
      },
      {
        window: 'Click / Enter',
        name: 'FLIP Lift-to-Detail Modal',
        detail:
          'Lifts the selected garment out of the rail via WAAPI FLIP arc into a fullscreen portal where visitors can drag or toggle between Front and Back.',
      },
      {
        window: 'Narrow Width',
        name: 'Responsive Touch Carousel Mode',
        detail:
          'Automatically switches to swipeable carousel mode with dot indicators when container width drops below the rail fit threshold.',
      },
    ],
    codeSnippet: `import ClothingRailHero from '@/components/inspo/ClothingRailHero'

export function Example({ items }) {
  return (
    <ClothingRailHero
      items={items}
      eyebrow="New season · Ten pieces on the rail"
      heading="A clothing rail you can handle, right on the page."
      autoplay={true}
    />
  )
}`,
  },
  {
    id: 'inspo--3d-card-effect',
    title: '3D Card Hover Tilt Effect',
    filePath: 'src/components/ui/3d-card.tsx',
    category: 'Cards',
    creatorAttribution: 'Aceternity UI · Manu Arora (@mannupaaji) · Official Registry',
    inspiredByUrl: 'https://ui.aceternity.com/components/3d-card-effect',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Perspective 3D tilt card from Aceternity UI where moving the cursor across CardContainer rotates the card on X/Y axes while CardItem layers elevate along distinct translateZ depths (20px, 50px, 60px, 100px) in preserve-3d space.',
    durationSpec: '200ms linear CSS transform transition · 1000px perspective · mouse-tracked rotateX/Y',
    animationTech: 'CSS 3D Perspective + preserve-3d + Context Hover Depth',
    tokens: [
      'perspective: 1000px',
      'transformStyle: preserve-3d',
      'translateZ 20 / 50 / 60 / 100',
      'duration-200 ease-linear',
      'rotateX/Y (/25 sensitivity)',
    ],
    phases: [
      {
        window: 'Mouse Enter',
        name: 'Layer Z-Elevation',
        detail:
          'MouseEnterContext toggles active state so each CardItem smoothly translates along its configured translateZ depth.',
      },
      {
        window: 'Mouse Move',
        name: 'Pointer Tilt Tracking',
        detail:
          'Computes cursor offset from container center divided by 25 to apply real-time rotateY(x) rotateX(y) transforms.',
      },
      {
        window: 'Mouse Leave',
        name: 'Reset to Neutral Plane',
        detail:
          'Returns container rotation to 0deg and collapses all CardItem layers back to translateZ(0px).',
      },
    ],
    codeSnippet: `"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

export function ThreeDCardDemo() {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
        <CardItem translateZ="50" className="text-xl font-bold text-neutral-600 dark:text-white">
          Make things float in air
        </CardItem>
        <CardItem as="p" translateZ="60" className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
          Hover over this card to unleash the power of CSS perspective
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop" className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl" alt="thumbnail" />
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}`,
  },
  {
    id: 'inspo--aurora-background',
    title: 'Aurora Background',
    filePath: 'src/components/ui/aurora-background.tsx',
    category: 'Motion & Micro-Interactions',
    creatorAttribution: 'Aceternity UI · Manu Arora (@mannupaaji) · Official Registry',
    inspiredByUrl: 'https://ui.aceternity.com/components/aurora-background',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Animated northern-lights CSS gradient backdrop from Aceternity UI using layered repeating-linear-gradients, mix-blend-difference, 60s linear infinite background-position animation, radial mask falloff, and a motion/react whileInView hero reveal.',
    durationSpec: '60s linear infinite aurora sweep · 800ms easeInOut content reveal (300ms delay)',
    animationTech: 'CSS @keyframes aurora + mix-blend-difference + motion/react',
    tokens: [
      'aurora 60s linear infinite',
      'blur-[10px] mix-blend-difference',
      'radial-gradient ellipse_at_100%_0%',
      'initial y:40 opacity:0',
      'duration: 0.8s delay: 0.3s',
    ],
    phases: [
      {
        window: 'Continuous 0–60s',
        name: 'Aurora Gradient Drift',
        detail:
          'Pseudo-element animates background-position from 50% 50% to 350% 50% with mix-blend-difference over a 10px blurred repeating-linear-gradient.',
      },
      {
        window: '0.3s–1.1s InView',
        name: 'Hero Content Reveal',
        detail:
          'motion.div animates opacity 0 -> 1 and y 40px -> 0px with easeInOut when scrolled into view.',
      },
    ],
    codeSnippet: `"use client";

import { motion } from "motion/react";
import React from "react";
import { AuroraBackground } from "../ui/aurora-background";

export function AuroraBackgroundDemo() {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="relative flex flex-col gap-4 items-center justify-center px-4"
      >
        <div className="text-3xl md:text-7xl font-bold dark:text-white text-center">
          Background lights are cool you know.
        </div>
        <div className="font-extralight text-base md:text-4xl dark:text-neutral-200 py-4">
          And this, is chemical burn.
        </div>
        <button className="bg-black dark:bg-white rounded-full w-fit text-white dark:text-black px-4 py-2">
          Debug now
        </button>
      </motion.div>
    </AuroraBackground>
  );
}`,
  },
  {
    id: 'inspo--3d-galaxy-shader',
    title: 'Component Galaxy 3D — R3F + GLSL Shader',
    filePath: 'src/components/3d/ComponentGalaxy3D.tsx',
    category: '3D Visualizer',
    creatorAttribution: 'Universal UI Studio · Three.js + React Three Fiber + Custom GLSL',
    inspiredByUrl: 'https://threejs.org/',
    provenanceLabel: 'Direct Source · Provided Implementation',
    summary:
      'Interactive React Three Fiber + Drei 3D ecosystem network featuring a custom GLSL Fresnel vertex-displaced icosahedron core, 900 instanced orbiting particles in a single draw call (InstancedMesh), and damped OrbitControls.',
    durationSpec: '60fps GPU InstancedMesh + damped OrbitControls + procedural GLSL Fresnel shader',
    animationTech: 'React Three Fiber + Three.js ShaderMaterial + InstancedMesh',
    tokens: [
      'InstancedMesh (900)',
      'THREE.ShaderMaterial',
      'Fresnel glow + vertex wave',
      'OrbitControls enableDamping',
      'dpr [1, 1.5]',
    ],
    phases: [
      {
        window: 'Vertex Shader',
        name: 'Harmonic Surface Wave',
        detail:
          'Displaces icosahedron vertices along surface normals using sin/cos time harmonics at 60fps on the GPU.',
      },
      {
        window: 'Fragment Shader',
        name: 'Fresnel Edge & Scanlines',
        detail:
          'Computes view-angle Fresnel falloff blended with subtle animated scanlines tuned to #0055FF.',
      },
      {
        window: 'Interactive Nodes',
        name: 'Orbit & Click Ecosystem Graph',
        detail:
          'Six orbital registry spheres connected with Drei Lines allow orbit dragging, zoom, and interactive registry selection.',
      },
    ],
    codeSnippet: `import { ComponentGalaxy3D } from '@/components/3d/ComponentGalaxy3D'

export function Example() {
  return <ComponentGalaxy3D className="h-[420px]" />
}`,
  },
  ...REACT_BITS_INDEX_SPECS,
  ...REACT_BITS_FLAGSHIP_SPECS,
  ...REACT_BITS_ANIMATIONS_SPECS,
  ...THREEUI_40_INSPO_SPECS,
]
