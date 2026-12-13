import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Download, Heart, Pause, Play, RotateCcw, Sparkles, Trash2 } from 'lucide-react'

export type DustPhase = 'generating' | 'revealing' | 'ready' | 'disintegrating' | 'empty'

interface DustParticleDeletionProps {
  /** Enable automatic 10-second loop demonstration on mount */
  autoPlayLoop?: boolean
  /** Callback when liked state toggles */
  onLikeChange?: (liked: boolean) => void
  /** Callback when deletion finishes */
  onDeleted?: () => void
  /** Optional className for outer stage wrapper */
  className?: string
}

const STAGE_SIZE = 540
const CARD_W = 210
const CARD_H = 350
const CARD_R = 20
const CARD_X = (STAGE_SIZE - CARD_W) / 2
const CARD_Y = (STAGE_SIZE - CARD_H) / 2

/** Deterministic smooth 2D FBM noise (shared shape with GLSL shader) */
function fract(n: number): number {
  return n - Math.floor(n)
}
function valueNoise2D(x: number, y: number): number {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const h = (ix: number, iy: number) => fract(Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123)
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const a = h(xi, yi)
  const b = h(xi + 1, yi)
  const c = h(xi, yi + 1)
  const d = h(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
function fbmNoise(x: number, y: number): number {
  return (
    0.55 * valueNoise2D(x, y) +
    0.30 * valueNoise2D(x * 2.13 + 3.7, y * 2.13 - 1.9) +
    0.15 * valueNoise2D(x * 4.41 - 2.3, y * 4.41 + 5.1)
  )
}

/**
 * Generates an editorial portrait onto a 210x350 offscreen canvas with the
 * atmospheric overcast sky (#D8DADC), olive-gold jacket (#7D722B/#9A8B38),
 * warm rim-lit skin (#C99A7E), brown ridge (#6B5344), and deep shadows (#1E1E22).
 */
function buildPortraitOffscreenCanvas(): HTMLCanvasElement {
  const off = document.createElement('canvas')
  off.width = CARD_W
  off.height = CARD_H
  const ctx = off.getContext('2d')!

  // 1. Overcast atmospheric mist sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, CARD_H)
  skyGrad.addColorStop(0, '#DFE1E3')
  skyGrad.addColorStop(0.38, '#D2D5D8')
  skyGrad.addColorStop(0.68, '#8E7F6E')
  skyGrad.addColorStop(1, '#2D241E')
  ctx.fillStyle = skyGrad
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // Luminous upper-left sky diffused glow
  const skyGlow = ctx.createRadialGradient(CARD_W * 0.24, CARD_H * 0.24, 6, CARD_W * 0.28, CARD_H * 0.3, 175)
  skyGlow.addColorStop(0, 'rgba(255, 255, 255, 0.85)')
  skyGlow.addColorStop(0.5, 'rgba(232, 234, 236, 0.42)')
  skyGlow.addColorStop(1, 'rgba(216, 218, 220, 0)')
  ctx.fillStyle = skyGlow
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // Soft distant cloud wisps
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)'
  ctx.beginPath()
  ctx.ellipse(CARD_W * 0.72, CARD_H * 0.22, 65, 22, -0.15, 0, Math.PI * 2)
  ctx.fill()

  // Warm brown hillside horizon
  ctx.fillStyle = '#6B5344'
  ctx.beginPath()
  ctx.moveTo(0, CARD_H * 0.63)
  ctx.bezierCurveTo(CARD_W * 0.3, CARD_H * 0.56, CARD_W * 0.65, CARD_H * 0.58, CARD_W, CARD_H * 0.67)
  ctx.lineTo(CARD_W, CARD_H)
  ctx.lineTo(0, CARD_H)
  ctx.closePath()
  ctx.fill()

  // Dark foreground slope
  ctx.fillStyle = '#201B18'
  ctx.beginPath()
  ctx.moveTo(0, CARD_H * 0.77)
  ctx.quadraticCurveTo(CARD_W * 0.48, CARD_H * 0.71, CARD_W, CARD_H * 0.8)
  ctx.lineTo(CARD_W, CARD_H)
  ctx.lineTo(0, CARD_H)
  ctx.closePath()
  ctx.fill()

  // 2. Olive-gold wool coat & structured shoulders
  const coatGrad = ctx.createLinearGradient(CARD_W * 0.16, CARD_H * 0.46, CARD_W * 0.86, CARD_H)
  coatGrad.addColorStop(0, '#A5943C')
  coatGrad.addColorStop(0.35, '#86782E')
  coatGrad.addColorStop(0.75, '#463F1A')
  coatGrad.addColorStop(1, '#19191C')
  ctx.fillStyle = coatGrad
  ctx.beginPath()
  ctx.moveTo(CARD_W * 0.12, CARD_H)
  ctx.bezierCurveTo(CARD_W * 0.14, CARD_H * 0.62, CARD_W * 0.24, CARD_H * 0.51, CARD_W * 0.38, CARD_H * 0.485)
  ctx.lineTo(CARD_W * 0.64, CARD_H * 0.485)
  ctx.bezierCurveTo(CARD_W * 0.79, CARD_H * 0.51, CARD_W * 0.88, CARD_H * 0.62, CARD_W * 0.91, CARD_H)
  ctx.closePath()
  ctx.fill()

  // Deep dark turtleneck & coat inner shadow
  ctx.fillStyle = '#1E1E22'
  ctx.beginPath()
  ctx.moveTo(CARD_W * 0.42, CARD_H * 0.48)
  ctx.lineTo(CARD_W * 0.58, CARD_H * 0.48)
  ctx.lineTo(CARD_W * 0.53, CARD_H)
  ctx.lineTo(CARD_W * 0.44, CARD_H)
  ctx.closePath()
  ctx.fill()

  // Collar fold highlights (#C5B258)
  ctx.strokeStyle = 'rgba(218, 200, 122, 0.58)'
  ctx.lineWidth = 3.5
  ctx.beginPath()
  ctx.moveTo(CARD_W * 0.17, CARD_H * 0.85)
  ctx.bezierCurveTo(CARD_W * 0.19, CARD_H * 0.58, CARD_W * 0.28, CARD_H * 0.5, CARD_W * 0.41, CARD_H * 0.49)
  ctx.stroke()

  // Coat lapel stitch shadow
  ctx.fillStyle = 'rgba(20, 20, 24, 0.35)'
  ctx.beginPath()
  ctx.moveTo(CARD_W * 0.32, CARD_H * 0.54)
  ctx.lineTo(CARD_W * 0.44, CARD_H * 0.76)
  ctx.lineTo(CARD_W * 0.36, CARD_H * 0.78)
  ctx.closePath()
  ctx.fill()

  // 3. Neck & Portrait Head (#C99A7E / #E1B69C)
  ctx.fillStyle = '#9D7159'
  ctx.fillRect(CARD_W * 0.435, CARD_H * 0.415, CARD_W * 0.13, CARD_H * 0.085)

  const skinGrad = ctx.createRadialGradient(CARD_W * 0.46, CARD_H * 0.33, 4, CARD_W * 0.51, CARD_H * 0.35, 34)
  skinGrad.addColorStop(0, '#E7BCA3')
  skinGrad.addColorStop(0.52, '#C99A7E')
  skinGrad.addColorStop(1, '#7C5440')
  ctx.fillStyle = skinGrad
  ctx.beginPath()
  ctx.ellipse(CARD_W * 0.5, CARD_H * 0.345, 22, 28.5, 0, 0, Math.PI * 2)
  ctx.fill()

  // Textured dark hair (#1E1E22)
  ctx.fillStyle = '#1E1E22'
  ctx.beginPath()
  ctx.ellipse(CARD_W * 0.5, CARD_H * 0.275, 24.5, 19, -0.08, Math.PI * 0.88, Math.PI * 2.12)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(CARD_W * 0.58, CARD_H * 0.32, 9.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(CARD_W * 0.41, CARD_H * 0.315, 7, 0, Math.PI * 2)
  ctx.fill()

  // Subtle rim-lit cheekbone & gaze shadow
  ctx.fillStyle = 'rgba(24, 22, 24, 0.55)'
  ctx.beginPath()
  ctx.ellipse(CARD_W * 0.455, CARD_H * 0.34, 3.2, 1.7, 0, 0, Math.PI * 2)
  ctx.ellipse(CARD_W * 0.545, CARD_H * 0.34, 3.2, 1.7, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(130, 78, 62, 0.55)'
  ctx.fillRect(CARD_W * 0.465, CARD_H * 0.395, CARD_W * 0.07, 2)

  // Organic film grain so sampled particles vary naturally across skies & fabric
  const imgData = ctx.getImageData(0, 0, CARD_W, CARD_H)
  const d = imgData.data
  for (let i = 0; i < d.length; i += 4) {
    const grain = (Math.random() - 0.5) * 16
    d[i] = Math.max(0, Math.min(255, d[i] + grain))
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + grain))
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + grain))
  }
  ctx.putImageData(imgData, 0, 0)

  // Soft bottom edge dark vignette
  const vig = ctx.createLinearGradient(0, CARD_H * 0.66, 0, CARD_H)
  vig.addColorStop(0, 'rgba(0,0,0,0)')
  vig.addColorStop(1, 'rgba(8,8,10,0.48)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  return off
}

// ── GLSL SHADERS (Dual-Pass GPU Pipeline) ──

const QUAD_VERT = /* glsl */ `
attribute vec2 aPos;
varying vec2 vStageUv;
void main() {
  vStageUv = aPos * 0.5 + 0.5;
  vStageUv.y = 1.0 - vStageUv.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

const CARD_FRAG = /* glsl */ `
precision highp float;

varying vec2 vStageUv;

uniform float uTime;
uniform float uPhase;         // 0=generating, 1=revealing, 2=ready, 3=disintegrating, 4=empty
uniform float uProgress;      // 0..1 generating ring progress
uniform float uReveal;        // 0..1 directional blur clear progress
uniform float uSweep;         // -0.05..1.15 left-to-right erosion sweep
uniform float uRipple;        // 0..1 border vibration shimmer before sweep
uniform vec4 uCardBounds;     // x, y, w, h normalized in [0..1] stage space
uniform float uCardRadius;    // normalized corner radius in stage space
uniform sampler2D uPortrait;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  return 0.55 * vnoise(p) +
         0.30 * vnoise(p * 2.13 + vec2(3.7, -1.9)) +
         0.15 * vnoise(p * 4.41 + vec2(-2.3, 5.1));
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  if (uPhase > 3.5) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec2 center = uCardBounds.xy + uCardBounds.zw * 0.5;
  vec2 halfSize = uCardBounds.zw * 0.5;
  vec2 p = vStageUv - center;

  // Local UV inside card [0..1]
  vec2 cardUv = (vStageUv - uCardBounds.xy) / uCardBounds.zw;

  // Fluid organic corner warp on early spawn + border ripple before deletion
  vec2 warpOffset = vec2(0.0);
  if (uPhase < 0.5) {
    float spawnEase = 1.0 - smoothstep(0.0, 0.45, uProgress);
    float cornerInfluence = smoothstep(0.4, 1.0, -cardUv.x + 1.0) * smoothstep(0.4, 1.0, 1.0 - cardUv.y);
    warpOffset = vec2(sin(uTime * 3.1), cos(uTime * 2.7)) * 0.008 * spawnEase * cornerInfluence;
  } else if (uPhase > 2.5 && uRipple > 0.0) {
    float topMask = smoothstep(0.35, 0.0, cardUv.y);
    warpOffset.y = sin(cardUv.x * 58.0 + uTime * 75.0) * 0.0025 * uRipple * topMask;
    warpOffset.x = cos(cardUv.y * 42.0 + uTime * 68.0) * 0.0018 * uRipple;
  }

  float dist = sdRoundBox(p + warpOffset, halfSize, uCardRadius);
  float cardMask = 1.0 - smoothstep(-0.0022, 0.0022, dist);

  // Subtle ambient aurora glow spilling softly outside card during generation
  if (uPhase < 0.5) {
    float outerHalo = exp(-max(dist, 0.0) * 42.0) * 0.36 * (1.0 - smoothstep(0.84, 1.0, uProgress));
    vec2 aUv = cardUv + vec2(sin(uTime * 0.8), cos(uTime * 0.7)) * 0.14;
    vec3 gold   = vec3(0.961, 0.773, 0.420);
    vec3 pink   = vec3(0.910, 0.471, 0.659);
    vec3 purple = vec3(0.608, 0.431, 0.890);
    vec3 cyan   = vec3(0.298, 0.765, 0.851);

    float w1 = exp(-length(aUv - vec2(0.22 + 0.12*sin(uTime*0.9), 0.22 + 0.1*cos(uTime*0.7))) * 2.4);
    float w2 = exp(-length(aUv - vec2(0.75 - 0.1*cos(uTime*0.8), 0.34 + 0.12*sin(uTime*0.6))) * 2.3);
    float w3 = exp(-length(aUv - vec2(0.35 + 0.1*sin(uTime*0.65), 0.76 - 0.1*cos(uTime*0.85))) * 2.2);
    float w4 = exp(-length(aUv - vec2(0.76 - 0.08*sin(uTime*0.75), 0.82)) * 2.4);

    vec3 aurora = gold * w1 + cyan * w2 + purple * w3 + pink * w4;
    float auroraFade = 1.0 - smoothstep(0.86, 1.0, uProgress);

    // Base dark card (#1E1E1E) + fluid aurora swirls + twinkling star sparkles
    vec3 cardCol = vec3(0.118, 0.118, 0.122) + aurora * 0.68 * auroraFade;

    // Fine GPU sparkles
    vec2 spGrid = cardUv * vec2(18.0, 30.0);
    vec2 spCell = floor(spGrid);
    vec2 spF = fract(spGrid) - 0.5;
    float rnd = hash21(spCell);
    if (rnd > 0.88) {
      float twinkle = 0.5 + 0.5 * sin(uTime * (2.5 + rnd * 4.0) + rnd * 28.0);
      float dotS = smoothstep(0.16, 0.02, length(spF));
      cardCol += mix(cyan, gold, fract(rnd * 13.7)) * dotS * twinkle * auroraFade * 0.9;
    }

    vec3 haloCol = aurora * outerHalo;
    vec3 finalCol = mix(haloCol, cardCol, cardMask);
    float finalAlpha = max(outerHalo, cardMask);
    gl_FragColor = vec4(finalCol, clamp(finalAlpha, 0.0, 1.0));
    return;
  }

  if (cardMask < 0.005) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Phase 1: Chromatic directional blur wipe (top-left -> bottom-right)
  vec3 texCol = vec3(0.0);
  if (uPhase < 1.5) {
    float sweepMask = clamp((uReveal * 1.45) - (cardUv.x * 0.45 + cardUv.y * 0.55), 0.0, 1.0);
    float blurAmt = (1.0 - smoothstep(0.0, 1.0, sweepMask)) * 0.032;

    if (blurAmt > 0.001) {
      vec3 acc = vec3(0.0);
      for (int i = -2; i <= 2; i++) {
        float fi = float(i);
        vec2 off = vec2(fi * blurAmt * 0.75, fi * blurAmt * 1.15);
        float r = texture2D(uPortrait, clamp(cardUv + off * 1.18, 0.002, 0.998)).r;
        float g = texture2D(uPortrait, clamp(cardUv + off, 0.002, 0.998)).g;
        float b = texture2D(uPortrait, clamp(cardUv + off * 0.82, 0.002, 0.998)).b;
        acc += vec3(r, g, b);
      }
      texCol = acc / 5.0;
    } else {
      texCol = texture2D(uPortrait, clamp(cardUv, 0.002, 0.998)).rgb;
    }
    float fadeIn = smoothstep(0.0, 0.35, uReveal);
    vec3 baseDark = vec3(0.118, 0.118, 0.122);
    texCol = mix(baseDark, texCol, fadeIn);
  } else if (uPhase < 2.5) {
    // Phase 2: Crisp Ready Portrait
    texCol = texture2D(uPortrait, clamp(cardUv, 0.002, 0.998)).rgb;
  } else {
    // Phase 3: Disintegrating intact fragment region (erodes strictly left -> right matching vertex shader!)
    float n = fbm(vec2(cardUv.x * 8.82, cardUv.y * 14.7));
    float threshold = cardUv.x * 0.72 + n * 0.28;
    if (threshold <= uSweep) {
      gl_FragColor = vec4(0.0);
      return;
    }
    texCol = texture2D(uPortrait, clamp(cardUv, 0.002, 0.998)).rgb;
    // Subtle luminous ionization glint along exact tearing boundary
    float edgeDist = threshold - uSweep;
    float sparkEdge = smoothstep(0.022, 0.0, edgeDist);
    texCol += vec3(0.95, 0.85, 0.65) * sparkEdge * 0.18;
  }

  // Hairline 1px inner sheen rim
  float borderRim = smoothstep(-0.004, 0.0, dist) * cardMask;
  texCol = mix(texCol, texCol + vec3(0.09), borderRim);

  gl_FragColor = vec4(texCol, cardMask);
}
`

const PARTICLE_VERT = /* glsl */ `
precision highp float;

attribute vec2 aOrigin;      // normalized stage coords [0..1]
attribute vec3 aColor;       // sampled RGB from portrait
attribute float aThreshold;  // normalized erosion trigger [0..1]
attribute vec4 aRand;        // [seed1, speedVar, sizeVar, lifeVar]

uniform float uSweep;
uniform float uSweepDuration;
uniform float uDisintegrateTime;
uniform float uRipple;
uniform float uDpr;
uniform float uStagePx;

varying vec3 vColor;
varying float vAlpha;

void main() {
  if (uRipple > 0.0 || uSweep <= aThreshold) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }

  // Exact timestamp when the sweep crossed this pixel
  float releaseTime = aThreshold * uSweepDuration;
  float age = max(0.0, uDisintegrateTime - releaseTime);
  float maxLife = mix(1.25, 1.95, aRand.w);
  float lifeFrac = age / maxLife;

  if (lifeFrac >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }

  // Upward buoyancy + slight leftward drift + smooth curl turbulence in stage space
  float phase = aRand.x * 6.2831853;
  float curlFreq = 2.6 + aRand.y * 1.6;
  vec2 curl = vec2(
    sin(age * curlFreq + phase) * 0.022 + sin(age * 4.7 + phase * 1.9) * 0.009,
    cos(age * (curlFreq * 0.85) + phase) * 0.015
  );

  // Dominant upward (-y in canvas coords, +y in GL clip coords) and mild leftward (-x) drift
  vec2 vel = vec2(
    -0.048 - aRand.y * 0.072,
    -0.115 - aRand.y * 0.145
  );

  // Buoyant acceleration upward over life
  vec2 pos = aOrigin + vel * age + vec2(-0.008, -0.026) * (age * age) + curl * smoothstep(0.0, 0.45, age);

  // Convert top-left stage uv [0..1] to GL clip space [-1..1]
  vec2 clip = vec2(pos.x * 2.0 - 1.0, (1.0 - pos.y) * 2.0 - 1.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  // Crisp sub-pixel micro-grains matching high-density dust reference
  float grainSize = mix(1.35, 2.35, aRand.z) * (1.0 - 0.35 * lifeFrac);
  gl_PointSize = grainSize * uDpr * (uStagePx / 540.0);

  vColor = aColor;
  vAlpha = pow(max(0.0, 1.0 - lifeFrac), 1.55);
}
`

const PARTICLE_FRAG = /* glsl */ `
precision mediump float;

varying vec3 vColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.005) discard;
  float d = length(gl_PointCoord - vec2(0.5));
  float circle = 1.0 - smoothstep(0.28, 0.5, d);
  gl_FragColor = vec4(vColor, vAlpha * circle);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const s = gl.createShader(type)!
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(s)
    gl.deleteShader(s)
    throw new Error(`WebGL shader error: ${info}`)
  }
  return s
}

function linkProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc)
  const prog = gl.createProgram()!
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog)
    gl.deleteProgram(prog)
    throw new Error(`WebGL program error: ${info}`)
  }
  return prog
}

export function DustParticleDeletion({
  autoPlayLoop = true,
  onLikeChange,
  onDeleted,
  className = '',
}: DustParticleDeletionProps) {
  const [phase, setPhase] = useState<DustPhase>('generating')
  const [progress, setProgress] = useState(0)
  const [liked, setLiked] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [trashHovered, setTrashHovered] = useState(false)
  const [isLooping, setIsLooping] = useState(autoPlayLoop)
  const [downloadFeedback, setDownloadFeedback] = useState(false)
  const [particleCount, setParticleCount] = useState(0)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const portraitCanvasRef = useRef<HTMLCanvasElement | null>(null)

  const phaseRef = useRef<DustPhase>('generating')
  const timingRef = useRef({
    seqStart: 0,
    disintegrateStart: 0,
    progress: 0,
    reveal: 0,
    sweep: -0.05,
    ripple: 0,
  })

  const glStateRef = useRef<{
    gl: WebGLRenderingContext
    quadProg: WebGLProgram
    quadBuf: WebGLBuffer
    partProg: WebGLProgram
    originBuf: WebGLBuffer
    colorBuf: WebGLBuffer
    threshBuf: WebGLBuffer
    randBuf: WebGLBuffer
    count: number
    texture: WebGLTexture
    dpr: number
  } | null>(null)

  const getPortraitCanvas = useCallback(() => {
    if (!portraitCanvasRef.current) {
      portraitCanvasRef.current = buildPortraitOffscreenCanvas()
    }
    return portraitCanvasRef.current
  }, [])

  const setPhaseSync = useCallback((next: DustPhase) => {
    phaseRef.current = next
    setPhase(next)
  }, [])

  const startGenerationSequence = useCallback(() => {
    timingRef.current.seqStart = performance.now()
    timingRef.current.progress = 0
    timingRef.current.reveal = 0
    timingRef.current.sweep = -0.05
    timingRef.current.ripple = 0
    setProgress(0)
    setPhaseSync('generating')
  }, [setPhaseSync])

  const triggerDeletion = useCallback(() => {
    if (phaseRef.current === 'disintegrating' || phaseRef.current === 'empty') return
    setHovered(false)
    setTrashHovered(false)
    timingRef.current.disintegrateStart = performance.now()
    timingRef.current.sweep = -0.05
    timingRef.current.ripple = 1
    setPhaseSync('disintegrating')
  }, [setPhaseSync])

  /** Initialize WebGL2 / WebGL1 GPU shaders + 70k+ rounded-card dust particles */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const offscreen = getPortraitCanvas()

    const gl =
      (canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false }) as
        | WebGLRenderingContext
        | null) ??
      (canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }) as
        | WebGLRenderingContext
        | null)

    if (!gl) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = STAGE_SIZE * dpr
    canvas.height = STAGE_SIZE * dpr

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const quadProg = linkProgram(gl, QUAD_VERT, CARD_FRAG)
    const partProg = linkProgram(gl, PARTICLE_VERT, PARTICLE_FRAG)

    const quadBuf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    // Upload portrait offscreen canvas to WebGLTexture
    const texture = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offscreen)

    // Sample every 1x1 pixel inside the 210x350 rounded card (~73,000+ GPU vertices!)
    const offCtx = offscreen.getContext('2d')!
    const img = offCtx.getImageData(0, 0, CARD_W, CARD_H).data

    const origins: number[] = []
    const colors: number[] = []
    const thresholds: number[] = []
    const rands: number[] = []

    for (let ly = 0; ly < CARD_H; ly++) {
      for (let lx = 0; lx < CARD_W; lx++) {
        const dx = Math.max(CARD_R - lx, 0, lx - (CARD_W - CARD_R))
        const dy = Math.max(CARD_R - ly, 0, ly - (CARD_H - CARD_R))
        if (dx * dx + dy * dy > CARD_R * CARD_R) continue

        const idx = (ly * CARD_W + lx) * 4
        if (img[idx + 3] < 20) continue

        const u = (lx + 0.5) / CARD_W
        const v = (ly + 0.5) / CARD_H

        origins.push((CARD_X + lx + 0.5) / STAGE_SIZE, (CARD_Y + ly + 0.5) / STAGE_SIZE)
        colors.push(img[idx] / 255, img[idx + 1] / 255, img[idx + 2] / 255)

        const n = fbmNoise(u * 8.82, v * 14.7)
        thresholds.push(u * 0.72 + n * 0.28)

        rands.push(Math.random(), Math.random(), Math.random(), Math.random())
      }
    }

    const makeBuf = (arr: number[]) => {
      const b = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW)
      return b
    }

    const originBuf = makeBuf(origins)
    const colorBuf = makeBuf(colors)
    const threshBuf = makeBuf(thresholds)
    const randBuf = makeBuf(rands)
    const count = thresholds.length
    setParticleCount(count)

    glStateRef.current = {
      gl,
      quadProg,
      quadBuf,
      partProg,
      originBuf,
      colorBuf,
      threshBuf,
      randBuf,
      count,
      texture,
      dpr,
    }

    // Uniforms & Locations cache
    const qPos = gl.getAttribLocation(quadProg, 'aPos')
    const qTime = gl.getUniformLocation(quadProg, 'uTime')
    const qPhase = gl.getUniformLocation(quadProg, 'uPhase')
    const qProg = gl.getUniformLocation(quadProg, 'uProgress')
    const qRev = gl.getUniformLocation(quadProg, 'uReveal')
    const qSweep = gl.getUniformLocation(quadProg, 'uSweep')
    const qRip = gl.getUniformLocation(quadProg, 'uRipple')
    const qBounds = gl.getUniformLocation(quadProg, 'uCardBounds')
    const qRad = gl.getUniformLocation(quadProg, 'uCardRadius')
    const qTex = gl.getUniformLocation(quadProg, 'uPortrait')

    const pOrig = gl.getAttribLocation(partProg, 'aOrigin')
    const pCol = gl.getAttribLocation(partProg, 'aColor')
    const pThr = gl.getAttribLocation(partProg, 'aThreshold')
    const pRand = gl.getAttribLocation(partProg, 'aRand')
    const pSweep = gl.getUniformLocation(partProg, 'uSweep')
    const pSweepDur = gl.getUniformLocation(partProg, 'uSweepDuration')
    const pDisTime = gl.getUniformLocation(partProg, 'uDisintegrateTime')
    const pRip = gl.getUniformLocation(partProg, 'uRipple')
    const pDpr = gl.getUniformLocation(partProg, 'uDpr')
    const pStagePx = gl.getUniformLocation(partProg, 'uStagePx')

    timingRef.current.seqStart = performance.now()

    let rafId = 0
    const GEN_MS = 3400
    const REV_MS = 1350
    const RIPPLE_MS = 120
    const SWEEP_SEC = 0.95
    const TOTAL_DIS_SEC = 2.85

    const renderLoop = (now: number) => {
      const tState = timingRef.current
      const curPhase = phaseRef.current

      if (curPhase === 'generating' || curPhase === 'revealing') {
        const elapsed = now - tState.seqStart
        if (elapsed < GEN_MS) {
          const raw = Math.min(1, elapsed / GEN_MS)
          const eased = 1 - Math.pow(1 - raw, 2.2)
          tState.progress = eased
          const pct = Math.min(100, Math.round(eased * 100))
          setProgress((prev) => (prev === pct ? prev : pct))
          if (curPhase !== 'generating') setPhaseSync('generating')
        } else if (elapsed < GEN_MS + REV_MS) {
          tState.progress = 1
          setProgress((prev) => (prev === 100 ? prev : 100))
          const rt = (elapsed - GEN_MS) / REV_MS
          tState.reveal = 1 - Math.pow(1 - rt, 3)
          if (curPhase !== 'revealing') setPhaseSync('revealing')
        } else {
          tState.reveal = 1
          setPhaseSync('ready')
        }
      } else if (curPhase === 'disintegrating') {
        const dElapsed = now - tState.disintegrateStart
        if (dElapsed < RIPPLE_MS) {
          tState.ripple = 1
          tState.sweep = -0.05
        } else {
          tState.ripple = 0
          const disSec = (dElapsed - RIPPLE_MS) / 1000
          tState.sweep = Math.min(1.12, disSec / SWEEP_SEC)
          if (disSec >= TOTAL_DIS_SEC) {
            setPhaseSync('empty')
            onDeleted?.()
          }
        }
      }

      const phaseNum =
        phaseRef.current === 'generating'
          ? 0
          : phaseRef.current === 'revealing'
            ? 1
            : phaseRef.current === 'ready'
              ? 2
              : phaseRef.current === 'disintegrating'
                ? 3
                : 4

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)

      // Pass 1: Rounded Card Fragment Shader
      if (phaseNum < 4) {
        gl.useProgram(quadProg)
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
        gl.enableVertexAttribArray(qPos)
        gl.vertexAttribPointer(qPos, 2, gl.FLOAT, false, 0, 0)

        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.uniform1i(qTex, 0)

        gl.uniform1f(qTime, now * 0.001)
        gl.uniform1f(qPhase, phaseNum)
        gl.uniform1f(qProg, tState.progress)
        gl.uniform1f(qRev, tState.reveal)
        gl.uniform1f(qSweep, tState.sweep)
        gl.uniform1f(qRip, tState.ripple)
        gl.uniform4f(
          qBounds,
          CARD_X / STAGE_SIZE,
          CARD_Y / STAGE_SIZE,
          CARD_W / STAGE_SIZE,
          CARD_H / STAGE_SIZE
        )
        gl.uniform1f(qRad, CARD_R / STAGE_SIZE)
        gl.drawArrays(gl.TRIANGLES, 0, 6)
        gl.disableVertexAttribArray(qPos)
      }

      // Pass 2: GPU Dust Particle Shader (~72k vertices)
      if (phaseNum === 3 && tState.ripple === 0) {
        const disSec = Math.max(0, (now - tState.disintegrateStart - RIPPLE_MS) / 1000)
        gl.useProgram(partProg)

        const bindAttr = (loc: number, buf: WebGLBuffer, size: number) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, buf)
          gl.enableVertexAttribArray(loc)
          gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0)
        }
        bindAttr(pOrig, originBuf, 2)
        bindAttr(pCol, colorBuf, 3)
        bindAttr(pThr, threshBuf, 1)
        bindAttr(pRand, randBuf, 4)

        gl.uniform1f(pSweep, tState.sweep)
        gl.uniform1f(pSweepDur, SWEEP_SEC)
        gl.uniform1f(pDisTime, disSec)
        gl.uniform1f(pRip, tState.ripple)
        gl.uniform1f(pDpr, dpr)
        gl.uniform1f(pStagePx, canvas.clientWidth || STAGE_SIZE)

        gl.drawArrays(gl.POINTS, 0, count)

        gl.disableVertexAttribArray(pOrig)
        gl.disableVertexAttribArray(pCol)
        gl.disableVertexAttribArray(pThr)
        gl.disableVertexAttribArray(pRand)
      }

      rafId = requestAnimationFrame(renderLoop)
    }

    rafId = requestAnimationFrame(renderLoop)

    return () => {
      cancelAnimationFrame(rafId)
      gl.deleteBuffer(quadBuf)
      gl.deleteBuffer(originBuf)
      gl.deleteBuffer(colorBuf)
      gl.deleteBuffer(threshBuf)
      gl.deleteBuffer(randBuf)
      gl.deleteTexture(texture)
      gl.deleteProgram(quadProg)
      gl.deleteProgram(partProg)
      glStateRef.current = null
    }
  }, [getPortraitCanvas, onDeleted, setPhaseSync])

  /** Optional auto-demo loop matching the 10-second loop cadence */
  useEffect(() => {
    if (!isLooping) return
    if (phase === 'ready') {
      const hoverTimer = setTimeout(() => setHovered(true), 650)
      const trashHoverTimer = setTimeout(() => setTrashHovered(true), 1250)
      const deleteTimer = setTimeout(() => triggerDeletion(), 1850)
      return () => {
        clearTimeout(hoverTimer)
        clearTimeout(trashHoverTimer)
        clearTimeout(deleteTimer)
      }
    }
    if (phase === 'empty') {
      const restartTimer = setTimeout(() => startGenerationSequence(), 550)
      return () => clearTimeout(restartTimer)
    }
  }, [isLooping, phase, startGenerationSequence, triggerDeletion])

  const handleDownload = () => {
    const off = getPortraitCanvas()
    const url = off.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = url
    link.download = 'dust-particle-portrait.png'
    link.click()
    setDownloadFeedback(true)
    setTimeout(() => setDownloadFeedback(false), 1600)
  }

  const handleToggleLike = () => {
    setLiked((prev) => {
      const next = !prev
      onLikeChange?.(next)
      return next
    })
  }

  const circumference = 2 * Math.PI * 26
  const strokeOffset = circumference * (1 - progress / 100)
  const isGeneratingLabel = progress >= 72
  const statusText = isGeneratingLabel ? 'Generating...' : 'Processing...'

  const cardBoundsPct = useMemo(
    () => ({
      left: `${(CARD_X / STAGE_SIZE) * 100}%`,
      top: `${(CARD_Y / STAGE_SIZE) * 100}%`,
      width: `${(CARD_W / STAGE_SIZE) * 100}%`,
      height: `${(CARD_H / STAGE_SIZE) * 100}%`,
    }),
    []
  )

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#121212] p-4 sm:p-6 select-none ${className}`}
      style={{
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* Square 1:1 WebGL Stage Container */}
      <div className="relative flex w-full max-w-[540px] aspect-square items-center justify-center">
        {/* Live Dual-Pass WebGL Shader Canvas */}
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Interactive Overlay Positioned Exactly Over Card Bounds */}
        {phase !== 'disintegrating' && phase !== 'empty' && (
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => {
              setHovered(false)
              setTrashHovered(false)
            }}
            className="absolute z-10 flex items-center justify-center"
            style={{
              ...cardBoundsPct,
              borderRadius: '20px',
            }}
          >
            {/* Progress Ring + Shimmer Status Overlay during WebGL Aurora Phase */}
            {phase === 'generating' && (
              <div className="pointer-events-none flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <svg width="64" height="64" viewBox="0 0 64 64" className="-rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="3"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeOffset}
                      className="transition-[stroke-dashoffset] duration-75 ease-out"
                    />
                  </svg>
                  <span className="absolute font-sans text-sm font-medium tabular-nums text-white">
                    {progress}%
                  </span>
                </div>

                <div className="relative mt-3 overflow-hidden text-[13px] font-normal tracking-tight">
                  <span className="text-[#8A8A8E]">{statusText}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent bg-clip-text text-transparent"
                    style={{
                      backgroundSize: '200% 100%',
                      backgroundPosition: `${200 - ((progress * 4) % 240)}% 0`,
                    }}
                  >
                    {statusText}
                  </span>
                </div>
              </div>
            )}

            {/* Hover Frosted Glass Action Toolbar (Heart, Regenerate, Download, Trash) */}
            {phase === 'ready' && (
              <div
                className={`absolute right-3.5 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-3 transition-all duration-200 ${
                  hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-1 pointer-events-none'
                }`}
              >
                <button
                  type="button"
                  aria-label="Favorite card"
                  onClick={handleToggleLike}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/25 cursor-pointer"
                >
                  <Heart className={`h-4 w-4 ${liked ? 'fill-rose-400 text-rose-400' : ''}`} />
                </button>

                <button
                  type="button"
                  aria-label="Regenerate portrait"
                  onClick={() => {
                    setIsLooping(false)
                    startGenerationSequence()
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/25 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  aria-label="Download portrait"
                  onClick={handleDownload}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/25 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  aria-label="Delete with dust effect"
                  onMouseEnter={() => setTrashHovered(true)}
                  onMouseLeave={() => setTrashHovered(false)}
                  onClick={() => {
                    setIsLooping(false)
                    triggerDeletion()
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all backdrop-blur-md cursor-pointer ${
                    trashHovered
                      ? 'scale-105 border-white/70 bg-white/30 text-white shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                      : 'border-white/35 bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  <Trash2 className={`h-4 w-4 ${trashHovered ? 'fill-white' : ''}`} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {phase === 'empty' && !isLooping && (
          <div className="z-20 flex flex-col items-center gap-3 text-center">
            <span className="font-mono text-xs text-zinc-400">Card dissolved into dust</span>
            <button
              type="button"
              onClick={startGenerationSequence}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" /> Regenerate Card
            </button>
          </div>
        )}

        {downloadFeedback && (
          <div className="pointer-events-none absolute top-3 rounded-full border border-white/15 bg-black/80 px-3 py-1 font-mono text-[11px] text-white">
            Saved PNG locally
          </div>
        )}
      </div>

      {/* Bottom Controls + Live GPU Telemetry */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-3">
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
          Phase: {phase}
        </span>
        {particleCount > 0 && (
          <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] text-sky-300">
            WebGL GPU · {particleCount.toLocaleString()} particles
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            setIsLooping(false)
            if (phase === 'ready') {
              triggerDeletion()
            } else {
              startGenerationSequence()
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
        >
          {phase === 'ready' ? (
            <>
              <Trash2 className="h-3.5 w-3.5" /> Trigger Dust Delete
            </>
          ) : (
            <>
              <RotateCcw className="h-3.5 w-3.5" /> Restart Sequence
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsLooping((prev) => {
              const next = !prev
              if (next && phase === 'empty') {
                startGenerationSequence()
              }
              return next
            })
          }}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            isLooping
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
          }`}
        >
          {isLooping ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {isLooping ? 'Auto Loop: On' : 'Auto Loop: Off'}
        </button>
      </div>
    </div>
  )
}
