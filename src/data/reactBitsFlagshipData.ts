import type { InspoComponentSpec } from './sectionInspoData'

interface FlagshipSeed {
  slug: string
  urlCategory: 'backgrounds' | 'components' | 'text-animations'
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

const FLAGSHIP_SEEDS: FlagshipSeed[] = [
  {
    slug: 'liquid-ether',
    urlCategory: 'backgrounds',
    title: 'Liquid Ether',
    file: 'LiquidEther.tsx',
    category: 'Background Effects',
    summary:
      'Interactive Three.js Navier-Stokes fluid shader simulating swirling iridescent ether with multi-color dye advection, viscosity damping, and click bursts.',
    durationSpec: '60fps Three.js ping-pong FBO fluid solver · configurable viscosity & persistence',
    animationTech: 'Three.js + Navier-Stokes Fluid FBO Shader',
    tokens: ['colors 3-stop', 'mouseForce 22', 'cursorSize 95', 'viscosity'],
    phases: [
      { window: 'Pointer Move', name: 'Velocity & Dye Injection', detail: 'Applies cursor force vector and multi-hue dye splat into fluid buffers.' },
      { window: 'Per Frame', name: 'Advection & Pressure Solve', detail: 'Advects ink smoothly with viscous curl and subtle bounce edges.' },
    ],
    codeSnippet: `import LiquidEther from '@/components/inspo/reactbits/LiquidEther'\n\nexport function Example() {\n  return <LiquidEther colors={['#5227FF', '#FF9FFC', '#B19EEF']} mouseForce={22} />\n}`,
  },
  {
    slug: 'liquid-chrome',
    urlCategory: 'backgrounds',
    title: 'Liquid Chrome',
    file: 'LiquidChrome.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Molten metallic liquid chrome WebGL shader with continuous trigonometric wave interference and interactive pointer ripple distortion.',
    durationSpec: '60fps WebGL molten chrome wave field · interactive cursor ripple',
    animationTech: 'WebGL Fragment Shader + Metallic Wave Interference',
    tokens: ['chrome specular', 'amplitude 0.35', 'frequencyX/Y', 'roughness'],
    phases: [
      { window: 'Idle', name: 'Harmonic Chrome Flow', detail: 'Evaluates layered sinusoidal surface normals for liquid mercury sheen.' },
      { window: 'Hover', name: 'Pointer Ripple', detail: 'Distorts metallic wave crests smoothly beneath the cursor.' },
    ],
    codeSnippet: `import LiquidChrome from '@/components/inspo/reactbits/LiquidChrome'\n\nexport function Example() {\n  return <LiquidChrome color={[0.14, 0.16, 0.22]} speed={0.45} interactive />\n}`,
  },
  {
    slug: 'iridescence',
    urlCategory: 'backgrounds',
    title: 'Iridescence',
    file: 'Iridescence.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Pearlescent thin-film interference shader producing shifting holographic oil-slick gradients that warp gently in response to pointer movement.',
    durationSpec: '60fps GLSL thin-film interference · mouseReact warp',
    animationTech: 'WebGL Fragment Shader + Pearlescent Thin-Film Math',
    tokens: ['mouseReact', 'amplitude 0.14', 'hueShift', 'thin-film warp'],
    phases: [
      { window: 'Continuous', name: 'Spectral Phase Drift', detail: 'Rotates RGB interference phases across organic domain-warped coordinates.' },
      { window: 'Pointer Move', name: 'Fluid Warp Offset', detail: 'Bends iridescent contours toward live pointer coordinates.' },
    ],
    codeSnippet: `import Iridescence from '@/components/inspo/reactbits/Iridescence'\n\nexport function Example() {\n  return <Iridescence color={[0.6, 0.78, 1]} speed={1.0} mouseReact />\n}`,
  },
  {
    slug: 'prism',
    urlCategory: 'backgrounds',
    title: 'Prism',
    file: 'Prism.tsx',
    category: 'Shaders & WebGL',
    summary:
      'Volumetric 3D rotating glass prism raymarched in WebGL with spectral rainbow dispersion, chromatic glow, and subtle film grain.',
    durationSpec: '60fps WebGL 3D prism raymarching · continuous 3drotate / hover',
    animationTech: 'WebGL Raymarched 3D Prism + Spectral Dispersion',
    tokens: ['animationType 3drotate', 'glow 1.15', 'noise 0.25', 'scale 3.2'],
    phases: [
      { window: 'Raymarch', name: '3D Pyramid Refraction', detail: 'Steps rays through rotating triangular prism SDF with internal reflection.' },
      { window: 'Composite', name: 'Spectral Bloom & Grain', detail: 'Splits RGB wavelengths along facet edges with soft atmospheric haze.' },
    ],
    codeSnippet: `import Prism from '@/components/inspo/reactbits/Prism'\n\nexport function Example() {\n  return <Prism animationType="3drotate" glow={1.15} scale={3.2} />\n}`,
  },
  {
    slug: 'galaxy',
    urlCategory: 'backgrounds',
    title: 'Galaxy',
    file: 'Galaxy.tsx',
    category: 'Background Effects',
    summary:
      'Multi-layered deep-space starfield & cosmic nebula shader featuring parallax star layers, twinkle modulation, hue shift, and cursor drift.',
    durationSpec: '60fps multi-octave starfield shader · smooth mouse parallax',
    animationTech: 'WebGL Fragment Shader + Parallax Star Layers',
    tokens: ['density 1.1', 'twinkleIntensity 0.4', 'hueShift 180', 'mouseInteraction'],
    phases: [
      { window: 'Continuous', name: 'Multi-Plane Star Drift', detail: 'Scrolls layered star cells with depth-scaled brightness and twinkle.' },
      { window: 'Pointer Move', name: 'Orbital Parallax', detail: 'Tilts starfield focal vector smoothly with cursor movement.' },
    ],
    codeSnippet: `import Galaxy from '@/components/inspo/reactbits/Galaxy'\n\nexport function Example() {\n  return <Galaxy density={1.1} starSpeed={0.6} hueShift={180} mouseInteraction />\n}`,
  },
  {
    slug: 'color-bends',
    urlCategory: 'backgrounds',
    title: 'Color Bends',
    file: 'ColorBends.tsx',
    category: 'Background Effects',
    summary:
      'Sweeping liquid spectral ribbons rendered in Three.js with warped sinusoidal bands, smooth gradient blending, and pointer-driven bend influence.',
    durationSpec: '60fps Three.js ribbon shader · warpStrength & mouseInfluence',
    animationTech: 'Three.js Fragment Shader + Warped Spectral Bands',
    tokens: ['3-color spectrum', 'warpStrength 1.1', 'mouseInfluence 0.9', 'autoRotate'],
    phases: [
      { window: 'Continuous', name: 'Spectral Wave Bending', detail: 'Folds vibrant color bands through animated trigonometric warp fields.' },
      { window: 'Hover', name: 'Pointer Bend', detail: 'Deflects ribbon curvature smoothly around live cursor position.' },
    ],
    codeSnippet: `import ColorBends from '@/components/inspo/reactbits/ColorBends'\n\nexport function Example() {\n  return <ColorBends colors={['#ff5c7a', '#8a5cff', '#00ffd1']} speed={0.28} />\n}`,
  },
  {
    slug: 'light-rays',
    urlCategory: 'backgrounds',
    title: 'Light Rays',
    file: 'LightRays.tsx',
    category: 'Background Effects',
    summary:
      'Volumetric god-rays spotlight shader casting shimmering atmospheric beams from configurable origins while tracking pointer tilt.',
    durationSpec: '60fps WebGL volumetric ray shader · followMouse beam aim',
    animationTech: 'WebGL Fragment Shader + Angular Volumetric Ray Cast',
    tokens: ['raysOrigin top-center', 'lightSpread 0.75', 'rayLength 1.8', 'followMouse'],
    phases: [
      { window: 'Continuous', name: 'Atmospheric Ray Shimmer', detail: 'Modulates angular noise beams along soft radial distance attenuation.' },
      { window: 'Pointer Move', name: 'Spotlight Aim', detail: 'Steers primary ray cone toward cursor with damped mouseInfluence.' },
    ],
    codeSnippet: `import LightRays from '@/components/inspo/reactbits/LightRays'\n\nexport function Example() {\n  return <LightRays raysOrigin="top-center" raysColor="#38bdf8" followMouse />\n}`,
  },
  {
    slug: 'silk',
    urlCategory: 'backgrounds',
    title: 'Silk',
    file: 'Silk.tsx',
    category: 'Background Effects',
    summary:
      'Three.js woven satin fabric shader producing undulating silk folds, specular highlights, and subtle tactile micro-grain.',
    durationSpec: '60fps Three.js procedural silk wave · specular sheen highlights',
    animationTech: 'Three.js Fragment Shader + Procedural Fabric Folds',
    tokens: ['color #4f46e5', 'sheenColor #c4b5fd', 'noiseIntensity 1.4', 'scale 1.1'],
    phases: [
      { window: 'Continuous', name: 'Satin Wave Undulation', detail: 'Computes layered phase-shifted fabric ripples with specular edge sheen.' },
      { window: 'Shading', name: 'Micro-Weave Grain', detail: 'Blends subtle woven noise texture across shaded silk folds.' },
    ],
    codeSnippet: `import Silk from '@/components/inspo/reactbits/Silk'\n\nexport function Example() {\n  return <Silk speed={4.5} color="#4f46e5" sheenColor="#c4b5fd" />\n}`,
  },
  {
    slug: 'card-swap',
    urlCategory: 'components',
    title: 'Card Swap',
    file: 'CardSwap.tsx',
    category: 'Cards',
    summary:
      '3D perspective stacked card deck with automatic timed cycling, hover spread, drag-to-advance gestures, and imperative next/prev controls.',
    durationSpec: '3200ms autoplay cycle · spring-eased 3D depth slot cascade',
    animationTech: 'CSS 3D Transform Stack + RAF Spring Pose Solver',
    tokens: ['cardDistance 26', 'verticalDistance 22', 'pauseOnHover', 'draggable'],
    phases: [
      { window: 'Swap Trigger', name: 'Front Card Drop-Back', detail: 'Slides front card downward and arcs it behind the stack with depth fade.' },
      { window: 'Cascade', name: 'Slot Promotion', detail: 'Promotes remaining cards smoothly forward along 3D perspective slots.' },
    ],
    codeSnippet: `import CardSwap from '@/components/inspo/reactbits/CardSwap'\n\nexport function Example({ items }) {\n  return <CardSwap items={items} width={230} height={175} pauseOnHover />\n}`,
  },
  {
    slug: 'magic-bento',
    urlCategory: 'components',
    title: 'Magic Bento',
    file: 'MagicBento.tsx',
    category: 'Cards',
    summary:
      'Interactive bento dashboard grid featuring global cursor spotlight, animated border glow, floating star particles, 3D card tilt, and magnetic pull.',
    durationSpec: '60fps global pointer spotlight + per-card magnetic tilt & stars',
    animationTech: 'CSS Spotlight Mask + Magnetic Tilt + Particle Canvas',
    tokens: ['enableSpotlight', 'enableBorderGlow', 'enableStars', 'enableMagnetism'],
    phases: [
      { window: 'Pointer Move', name: 'Spotlight & Border Illuminate', detail: 'Projects radial light cone across grid borders and card interiors.' },
      { window: 'Card Hover / Click', name: 'Tilt, Magnetism & Ripple', detail: 'Tilts hovered tile in 3D while releasing subtle ambient particles.' },
    ],
    codeSnippet: `import MagicBento from '@/components/inspo/reactbits/MagicBento'\n\nexport function Example() {\n  return <MagicBento columns={3} enableSpotlight enableBorderGlow enableStars enableTilt />\n}`,
  },
  {
    slug: 'border-glow',
    urlCategory: 'components',
    title: 'Border Glow',
    file: 'BorderGlow.tsx',
    category: 'Cards',
    summary:
      'Cursor-reactive iridescent conic-gradient border glow card with proximity-based edge sensitivity and soft outer bloom spill.',
    durationSpec: '60fps pointer angle tracking · edge proximity intensity falloff',
    animationTech: 'CSS Conic Gradient Mask + Pointer Proximity Math',
    tokens: ['edgeSensitivity 28', 'glowIntensity 1.1', 'coneSpread', 'borderRadius 22'],
    phases: [
      { window: 'Near Edge', name: 'Proximity Threshold Ramp', detail: 'Increases glow opacity as cursor approaches card perimeter.' },
      { window: 'Pointer Move', name: 'Conic Angle Sweep', detail: 'Rotates multi-hue gradient cone smoothly to track cursor angle.' },
    ],
    codeSnippet: `import BorderGlow from '@/components/inspo/reactbits/BorderGlow'\n\nexport function Example() {\n  return <BorderGlow borderRadius={22} glowIntensity={1.1}><div>Card</div></BorderGlow>\n}`,
  },
  {
    slug: 'tilted-card',
    urlCategory: 'components',
    title: 'Tilted Card',
    file: 'TiltedCard.tsx',
    category: 'Cards',
    summary:
      '3D spring-physics tilt card featuring layered parallax depth, dynamic specular edge & surface glare, floating tooltip badge, and click-to-flip back face.',
    durationSpec: '60fps spring tilt solver · 3D rotateY 180deg click flip',
    animationTech: 'CSS 3D Perspective + Spring RAF + Specular Glare',
    tokens: ['rotateAmplitude 14', 'flipOnClick', 'glare 0.45', 'TiltedCardLayer'],
    phases: [
      { window: 'Hover', name: 'Spring 3D Tilt & Glare', detail: 'Tilts card toward pointer with radial specular highlight and floating caption.' },
      { window: 'Click', name: '180deg Flip Reveal', detail: 'Rotates cleanly to display interactive backContent.' },
    ],
    codeSnippet: `import TiltedCard from '@/components/inspo/reactbits/TiltedCard'\n\nexport function Example({ imageSrc }) {\n  return <TiltedCard imageSrc={imageSrc} rotateAmplitude={14} flipOnClick glare={0.45} />\n}`,
  },
  {
    slug: 'chroma-grid',
    urlCategory: 'components',
    title: 'Chroma Grid',
    file: 'ChromaGrid.tsx',
    category: 'Cards',
    summary:
      'Tactile gallery grid coated in grayscale dimness until the pointer spotlight sweeps across cards to unveil vivid full-color artwork and accent washes.',
    durationSpec: 'Damped pointer spotlight mask · radial chroma reveal',
    animationTech: 'CSS Radial Mask + Damped RAF Pointer Tracking',
    tokens: ['radius 220px', 'grayscale reveal', 'borderGlow', 'accent wash'],
    phases: [
      { window: 'Idle', name: 'Muted Monochrome Field', detail: 'Presents grid cards in subtle dimmed grayscale contrast.' },
      { window: 'Pointer Sweep', name: 'Chromatic Spotlight', detail: 'Unveils full-color saturation and border accents inside cursor cone.' },
    ],
    codeSnippet: `import ChromaGrid from '@/components/inspo/reactbits/ChromaGrid'\n\nexport function Example({ items }) {\n  return <ChromaGrid items={items} columns={4} radius={220} />\n}`,
  },
  {
    slug: 'flowing-menu',
    urlCategory: 'components',
    title: 'Flowing Menu',
    file: 'FlowingMenu.tsx',
    category: 'Navigation',
    summary:
      'Full-width interactive menu list where hovering any row unveils a directional liquid marquee ribbon carrying scrolling typography and pill imagery.',
    durationSpec: 'Smooth edge-entry marquee band · continuous infinite track scroll',
    animationTech: 'RAF Marquee Loop + Directional Edge-Enter Reveal',
    tokens: ['direction alternate', 'speed 14', 'imageShape pill', 'dimInactive'],
    phases: [
      { window: 'Row Hover', name: 'Directional Band Unveil', detail: 'Slides marquee band in from the exact edge (top/bottom) where pointer entered.' },
      { window: 'Active Hold', name: 'Continuous Ribbon Scroll', detail: 'Loops high-contrast marquee text and rounded imagery seamlessly.' },
    ],
    codeSnippet: `import FlowingMenu from '@/components/inspo/reactbits/FlowingMenu'\n\nexport function Example({ items }) {\n  return <FlowingMenu items={items} speed={14} direction="alternate" />\n}`,
  },
  {
    slug: 'circular-gallery',
    urlCategory: 'components',
    title: 'Circular Gallery',
    file: 'CircularGallery.tsx',
    category: '3D Carousel',
    summary:
      'Interactive curved WebGL gallery with inertial wheel & drag scrolling, adjustable arc bend, rounded card shaders, and crisp SDF/canvas labels.',
    durationSpec: '60fps WebGL arc carousel · damped scrollEase 0.06',
    animationTech: 'WebGL Curved Plane Shaders + Drag & Wheel Inertia',
    tokens: ['bend 2.5', 'borderRadius 0.08', 'scrollEase 0.06', 'snap'],
    phases: [
      { window: 'Drag / Wheel', name: 'Inertial Arc Scroll', detail: 'Scrolls cards smoothly along a curved 3D circular arc with momentum.' },
      { window: 'Rest', name: 'Optional Snap & Depth Focus', detail: 'Aligns nearest card cleanly with subtle edge fade.' },
    ],
    codeSnippet: `import CircularGallery from '@/components/inspo/reactbits/CircularGallery'\n\nexport function Example({ items }) {\n  return <CircularGallery items={items} bend={2.5} borderRadius={0.08} />\n}`,
  },
  {
    slug: 'particle-text',
    urlCategory: 'text-animations',
    title: 'Particle Text',
    file: 'ParticleText.tsx',
    category: 'Text Animations',
    summary:
      'High-DPI canvas particle typography that gathers into crisp letterforms, repels away from the pointer, shifts gradient hue on motion, and bursts on click.',
    durationSpec: '60fps particle spring solver · gather intro & click burst',
    animationTech: 'HTML5 2D Canvas + Pixel-Sampled Particle Springs',
    tokens: ['intro gather', 'pointerRepel', 'clickBurst', 'highlightMode gradient'],
    phases: [
      { window: 'Mount', name: 'Particle Gather', detail: 'Assembles scattered particles cleanly into sampled glyph coordinates.' },
      { window: 'Hover / Click', name: 'Repel Field & Burst', detail: 'Deflects nearby particles radially and snaps back via spring velocity.' },
    ],
    codeSnippet: `import ParticleText from '@/components/inspo/reactbits/ParticleText'\n\nexport function Example() {\n  return <ParticleText text="INSPO" highlightColor="#38bdf8" clickBurst glow />\n}`,
  },
  {
    slug: 'text-pressure',
    urlCategory: 'text-animations',
    title: 'Text Pressure',
    file: 'TextPressure.tsx',
    category: 'Text Animations',
    summary:
      'Variable-font kinetic headline responding dynamically to cursor proximity by modulating character weight, width, italic slant, and color gradient.',
    durationSpec: '60fps per-glyph variable font interpolation + idle wave',
    animationTech: 'Variable Font Axes (wght/wdth/ital) + Proximity Falloff',
    tokens: ['font-variation-settings', 'weight & width', 'italic slant', 'clickRipple'],
    phases: [
      { window: 'Pointer Move', name: 'Proximity Axis Morph', detail: 'Computes distance from pointer to each glyph center and interpolates variable axes.' },
      { window: 'Idle', name: 'Subtle Wave Drift', detail: 'Gently breathes weight across characters when cursor is away.' },
    ],
    codeSnippet: `import TextPressure from '@/components/inspo/reactbits/TextPressure'\n\nexport function Example() {\n  return <TextPressure text="PRESSURE" flex weight width italic pressureColor="#38bdf8" />\n}`,
  },
  {
    slug: 'true-focus',
    urlCategory: 'text-animations',
    title: 'True Focus',
    file: 'TrueFocus.tsx',
    category: 'Text Animations',
    summary:
      'Motion-driven editorial headline that snaps an animated 4-corner focus frame sequentially across words while softly blurring unfocused terms.',
    durationSpec: '450ms spring bracket hop · 900ms focus dwell per word',
    animationTech: 'Motion (motion/react) + Dynamic Bounding-Box Reticle',
    tokens: ['focusStyle brackets', 'easing spring', 'blurAmount 4px', 'glowColor'],
    phases: [
      { window: '0ms – 450ms', name: 'Reticle Morph', detail: 'Springs corner frame smoothly to exact width, height, and position of next word.' },
      { window: 'Dwell', name: 'Selective Optical Blur', detail: 'Sharpens active word to 0px blur while softening surrounding words.' },
    ],
    codeSnippet: `import TrueFocus from '@/components/inspo/reactbits/TrueFocus'\n\nexport function Example() {\n  return <TrueFocus sentence="Precision Motion Focus" borderColor="#38bdf8" easing="spring" />\n}`,
  },
  {
    slug: 'fuzzy-text',
    urlCategory: 'text-animations',
    title: 'Fuzzy Text',
    file: 'FuzzyText.tsx',
    category: 'Text Animations',
    summary:
      'Offscreen-rendered high-frequency horizontal scanline glitch typography with multi-channel RGB split, hover intensity boost, and click burst.',
    durationSpec: '60fps scanline slice displacement · hover & click glitch burst',
    animationTech: 'HTML5 Canvas Scanline Slicing + RGB Channel Split',
    tokens: ['baseIntensity 0.14', 'hoverIntensity 0.55', 'gradient 3-stop', 'clickEffect'],
    phases: [
      { window: 'Idle', name: 'Micro-Jitter Hum', detail: 'Applies subtle horizontal scanline offsets to rendered gradient text.' },
      { window: 'Hover / Click', name: 'Glitch Burst', detail: 'Ramps displacement amplitude and RGB channel separation.' },
    ],
    codeSnippet: `import FuzzyText from '@/components/inspo/reactbits/FuzzyText'\n\nexport function Example() {\n  return <FuzzyText gradient={['#38bdf8', '#a855f7', '#ec4899']} clickEffect>KINETIC</FuzzyText>\n}`,
  },
  {
    slug: 'ascii-text',
    urlCategory: 'text-animations',
    title: 'ASCII Text',
    file: 'ASCIIText.tsx',
    category: 'Text Animations',
    summary:
      'WebGL2 glyph-atlas shader transforming bold typography into a live colorful ASCII character matrix with sinusoidal waves, chromatic tilt, and click ripples.',
    durationSpec: '60fps WebGL2 glyph atlas quantization · interactive tilt & ripple',
    animationTech: 'WebGL2 Fragment Shader + Procedural ASCII Glyph Atlas',
    tokens: ['asciiFontSize 9', '3-color ramp', 'interactive tilt', 'clickRipple'],
    phases: [
      { window: 'Continuous', name: 'Wave & Glyph Mapping', detail: 'Maps displaced text luminance onto density-sorted ASCII glyph tiles.' },
      { window: 'Hover / Click', name: 'Chromatic Tilt & Ripple', detail: 'Tilts plane and radiates scramble ripples across ASCII cells.' },
    ],
    codeSnippet: `import ASCIIText from '@/components/inspo/reactbits/ASCIIText'\n\nexport function Example() {\n  return <ASCIIText text="RAW" colors={['#38bdf8', '#a855f7', '#ec4899']} clickRipple />\n}`,
  },
]

export const REACT_BITS_FLAGSHIP_SPECS: InspoComponentSpec[] = FLAGSHIP_SEEDS.map((s) => ({
  id: `inspo--rb-${s.slug}` as InspoComponentSpec['id'],
  title: s.title,
  filePath: `src/components/inspo/reactbits/${s.file}`,
  category: s.category,
  creatorAttribution: 'David Haz (@DavidHDev) · React Bits (MIT + Commons Clause v1.0)',
  inspiredByUrl: `https://reactbits.dev/c/${s.urlCategory}/${s.slug}`,
  provenanceLabel: 'Direct Source · React Bits (Personal App Copy)',
  summary: s.summary,
  durationSpec: s.durationSpec,
  animationTech: s.animationTech,
  tokens: s.tokens,
  phases: s.phases,
  codeSnippet: s.codeSnippet,
}))
