import type { InspoComponentSpec } from './sectionInspoData'

interface RbSeed {
  slug: string
  title: string
  file: string
  category: InspoComponentSpec['category']
  summary: string
  durationSpec: string
  animationTech: string
  tokens: string[]
  phases: InspoComponentSpec['phases']
  codeSnippet: string
}

const SEEDS: RbSeed[] = [
  {
    slug: 'animated-content',
    title: 'Animated Content',
    file: 'AnimatedContent.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'GSAP ScrollTrigger and mount-driven entrance wrapper supporting directional slide, scale, optical blur, tilt, gradient wipe masks, and staggered child reveals.',
    durationSpec: '800ms power3.out entrance · configurable ScrollTrigger threshold & stagger',
    animationTech: 'GSAP 3 + ScrollTrigger + CSS Mask Wipe',
    tokens: ['power3.out', 'distance 100px', 'CSS mask wipe', 'staggerFrom'],
    phases: [
      { window: '0ms – Trigger', name: 'Viewport or Mount Gate', detail: 'Observes container/window scroll threshold or fires immediately on mount.' },
      { window: '0ms – 800ms', name: 'Transform, Blur & Wipe Ease', detail: 'Interpolates translate, scale, blur, and gradient mask reveal across child targets.' },
    ],
    codeSnippet: `import AnimatedContent from '@/components/inspo/reactbits/AnimatedContent'\n\nexport function Example() {\n  return (\n    <AnimatedContent distance={60} duration={0.9} blur={8} trigger="mount">\n      <div>Revealed Content</div>\n    </AnimatedContent>\n  )\n}`,
  },
  {
    slug: 'blob-cursor',
    title: 'Blob Cursor',
    file: 'BlobCursor.tsx',
    category: 'Cursor Effects',
    summary:
      'Three.js physically shaded metaball cursor with RoomEnvironment reflections (chrome, jelly, pearl, ink), spring-coupled trail segments, and click droplet splash.',
    durationSpec: '60fps Three.js raycast/metaball solver · inertial trail lag & click splash',
    animationTech: 'Three.js + RoomEnvironment + Spring Metaball Field',
    tokens: ['chrome / jelly / pearl / ink', 'MAX_TRAIL 16', 'MAX_DROPS 96', 'goo blend'],
    phases: [
      { window: 'Pointer Move', name: 'Spring Chain & Stretch', detail: 'Coupled spring bodies lag behind cursor velocity with organic directional stretch.' },
      { window: 'Pointer Down', name: 'Droplet Splash & Regrow', detail: 'Emits ballistic droplets that scatter and re-coalesce into the main blob.' },
    ],
    codeSnippet: `import BlobCursor from '@/components/inspo/reactbits/BlobCursor'\n\nexport function Example() {\n  return <BlobCursor material="chrome" color="#3B82F6" size={110} />\n}`,
  },
  {
    slug: 'click-spark',
    title: 'Click Spark',
    file: 'ClickSpark.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'Canvas overlay wrapper that bursts crisp radial sparks, lines, or stars with configurable gravity, spread, glow, and expanding shockwave ring on any click.',
    durationSpec: '400ms–650ms radial burst · high-DPI canvas overlay',
    animationTech: 'HTML5 2D Canvas + Eased Radial Particle Physics',
    tokens: ['sparkCount 10', 'sparkRadius 26', 'gravity & spread', 'ring pulse'],
    phases: [
      { window: 'Pointer Down', name: 'Radial Emission', detail: 'Spawns N oriented spark rays around click coordinates with randomized spread.' },
      { window: '0ms – 450ms', name: 'Ballistic Decay', detail: 'Advances rays along ease curve with gravity and alpha fade.' },
    ],
    codeSnippet: `import ClickSpark from '@/components/inspo/reactbits/ClickSpark'\n\nexport function Example() {\n  return (\n    <ClickSpark sparkColor={['#38bdf8', '#a855f7']} sparkCount={10}>\n      <button>Click Me</button>\n    </ClickSpark>\n  )\n}`,
  },
  {
    slug: 'crosshair',
    title: 'Crosshair',
    file: 'Crosshair.tsx',
    category: 'Cursor Effects',
    summary:
      'Precision HUD reticle tracking pointer coordinates with smoothed interpolation, live X/Y readout, target magnetic lock-on, and click pulse feedback.',
    durationSpec: '60fps RAF smoothing · dynamic target bounding-box lock',
    animationTech: 'Canvas / DOM Reticle + Target Bounding Lock',
    tokens: ['showCoordinates', 'targetEffect lock', 'smoothing 0.35', 'clickPulse'],
    phases: [
      { window: 'Pointer Move', name: 'Smoothed Axis Tracking', detail: 'Horizontally and vertically aligns full-span hairlines with damped lag.' },
      { window: 'Target Hover', name: 'Target Lock-On', detail: 'Snaps reticle framing to elements matching targetSelector.' },
    ],
    codeSnippet: `import Crosshair from '@/components/inspo/reactbits/Crosshair'\n\nexport function Example({ containerRef }) {\n  return <Crosshair containerRef={containerRef} color="#38bdf8" showCoordinates />\n}`,
  },
  {
    slug: 'crystalized-ball',
    title: 'Crystalized Ball',
    file: 'CrystalizedBall.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Faceted refractive crystal sphere rendered in WebGL with internal volumetric sparkle motes, iridescent rim highlights, and pointer-driven tilt response.',
    durationSpec: '60fps custom GLSL refractive orb · interactive pointer tilt',
    animationTech: 'WebGL Fragment Shader + Procedural Facet Refraction',
    tokens: ['rim highlights', 'sparkle haze', 'interactive hover', 'preset themes'],
    phases: [
      { window: 'Continuous', name: 'Facet & Spark Drift', detail: 'Rotates crystalline normal facets and shimmers internal luminous motes.' },
      { window: 'Hover', name: 'Refractive Tilt', detail: 'Offsets viewing angle and rim specular sheen toward cursor.' },
    ],
    codeSnippet: `import CrystalizedBall from '@/components/inspo/reactbits/CrystalizedBall'\n\nexport function Example() {\n  return <CrystalizedBall size={280} speed={1} interactive />\n}`,
  },
  {
    slug: 'cubes',
    title: 'Cubes',
    file: 'Cubes.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'Interactive 3D isometric cube grid reacting to cursor proximity with radial tilt, ambient idle drift, and expanding concentric wave ripples on click.',
    durationSpec: 'Continuous RAF / GSAP tilt field · click wave propagation',
    animationTech: 'CSS 3D Transform Grid + Radial Wave Solver',
    tokens: ['gridSize 7', 'maxAngle 45deg', 'rippleOnClick', 'perspective'],
    phases: [
      { window: 'Hover', name: 'Proximity Tilt Brush', detail: 'Tilts cubes within cursor radius smoothly toward the pointer.' },
      { window: 'Click', name: 'Concentric Ripple Wave', detail: 'Propagates a timed color & elevation wave outward from clicked cell.' },
    ],
    codeSnippet: `import Cubes from '@/components/inspo/reactbits/Cubes'\n\nexport function Example() {\n  return <Cubes gridSize={7} maxAngle={45} radius={3} rippleOnClick autoAnimate />\n}`,
  },
  {
    slug: 'cursor-grid',
    title: 'Cursor Grid',
    file: 'CursorGrid.tsx',
    category: 'Cursor Effects',
    summary:
      'High-DPI canvas architectural grid with exponential cursor spotlight illumination, decaying cell trail highlights, and expanding shockwave rings on click.',
    durationSpec: '60fps canvas grid · configurable holdTime & fadeDuration',
    animationTech: 'HTML5 2D Canvas + Spatial Falloff Trail',
    tokens: ['cellSize 34px', 'spotlight 0.8', 'clickPulse', 'falloff modes'],
    phases: [
      { window: 'Pointer Move', name: 'Cell Trail & Spotlight', detail: 'Illuminates hovered cells and decays previous cells smoothly over fadeDuration.' },
      { window: 'Click', name: 'Grid Pulse', detail: 'Expands a radial ring across grid lines and fills.' },
    ],
    codeSnippet: `import CursorGrid from '@/components/inspo/reactbits/CursorGrid'\n\nexport function Example() {\n  return <CursorGrid cellSize={34} color="#38bdf8" spotlight={0.8} clickPulse />\n}`,
  },
  {
    slug: 'dither-veil',
    title: 'Dither Veil',
    file: 'DitherVeil.tsx',
    category: 'Shaders & WebGL',
    summary:
      'GPU Floyd-Steinberg / Bayer ordered dithering shader over artwork that parts like a luminous cursor veil to reveal the underlying full-color layer.',
    durationSpec: '60fps WebGL2 dither shader · lingering cursor reveal mask',
    animationTech: 'WebGL2 Fragment Shader + Ordered / Floyd Dithering',
    tokens: ['floyd / bayer', 'duotone ink/paper', 'revealRadius 160', 'linger decay'],
    phases: [
      { window: 'Base Layer', name: 'Quantized Dither Pass', detail: 'Renders quantized duotone/palette dither pattern across the image.' },
      { window: 'Pointer Hover', name: 'Soft Veil Clearing', detail: 'Carves a feathered reveal radius with lingering rim glow.' },
    ],
    codeSnippet: `import DitherVeil from '@/components/inspo/reactbits/DitherVeil'\n\nexport function Example({ src }) {\n  return <DitherVeil src={src} pattern="floyd" pixelSize={3} revealRadius={160} />\n}`,
  },
  {
    slug: 'elastic-mesh',
    title: 'Elastic Mesh',
    file: 'ElasticMesh.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'Tactile deformable 2D/3D balloon mesh over typography or imagery that stretches, squishes, and snaps back with damped spring physics on pointer drag.',
    durationSpec: '60fps spring vertex grid · interactive grab & press physics',
    animationTech: 'WebGL / Canvas Spring Mesh Deformation',
    tokens: ['material balloon', 'stiffness 0.5', 'wobble 0.6', 'grabRadius 70'],
    phases: [
      { window: 'Pointer Drag', name: 'Local Mesh Stretch', detail: 'Displaces mesh vertices within grabRadius proportional to drag vector.' },
      { window: 'Release', name: 'Elastic Wobble Snap', detail: 'Restores geometry via underdamped spring oscillation.' },
    ],
    codeSnippet: `import ElasticMesh from '@/components/inspo/reactbits/ElasticMesh'\n\nexport function Example() {\n  return <ElasticMesh text="ELASTIC" color="#3b82f6" material="balloon" />\n}`,
  },
  {
    slug: 'electric-border',
    title: 'Electric Border',
    file: 'ElectricBorder.tsx',
    category: 'Cards',
    summary:
      'Animated procedural lightning border with multi-strand plasma arcs, subtle flicker, bloom glow, and cursor-attracted electric discharges around any container.',
    durationSpec: '60fps canvas perimeter lightning · cursor-reactive arcs',
    animationTech: 'HTML5 Canvas + Procedural Midpoint Displacement Arcs',
    tokens: ['strands', 'chaos & spread', 'glowColor', 'cursorRadius'],
    phases: [
      { window: 'Idle', name: 'Perimeter Plasma Flow', detail: 'Traces animated jagged electric strands around rounded border geometry.' },
      { window: 'Hover', name: 'Arc Concentration', detail: 'Intensifies strand frequency and discharge arcs near pointer.' },
    ],
    codeSnippet: `import ElectricBorder from '@/components/inspo/reactbits/ElectricBorder'\n\nexport function Example() {\n  return (\n    <ElectricBorder color="#7df9ff" glowColor="#0055ff" borderRadius={20}>\n      <div className="p-6">Electric Card</div>\n    </ElectricBorder>\n  )\n}`,
  },
  {
    slug: 'electric-logo',
    title: 'Electric Logo',
    file: 'ElectricLogo.tsx',
    category: 'Icons & Logos',
    summary:
      'Extracts vector/SVG contours and energizes them with animated high-voltage plasma strands, branching crackle arcs, and interactive cursor discharge.',
    durationSpec: '60fps contour extraction + live lightning canvas',
    animationTech: 'HTML5 Canvas + Edge Contour Sampling + Procedural Arcs',
    tokens: ['strands 4', 'crackle 1.5', 'arcs', 'cursorIntensity'],
    phases: [
      { window: 'Init', name: 'Silhouette Contour Extraction', detail: 'Samples edge luminance from source SVG/image into arc paths.' },
      { window: 'Active / Hover', name: 'Voltage Discharge', detail: 'Streams animated plasma strands and sparks along sampled contours.' },
    ],
    codeSnippet: `import ElectricLogo from '@/components/inspo/reactbits/ElectricLogo'\n\nexport function Example({ src }) {\n  return <ElectricLogo src={src} color="#d8b4fe" glowColor="#7c3aed" />\n}`,
  },
  {
    slug: 'fade-content',
    title: 'Fade Content',
    file: 'FadeContent.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'GSAP reveal primitive with optical modes (fade, focus, develop, dissolve, mist, pixel) utilizing dynamic SVG feTurbulence noise masks and blur transitions.',
    durationSpec: '1000ms optical develop / SVG turbulence mask fade',
    animationTech: 'GSAP 3 + SVG feTurbulence Noise Mask + ScrollTrigger',
    tokens: ['effect focus/mist/pixel', 'blur 14px', 'SVG noise mask', 'stagger'],
    phases: [
      { window: '0ms – Trigger', name: 'Mask & Blur Initialization', detail: 'Applies initial optical blur, alpha, and SVG turbulence mask threshold.' },
      { window: '0ms – 1000ms', name: 'Optical Develop', detail: 'Clears mask cutoff and blur smoothly into full contrast.' },
    ],
    codeSnippet: `import FadeContent from '@/components/inspo/reactbits/FadeContent'\n\nexport function Example() {\n  return (\n    <FadeContent effect="focus" blur={14} duration={1} trigger="mount">\n      <div>Focused Reveal</div>\n    </FadeContent>\n  )\n}`,
  },
  {
    slug: 'ghost-cursor',
    title: 'Ghost Cursor',
    file: 'GhostCursor.tsx',
    category: 'Cursor Effects',
    summary:
      'Three.js post-processed ethereal cursor ribbon featuring inertial trail persistence, FBM turbulence curl, film grain, and multi-pass UnrealBloom glow.',
    durationSpec: '60fps Three.js EffectComposer + UnrealBloomPass',
    animationTech: 'Three.js + GLSL Ribbon Shader + Bloom Post-Processing',
    tokens: ['trailLength 45', 'bloomStrength 0.6', 'turbulence 0.5', 'clickPuff'],
    phases: [
      { window: 'Pointer Move', name: 'Inertial Ribbon Trail', detail: 'Records smoothed pointer history into an age-fading shader trail.' },
      { window: 'Click', name: 'Ectoplasmic Puff', detail: 'Triggers radial bloom expansion burst at cursor position.' },
    ],
    codeSnippet: `import GhostCursor from '@/components/inspo/reactbits/GhostCursor'\n\nexport function Example() {\n  return <GhostCursor color="#B497CF" size={90} trailLength={45} />\n}`,
  },
  {
    slug: 'glare-hover',
    title: 'Glare Hover',
    file: 'GlareHover.tsx',
    category: 'Cards',
    summary:
      'Angled specular light sweep across interactive cards or surfaces with customizable glare angle, softness, rim glint, and mix-blend mode.',
    durationSpec: '650ms specular sweep transition + rim glint highlight',
    animationTech: 'CSS Linear Gradient Sweep + Transform / Mix-Blend',
    tokens: ['glareAngle -30deg', 'glareOpacity 0.4', 'rimGlint', 'mix-blend'],
    phases: [
      { window: 'Hover Enter', name: 'Diagonal Glare Sweep', detail: 'Translates angled high-luminance gradient across card surface.' },
      { window: 'Hover Hold / Leave', name: 'Rim Glint & Reset', detail: 'Maintains subtle edge highlight and resets sweep smoothly.' },
    ],
    codeSnippet: `import GlareHover from '@/components/inspo/reactbits/GlareHover'\n\nexport function Example() {\n  return (\n    <GlareHover width="280px" height="190px" glareColor="#ffffff">\n      <div>Specular Card</div>\n    </GlareHover>\n  )\n}`,
  },
  {
    slug: 'glow-cursor',
    title: 'Glow Cursor',
    file: 'GlowCursor.tsx',
    category: 'Cursor Effects',
    summary:
      'WebGL dual-tone luminous filament cursor with lingering afterglow, additive hotspot core, subtle grain, and interactive click shockwave burst.',
    durationSpec: '60fps WebGL trail buffer · configurable linger & followSpeed',
    animationTech: 'WebGL Shader + Additive Luminous Trail Buffer',
    tokens: ['trailWidth 3', 'linger 1.4', 'hotspot 0.8', 'clickBurst'],
    phases: [
      { window: 'Pointer Move', name: 'Filament Trace', detail: 'Renders tapered dual-color gradient ribbon with soft outer bloom.' },
      { window: 'Click', name: 'Radial Burst', detail: 'Emits expanding circular energy ripple from hotspot.' },
    ],
    codeSnippet: `import GlowCursor from '@/components/inspo/reactbits/GlowCursor'\n\nexport function Example() {\n  return <GlowCursor color="#5f8bff" secondaryColor="#ec4899" />\n}`,
  },
  {
    slug: 'gradual-blur',
    title: 'Gradual Blur',
    file: 'GradualBlur.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'Multi-layered exponential backdrop-filter blur scrim that seamlessly feathers scrolled overflow edges (top, bottom, left, right) with optional auto-hide.',
    durationSpec: '300ms ease-out hover/scroll reveal · 8 exponential blur layers',
    animationTech: 'Stacked CSS backdrop-filter + Mask Gradient Interpolation',
    tokens: ['layers 8', 'exponential curve', 'strength 2.5', 'autoHide'],
    phases: [
      { window: 'Scroll', name: 'Layered Optical Progression', detail: 'Distributes exponential blur radii across N masked sub-layers.' },
      { window: 'Scroll End', name: 'Optional Edge Auto-Hide', detail: 'Fades edge blur cleanly when scrolled flush to container bounds.' },
    ],
    codeSnippet: `import GradualBlur from '@/components/inspo/reactbits/GradualBlur'\n\nexport function Example() {\n  return <GradualBlur position="bottom" target="parent" height="7rem" layers={8} />\n}`,
  },
  {
    slug: 'halftone-reveal',
    title: 'Halftone Reveal',
    file: 'HalftoneReveal.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Print-inspired WebGL halftone screen shader supporting mono/duotone/CMYK dot matrices that dissolve smoothly beneath the pointer to expose crisp artwork.',
    durationSpec: '60fps WebGL2 halftone dot shader · interactive reveal',
    animationTech: 'WebGL2 Fragment Shader + Angled Halftone Screen',
    tokens: ['cellSize 6px', 'angle 45deg', 'duotone / CMYK', 'misregistration'],
    phases: [
      { window: 'Idle', name: 'Print Screen Quantization', detail: 'Converts image luminance into rotated circular/diamond halftone cells.' },
      { window: 'Pointer Hover', name: 'Smooth Lens Reveal', detail: 'Shrinks halftone dot screen around cursor to reveal full-tone image.' },
    ],
    codeSnippet: `import HalftoneReveal from '@/components/inspo/reactbits/HalftoneReveal'\n\nexport function Example({ src }) {\n  return <HalftoneReveal src={src} mode="duotone" inkColor="#09090b" accentColor="#f97316" />\n}`,
  },
  {
    slug: 'image-trail',
    title: 'Image Trail',
    file: 'ImageTrail.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'GSAP-driven pointer photo trail spawning stacked frames along cursor distance thresholds with velocity tilt, zoom pop, flash, and clean shrink-out.',
    durationSpec: '400ms GSAP pop-in & lifetime decay · distance threshold 55px',
    animationTech: 'GSAP 3 + Pointer Distance Emitter + Velocity Tilt',
    tokens: ['threshold 55px', 'lifetime 0.4s', 'exitScale 0.2', 'tilt & zoom'],
    phases: [
      { window: 'Distance > Threshold', name: 'Frame Spawn & Pop', detail: 'Places next image at pointer with appearScale and subtle directional drift.' },
      { window: 'After Lifetime', name: 'Velocity Exit Fade', detail: 'Scales and fades retired frames out cleanly without z-index pop.' },
    ],
    codeSnippet: `import ImageTrail from '@/components/inspo/reactbits/ImageTrail'\n\nexport function Example({ items }) {\n  return <ImageTrail items={items} size={135} threshold={55} />\n}`,
  },
  {
    slug: 'laser-flow',
    title: 'Laser Flow',
    file: 'LaserFlow.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Volumetric WebGL2 laser beam shader featuring atmospheric FBM fog, floating dust motes, horizontal surface spill onto a target card, and pointer response.',
    durationSpec: '60fps WebGL2 ray/volumetric fog + surface impact spill',
    animationTech: 'WebGL2 GLSL Volumetric Beam + Surface Plane Spill',
    tokens: ['surfaceRef plane', 'beamWidth', 'fog & dust', 'flare & streaks'],
    phases: [
      { window: 'Beam Core', name: 'Volumetric Falloff & Fog', detail: 'Renders core vertical plasma column surrounded by animated FBM fog wisps.' },
      { window: 'Surface Level', name: 'Impact Spill', detail: 'Projects reflected light pool dynamically aligned to surfaceRef top edge.' },
    ],
    codeSnippet: `import LaserFlow from '@/components/inspo/reactbits/LaserFlow'\n\nexport function Example({ surfaceRef }) {\n  return <LaserFlow surfaceRef={surfaceRef} color="#5227FF" intensity={1.3} />\n}`,
  },
  {
    slug: 'logo-loop',
    title: 'Logo Loop',
    file: 'LogoLoop.tsx',
    category: 'Icons & Logos',
    summary:
      'Zero-dependency seamless marquee supporting linear, wave, arc, and orbit layouts, hover deceleration, drag scrubbing, edge fade masks, and scroll velocity boost.',
    durationSpec: '60fps RAF seamless wrapping · smooth hoverSpeed & drag inertia',
    animationTech: 'RAF Transform Marquee + Multi-Layout Path Math',
    tokens: ['layout line/wave/arc/orbit', 'pauseOnHover', 'fadeOut mask', 'draggable'],
    phases: [
      { window: 'Continuous', name: 'Seamless Copy Wrapping', detail: 'Clones strip dynamically to fill container width with subpixel transform.' },
      { window: 'Hover / Drag', name: 'Velocity Damping', detail: 'Eases smoothly to hoverSpeed or responds 1:1 to pointer scrubbing.' },
    ],
    codeSnippet: `import LogoLoop from '@/components/inspo/reactbits/LogoLoop'\n\nexport function Example({ logos }) {\n  return <LogoLoop logos={logos} speed={70} pauseOnHover fadeOut scaleOnHover />\n}`,
  },
  {
    slug: 'magnet',
    title: 'Magnet',
    file: 'Magnet.tsx',
    category: 'Buttons',
    summary:
      'Magnetic pointer-attraction wrapper with configurable activation padding, spring stiffness/damping, max offset clamp, axis lock, and subtle 3D tilt.',
    durationSpec: 'Spring-damped attraction within padding radius · smooth release',
    animationTech: 'Spring RAF / CSS Transform + Pointer Proximity Solver',
    tokens: ['padding 90px', 'magnetStrength 2.2', 'maxOffset', 'scale 1.06'],
    phases: [
      { window: 'Inside Padding', name: 'Magnetic Pull', detail: 'Translates wrapped element proportionally toward pointer within padding bounds.' },
      { window: 'Pointer Exit', name: 'Spring Snap-Back', detail: 'Returns cleanly to center origin with configurable spring damping.' },
    ],
    codeSnippet: `import Magnet from '@/components/inspo/reactbits/Magnet'\n\nexport function Example() {\n  return (\n    <Magnet padding={90} magnetStrength={2.2}>\n      <button>Magnetic CTA</button>\n    </Magnet>\n  )\n}`,
  },
  {
    slug: 'meta-balls',
    title: 'Meta Balls',
    file: 'MetaBalls.tsx',
    category: 'Shaders & WebGL',
    summary:
      'OGL WebGL metaball simulation where orbiting liquid spheres merge organically via smooth-minimum SDF blending and follow pointer attraction.',
    durationSpec: '60fps OGL SDF metaball shader · smooth mouse attraction',
    animationTech: 'OGL WebGL + Signed Distance Field Smooth-Min',
    tokens: ['ballCount 14', 'hoverSmoothness', 'cursorBallColor', 'SDF metaballs'],
    phases: [
      { window: 'Orbital Drift', name: 'SDF Coalescence', detail: 'Computes pairwise implicit field potential across orbiting metaballs.' },
      { window: 'Mouse Move', name: 'Cursor Ball Attraction', detail: 'Pulls auxiliary cursor metaball smoothly into neighboring blobs.' },
    ],
    codeSnippet: `import MetaBalls from '@/components/inspo/reactbits/MetaBalls'\n\nexport function Example() {\n  return <MetaBalls color="#38bdf8" cursorBallColor="#a855f7" ballCount={14} />\n}`,
  },
  {
    slug: 'metallic-paint',
    title: 'Metallic Paint',
    file: 'MetallicPaint.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Liquid chrome / brushed-metal WebGL shader transforming any logo or typography into reflective molten metal with chromatic dispersion and mouse tilt.',
    durationSpec: '60fps WebGL environment-ripple shader · mouse tilt parallax',
    animationTech: 'WebGL2 Fragment Shader + Normal Map Chromatic Dispersion',
    tokens: ['density 2', 'dispersion 0.3', 'distortion 0.07', 'mouseTilt'],
    phases: [
      { window: 'Surface Normal', name: 'Liquid Ripple Field', detail: 'Computes animated liquid normal waves inside text/logo alpha mask.' },
      { window: 'Hover', name: 'Chromatic Reflection Tilt', detail: 'Shifts specular highlights and RGB dispersion across angled bands.' },
    ],
    codeSnippet: `import MetallicPaint from '@/components/inspo/reactbits/MetallicPaint'\n\nexport function Example() {\n  return <MetallicPaint text="METALLIC" scale={0.75} />\n}`,
  },
  {
    slug: 'neon-logo',
    title: 'Neon Logo',
    file: 'NeonLogo.tsx',
    category: 'Icons & Logos',
    summary:
      'Multi-pass WebGL glowing neon tube renderer for custom SVG marks or typography with thermal color ramp, interactive ignition pulse on click, and ambient drift.',
    durationSpec: '60fps WebGL bloom & tube heat shader · click ignition surge',
    animationTech: 'WebGL2 Signed Distance Tube Glow + Interactive Ignition',
    tokens: ['baseColor #a855f7', 'heat 0.5', 'igniteOnClick', 'idle drift'],
    phases: [
      { window: 'Idle', name: 'Luminous Tube Hum', detail: 'Renders core filament and soft multi-radius gas-discharge halo.' },
      { window: 'Click', name: 'Thermal Ignition Surge', detail: 'Pulses electric brightness and color wave along the neon silhouette.' },
    ],
    codeSnippet: `import NeonLogo from '@/components/inspo/reactbits/NeonLogo'\n\nexport function Example() {\n  return <NeonLogo text="INSPO" baseColor="#a855f7" igniteOnClick />\n}`,
  },
  {
    slug: 'noise',
    title: 'Noise',
    file: 'Noise.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      '24fps analog celluloid film grain overlay with deterministic PRNG tile synthesis, optional chromatic grain, dust specks, film hair scratches, and CRT scanlines.',
    durationSpec: '24fps tiled grain shuffle + optional dust & scanline passes',
    animationTech: 'HTML5 Canvas PRNG Tile + Blend Mode Overlay',
    tokens: ['fps 24', 'TILE 256px', 'dust & scratches', 'scanlines'],
    phases: [
      { window: 'Init', name: 'PRNG Grain Tile Synthesis', detail: 'Generates crisp 256×256 contrast-shaped noise tile.' },
      { window: '41ms Frame Step', name: 'Grain Offset & Dust', detail: 'Shifts tile coordinates at target fps and renders subtle analog artifacts.' },
    ],
    codeSnippet: `import Noise from '@/components/inspo/reactbits/Noise'\n\nexport function Example() {\n  return <Noise opacity={0.28} fps={24} dust={0.35} scanlines={0.25} />\n}`,
  },
  {
    slug: 'orbit-images',
    title: 'Orbit Images',
    file: 'OrbitImages.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'SVG/DOM parametric path orbit gallery supporting ellipse, circle, star, heart, infinity, and wave paths with 3D depth scaling, hover slow-down, and drag inertia.',
    durationSpec: '18s parametric orbit loop · drag scrubbing & click-to-front',
    animationTech: 'Parametric Path Solver + Depth Z-Sorting + Drag Inertia',
    tokens: ['shape ellipse/star/heart', 'showPath', 'draggable', 'clickToFront'],
    phases: [
      { window: 'Continuous', name: 'Parametric Orbital Traversal', detail: 'Positions cards along geometric path curve with foreshortened depth scale.' },
      { window: 'Drag / Click', name: 'Scrub & Focus', detail: 'Allows manual orbital scrubbing with momentum or clicking any card to front.' },
    ],
    codeSnippet: `import OrbitImages from '@/components/inspo/reactbits/OrbitImages'\n\nexport function Example({ images }) {\n  return <OrbitImages images={images} shape="ellipse" showPath draggable />\n}`,
  },
  {
    slug: 'pixel-swap',
    title: 'Pixel Swap',
    file: 'PixelSwap.tsx',
    category: 'Cards',
    summary:
      'Interactive dual-face card switcher that flips content through up to 600 spring-driven pixel tiles across 10 directional/spiral/pointer-origin reveal patterns.',
    durationSpec: 'Spring pixel flip wave (pattern: diagonal / pointer / spiral)',
    animationTech: 'CSS Grid Tile Engine + Off-React Spring RAF',
    tokens: ['MAX_PIXELS 600', '10 patterns', 'trigger hover/click', 'pixelSpin'],
    phases: [
      { window: 'Trigger', name: 'Pattern Delay Wave', detail: 'Schedules per-tile flip timestamps from pointer origin or geometric wave.' },
      { window: '0ms – 500ms', name: 'Spring Tile Flip', detail: 'Rotates and scales tiles with optional bounce overshoot to reveal secondContent.' },
    ],
    codeSnippet: `import PixelSwap from '@/components/inspo/reactbits/PixelSwap'\n\nexport function Example() {\n  return (\n    <PixelSwap\n      trigger="click"\n      pattern="diagonal"\n      firstContent={<div>Front</div>}\n      secondContent={<div>Back</div>}\n    />\n  )\n}`,
  },
  {
    slug: 'pixel-trail',
    title: 'Pixel Trail',
    file: 'PixelTrail.tsx',
    category: 'Cursor Effects',
    summary:
      'Interactive WebGL/SVG gooey pixel-grid trail that lights up cells along the pointer path and melts smoothly through an optional SVG feGaussianBlur color matrix.',
    durationSpec: '250ms–320ms cell decay · interpolated pointer rasterization',
    animationTech: 'Three.js / Canvas Grid + Optional SVG Goo Filter',
    tokens: ['gridSize 32', 'trailSize 0.14', 'maxAge 320ms', 'gooeyFilter'],
    phases: [
      { window: 'Pointer Move', name: 'Bresenham Trail Stamp', detail: 'Interpolates between pointer samples so fast sweeps never leave gaps.' },
      { window: '0ms – maxAge', name: 'Exponential Cell Decay', detail: 'Fades active pixels smoothly with easingFunction.' },
    ],
    codeSnippet: `import PixelTrail from '@/components/inspo/reactbits/PixelTrail'\n\nexport function Example() {\n  return <PixelTrail gridSize={32} trailSize={0.14} maxAge={320} color="#38bdf8" />\n}`,
  },
  {
    slug: 'pixel-transition',
    title: 'Pixel Transition',
    file: 'PixelTransition.tsx',
    category: 'Cards',
    summary:
      'High-DPI 2D canvas mosaic card transition with Bayer dither, ripple, random, or wipe masks and pop/grow/fade pixel shapes.',
    durationSpec: '400ms step duration · dithered mosaic cover & uncover',
    animationTech: 'HTML5 2D Canvas + Bayer Dither Matrix',
    tokens: ['pattern dither/ripple/wipe', 'pixelAnimation pop', 'gridSize 10', 'aspectRatio'],
    phases: [
      { window: 'Phase 1', name: 'Mosaic Cover', detail: 'Paints pixel cells over firstContent in Bayer dither or ripple order.' },
      { window: 'Phase 2', name: 'Second Face Uncover', detail: 'Swaps visible layer underneath and dissolves pixels to expose secondContent.' },
    ],
    codeSnippet: `import PixelTransition from '@/components/inspo/reactbits/PixelTransition'\n\nexport function Example() {\n  return (\n    <PixelTransition\n      pattern="dither"\n      pixelColor="#38bdf8"\n      firstContent={<div>Hover</div>}\n      secondContent={<div>Revealed</div>}\n    />\n  )\n}`,
  },
  {
    slug: 'ribbons',
    title: 'Ribbons',
    file: 'Ribbons.tsx',
    category: 'Cursor Effects',
    summary:
      'OGL WebGL multi-strand silk cursor ribbons simulated via coupled spring chains with tapered lens/comet geometry and soft edge anti-aliasing.',
    durationSpec: '60fps OGL polyline ribbons · spring stiffness & bounce',
    animationTech: 'OGL WebGL + Spring Chain Ribbon Mesh',
    tokens: ['3 color strands', 'shape lens/comet', 'stiffness & bounce', 'fade'],
    phases: [
      { window: 'Pointer Move', name: 'Spring Chain Advection', detail: 'Pulls staggered multi-color polyline nodes smoothly toward cursor.' },
      { window: 'Idle', name: 'Graceful Taper & Fade', detail: 'Contracts ribbon tail when pointer rests.' },
    ],
    codeSnippet: `import Ribbons from '@/components/inspo/reactbits/Ribbons'\n\nexport function Example() {\n  return <Ribbons colors={['#38bdf8', '#a855f7', '#f472b6']} thickness={22} />\n}`,
  },
  {
    slug: 'ripple-distortion',
    title: 'Ripple Distortion',
    file: 'RippleDistortion.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Interactive WebGL water-surface refraction shader that spawns concentric swirled wave rings with chromatic dispersion and specular glints on move or click.',
    durationSpec: '60fps WebGL wave-ring buffer · chromatic UV refraction',
    animationTech: 'WebGL Fragment Shader + Ring Wave Buffer',
    tokens: ['rings 4', 'swirl 1', 'dispersion', 'glint specular'],
    phases: [
      { window: 'Pointer / Click', name: 'Wave Ring Emission', detail: 'Appends damped concentric wave fronts at pointer UV coordinates.' },
      { window: 'Render Pass', name: 'Refraction & Dispersion', detail: 'Perturbs RGB channels along wave gradients with subtle highlight glints.' },
    ],
    codeSnippet: `import RippleDistortion from '@/components/inspo/reactbits/RippleDistortion'\n\nexport function Example({ src }) {\n  return <RippleDistortion src={src} strength={0.25} rings={4} />\n}`,
  },
  {
    slug: 'scroll-expand',
    title: 'Scroll Expand',
    file: 'ScrollExpand.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'Scroll-choreographed hero frame expanding smoothly via CSS clip-path inset and media zoom from a compact rounded card into a full-bleed stage.',
    durationSpec: 'Smoothed scroll-linked progress (clip-path + mediaZoom 1.35 -> 1.0)',
    animationTech: 'RAF Smoothed Scroll Progress + CSS clip-path inset',
    tokens: ['startWidth 42%', 'startRadius 24px', 'mediaZoom 1.35', 'overlayScrim'],
    phases: [
      { window: '0% – 70% Scroll', name: 'Inset & Radius Expansion', detail: 'Interpolates clip-path inset and border-radius toward full-bleed viewport.' },
      { window: '68% – 100% Scroll', name: 'Title Out & Overlay Reveal', detail: 'Fades hero title upward and brings overlay children cleanly into view.' },
    ],
    codeSnippet: `import ScrollExpand from '@/components/inspo/reactbits/ScrollExpand'\n\nexport function Example({ src }) {\n  return <ScrollExpand src={src} title="Scroll to Expand" useWindowScroll={false} />\n}`,
  },
  {
    slug: 'shape-blur',
    title: 'Shape Blur',
    file: 'ShapeBlur.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Interactive WebGL SDF shape-and-lens shader rendering blurred geometric echoes with chromatic fringe dispersion and a crisp pointer-tracking optical focus lens.',
    durationSpec: '60fps WebGL SDF shape + interactive optical focus lens',
    animationTech: 'WebGL Fragment Shader + SDF Shapes & Chromatic Blur',
    tokens: ['shape hexagon/rect', 'lensSize 0.3', 'chroma 0.45', 'echoes'],
    phases: [
      { window: 'Base Shape', name: 'Soft Echo SDF Field', detail: 'Draws polygon/circle/rect SDF contours with configurable blur and echoes.' },
      { window: 'Pointer Hover', name: 'Optical Focus Lens', detail: 'Tracks cursor with chromatic lens distortion and crisp edge focus.' },
    ],
    codeSnippet: `import ShapeBlur from '@/components/inspo/reactbits/ShapeBlur'\n\nexport function Example() {\n  return <ShapeBlur shape="hexagon" color="#38bdf8" blur={18} chroma={0.45} />\n}`,
  },
  {
    slug: 'splash-cursor',
    title: 'Splash Cursor',
    file: 'SplashCursor.tsx',
    category: 'Cursor Effects',
    summary:
      'Real-time WebGL2 Navier-Stokes Eulerian fluid dynamics solver (advection, curl vorticity, Jacobi pressure projection, dye splats) contained cleanly inside any box.',
    durationSpec: '60fps multi-pass WebGL2 FBO fluid simulation',
    animationTech: 'WebGL2 Navier-Stokes Fluid Solver + Ping-Pong FBOs',
    tokens: ['vorticity curl', 'Jacobi pressure', 'contained mode', 'rainbow dye'],
    phases: [
      { window: 'Pointer Drag', name: 'Velocity & Dye Splat', detail: 'Injects momentum and vibrant dye gradients into velocity/density FBOs.' },
      { window: 'Per Frame', name: 'Vorticity & Pressure Solve', detail: 'Advects fluid field, computes curl confinement, and projects divergence-free flow.' },
    ],
    codeSnippet: `import SplashCursor from '@/components/inspo/reactbits/SplashCursor'\n\nexport function Example() {\n  return <SplashCursor contained />\n}`,
  },
  {
    slug: 'star-border',
    title: 'Star Border',
    file: 'StarBorder.tsx',
    category: 'Buttons',
    summary:
      'Polymorphic button/card wrapper with canvas-rendered orbiting perimeter stars, glowing comet trails, ambient sparkles, hover lap boost, and click pulse.',
    durationSpec: '3s continuous perimeter orbit · hover lap & click pulse',
    animationTech: 'HTML5 Canvas Perimeter Path + Sparkle Mote Physics',
    tokens: ['stars 4', 'duration 3s', 'hover lap/brighten', 'clickPulse'],
    phases: [
      { window: 'Loop', name: 'Rounded-Rect Perimeter Orbit', detail: 'Traces smooth arc-length coordinates around exact button border radius.' },
      { window: 'Hover / Click', name: 'Lap Boost & Sparkle Burst', detail: 'Accelerates star velocity and emits subtle glowing motes.' },
    ],
    codeSnippet: `import StarBorder from '@/components/inspo/reactbits/StarBorder'\n\nexport function Example() {\n  return <StarBorder color="#38bdf8" trailColor="#a855f7">Launch</StarBorder>\n}`,
  },
  {
    slug: 'sticker-peel',
    title: 'Sticker Peel',
    file: 'StickerPeel.tsx',
    category: 'Motion & Micro-Interactions',
    summary:
      'WebGL2 96×96 cylindrical fold-mesh sticker with gloss/matte/holographic foil shading, directional peel curl on hover/press, and draggable spring pendulum swing.',
    durationSpec: '60fps WebGL2 cylindrical curl shader · coupled swing/peel springs',
    animationTech: 'WebGL2 96×96 Deformable Mesh + Specular Holo Foil',
    tokens: ['finish holo/gloss/matte', 'peelBackHoverPct 32', 'curlRadius', 'draggable'],
    phases: [
      { window: 'Hover', name: 'Corner Peel Curl', detail: 'Wraps mesh vertices around a virtual curl cylinder with back-face shading.' },
      { window: 'Drag & Release', name: 'Lift & Pendulum Swing', detail: 'Detaches sticker with dynamic drop shadow and springs smoothly upon drop.' },
    ],
    codeSnippet: `import StickerPeel from '@/components/inspo/reactbits/StickerPeel'\n\nexport function Example({ imageSrc }) {\n  return <StickerPeel imageSrc={imageSrc} width={175} finish="holo" />\n}`,
  },
  {
    slug: 'strands',
    title: 'Strands',
    file: 'Strands.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Luminous WebGL harmonic wave strands with interactive cursor glass refraction lens, chromatic dispersion, energy ripple on click, and optional audio reactivity.',
    durationSpec: '60fps WebGL harmonic wave + refractive glass lens',
    animationTech: 'WebGL Fragment Shader + Refractive Glass Lens',
    tokens: ['count 6', 'glass refraction', 'dispersion', 'clickPulse'],
    phases: [
      { window: 'Continuous', name: 'Harmonic Ribbon Flow', detail: 'Synthesizes layered glowing sine-wave filaments across dark backdrop.' },
      { window: 'Pointer Hover', name: 'Chromatic Glass Lens', detail: 'Refracts underlying strands through an interactive cursor lens.' },
    ],
    codeSnippet: `import Strands from '@/components/inspo/reactbits/Strands'\n\nexport function Example() {\n  return <Strands colors={['#38bdf8', '#818cf8', '#f472b6']} count={6} glass />\n}`,
  },
  {
    slug: 'swarm-cursor',
    title: 'Swarm Cursor',
    file: 'SwarmCursor.tsx',
    category: 'Cursor Effects',
    summary:
      'High-performance WebGL/Canvas boid particle swarm (550+ agents) that orbits the cursor, aligns to hovered target elements, and scatters on click.',
    durationSpec: '60fps spatial particle swarm · roam idle & burst click',
    animationTech: 'WebGL / Canvas Particle Swarm + Target Attraction',
    tokens: ['count 550', 'swirl & wander', 'data-swarm-target', 'clickEffect burst'],
    phases: [
      { window: 'Idle / Move', name: 'Swirl & Flock', detail: 'Particles steer with tangential swirl and velocity alignment around pointer.' },
      { window: 'Target Hover / Click', name: 'Target Ring & Burst', detail: 'Clusters around interactive targets or scatters radially on click.' },
    ],
    codeSnippet: `import SwarmCursor from '@/components/inspo/reactbits/SwarmCursor'\n\nexport function Example() {\n  return <SwarmCursor count={550} color="#38bdf8" accentColor="#ec4899" />\n}`,
  },
  {
    slug: 'target-cursor',
    title: 'Target Cursor',
    file: 'TargetCursor.tsx',
    category: 'Cursor Effects',
    summary:
      'Precision 4-corner bracket reticle driven by an off-React spring solver that spins idly and snaps seamlessly to match the exact size and border-radius of hovered targets.',
    durationSpec: '60fps spring-coupled 4-corner reticle · radius-matched lock-on',
    animationTech: 'Portal Overlay + Coupled Spring Solver + Corner Geometry',
    tokens: ['targetSelector', 'matchRadius', 'spinDuration 2s', 'clickEffect'],
    phases: [
      { window: 'Free Move', name: 'Spinning Reticle', detail: 'Rotates 4 corner brackets smoothly around center dot.' },
      { window: 'Target Lock', name: 'Bounding-Box Morph', detail: 'Expands corners to hug target element bounds and border-radius.' },
    ],
    codeSnippet: `import TargetCursor from '@/components/inspo/reactbits/TargetCursor'\n\nexport function Example({ containerRef }) {\n  return <TargetCursor container={containerRef} targetSelector=".target" />\n}`,
  },
]

export const REACT_BITS_ANIMATIONS_SPECS: InspoComponentSpec[] = SEEDS.map((s) => ({
  id: `inspo--rb-${s.slug}` as InspoComponentSpec['id'],
  title: s.title,
  filePath: `src/components/inspo/reactbits/${s.file}`,
  category: s.category,
  creatorAttribution: 'David Haz (@DavidHDev) · React Bits (MIT + Commons Clause v1.0)',
  inspiredByUrl: `https://reactbits.dev/c/animations/${s.slug}`,
  provenanceLabel: 'Direct Source · React Bits (Personal App Copy)',
  summary: s.summary,
  durationSpec: s.durationSpec,
  animationTech: s.animationTech,
  tokens: s.tokens,
  phases: s.phases,
  codeSnippet: s.codeSnippet,
}))
