import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

export type FreeNavSlot = 0 | 1 | 2 | 3 | 4

interface NavSlotConfig {
  id: FreeNavSlot
  name: 'Home' | 'Discover' | 'Favorites' | 'Alerts' | 'Profile'
  color: string
  rgb: [number, number, number]
  tiltDeg: number
  centerXNorm: number
}

// Evenly spaced 5-button layout matching pill width (87% of 540px stage)
const NAV_SLOTS: NavSlotConfig[] = [
  { id: 0, name: 'Home', color: '#A99DF9', rgb: [0.663, 0.616, 0.976], tiltDeg: -2.4, centerXNorm: 0.212 },
  { id: 1, name: 'Discover', color: '#38A9FF', rgb: [0.220, 0.663, 1.000], tiltDeg: -1.0, centerXNorm: 0.356 },
  { id: 2, name: 'Favorites', color: '#FF7A85', rgb: [1.000, 0.478, 0.522], tiltDeg: 0.0, centerXNorm: 0.500 },
  { id: 3, name: 'Alerts', color: '#FFB81C', rgb: [1.000, 0.722, 0.110], tiltDeg: 1.0, centerXNorm: 0.644 },
  { id: 4, name: 'Profile', color: '#3FD5AE', rgb: [0.247, 0.835, 0.682], tiltDeg: 2.4, centerXNorm: 0.788 },
]

const STAGE_W = 540
const STAGE_H = 675
const PILL_CENTER_Y = 0.635

/** Smooth hex color interpolation for comet cursor */
function lerpColorHex(hexA: string, hexB: string, t: number): string {
  const k = Math.max(0, Math.min(1, t))
  const parse = (h: string) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ]
  const a = parse(hexA)
  const b = parse(hexB)
  const r = Math.round(a[0] + (b[0] - a[0]) * k)
  const g = Math.round(a[1] + (b[1] - a[1]) * k)
  const bl = Math.round(a[2] + (b[2] - a[2]) * k)
  return `rgb(${r}, ${g}, ${bl})`
}

/**
 * Renders a 9x11 uniform grid of 99 crisp rounded-stroke vector icons
 * onto a Retina offscreen canvas uploaded once as an alpha mask to WebGL.
 */
function buildIconGridAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = STAGE_W * 2
  c.height = STAGE_H * 2
  const ctx = c.getContext('2d')!
  ctx.scale(2, 2)
  ctx.clearRect(0, 0, STAGE_W, STAGE_H)
  ctx.strokeStyle = '#FFFFFF'
  ctx.lineWidth = 2.1
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  const cols = 9
  const rows = 11
  const padX = 28
  const padY = 26
  const cellW = (STAGE_W - padX * 2) / (cols - 1)
  const cellH = (STAGE_H - padY * 2) / (rows - 1)

  const drawGlyph = (kind: number, cx: number, cy: number) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.beginPath()
    switch (kind % 24) {
      case 0:
        ctx.roundRect(-10, -7, 20, 14, 3)
        ctx.moveTo(-4, -7)
        ctx.lineTo(-2.5, -10)
        ctx.lineTo(2.5, -10)
        ctx.lineTo(4, -7)
        ctx.moveTo(4, 0)
        ctx.arc(0, 0, 4, 0, Math.PI * 2)
        break
      case 1:
        ctx.roundRect(-9, -8, 18, 17, 3)
        ctx.moveTo(-9, -3)
        ctx.lineTo(9, -3)
        ctx.moveTo(-4, -10)
        ctx.lineTo(-4, -6)
        ctx.moveTo(4, -10)
        ctx.lineTo(4, -6)
        break
      case 2:
        ctx.roundRect(-10, -7, 20, 14, 2.5)
        ctx.moveTo(-9, -6)
        ctx.lineTo(0, 1)
        ctx.lineTo(9, -6)
        break
      case 3:
        ctx.roundRect(-8, -2, 16, 11, 2.5)
        ctx.moveTo(-5, -2)
        ctx.arc(0, -5, 5, Math.PI, 0)
        ctx.lineTo(5, -2)
        break
      case 4:
        ctx.arc(0, -2, 7, Math.PI * 0.8, Math.PI * 0.2, false)
        ctx.lineTo(0, 10)
        ctx.closePath()
        ctx.moveTo(2.5, -2)
        ctx.arc(0, -2, 2.5, 0, Math.PI * 2)
        break
      case 5:
        ctx.roundRect(-10, -5, 20, 14, 2.5)
        ctx.moveTo(-4, -5)
        ctx.lineTo(-4, -9)
        ctx.lineTo(4, -9)
        ctx.lineTo(4, -5)
        break
      case 6:
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 10 : 4.5
          const a = -Math.PI / 2 + (i * Math.PI) / 5
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r)
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
        }
        ctx.closePath()
        break
      case 7:
        ctx.arc(-2, -2, 6.5, 0, Math.PI * 2)
        ctx.moveTo(3, 3)
        ctx.lineTo(9, 9)
        break
      case 8:
        ctx.arc(0, 1, 9, Math.PI, 0)
        ctx.roundRect(-10, 1, 4, 7, 1.5)
        ctx.roundRect(6, 1, 4, 7, 1.5)
        break
      case 9:
        ctx.moveTo(-10, -7)
        ctx.lineTo(-3, -7)
        ctx.lineTo(-1, -4)
        ctx.lineTo(10, -4)
        ctx.lineTo(10, 8)
        ctx.lineTo(-10, 8)
        ctx.closePath()
        break
      case 10:
        ctx.arc(-3, 1, 5.5, Math.PI * 0.5, Math.PI * 1.65)
        ctx.arc(3, -2, 5.5, Math.PI * 1.15, Math.PI * 0.15)
        ctx.arc(6, 2.5, 4, -Math.PI * 0.3, Math.PI * 0.5)
        ctx.closePath()
        break
      case 11:
        ctx.moveTo(0, -10)
        ctx.lineTo(8.5, -6)
        ctx.lineTo(8.5, 1)
        ctx.quadraticCurveTo(8.5, 7, 0, 10)
        ctx.quadraticCurveTo(-8.5, 7, -8.5, 1)
        ctx.lineTo(-8.5, -6)
        ctx.closePath()
        break
      case 12:
        ctx.arc(-4.5, 0, 4.5, 0, Math.PI * 2)
        ctx.moveTo(0, 0)
        ctx.lineTo(10, 0)
        ctx.moveTo(6, 0)
        ctx.lineTo(6, 4)
        ctx.moveTo(9, 0)
        ctx.lineTo(9, 3.5)
        break
      case 13:
        ctx.roundRect(-8, -4, 13, 12, 2.5)
        ctx.moveTo(5, -2)
        ctx.arc(5, 1.5, 3.5, -Math.PI / 2, Math.PI / 2)
        ctx.moveTo(-4, -9)
        ctx.lineTo(-4, -6.5)
        ctx.moveTo(0, -9)
        ctx.lineTo(0, -6.5)
        break
      case 14:
        ctx.arc(0, 0, 9.5, 0, Math.PI * 2)
        ctx.moveTo(-9.5, 0)
        ctx.lineTo(9.5, 0)
        ctx.ellipse(0, 0, 4.5, 9.5, 0, 0, Math.PI * 2)
        break
      case 15:
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2)
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4
          ctx.moveTo(Math.cos(a) * 7.5, Math.sin(a) * 7.5)
          ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10)
        }
        break
      case 16:
        ctx.arc(1, 0, 8.5, Math.PI * 0.35, Math.PI * 1.75)
        ctx.quadraticCurveTo(1, 1, 7, 5)
        ctx.closePath()
        break
      case 17:
        ctx.moveTo(1, -10)
        ctx.lineTo(-7, 1)
        ctx.lineTo(0, 1)
        ctx.lineTo(-2, 10)
        ctx.lineTo(7, -1)
        ctx.lineTo(0, -1)
        ctx.closePath()
        break
      case 18:
        ctx.arc(-5, 6, 3, 0, Math.PI * 2)
        ctx.moveTo(-2, 6)
        ctx.lineTo(-2, -7)
        ctx.lineTo(7, -9)
        ctx.lineTo(7, 4)
        ctx.moveTo(10, 4)
        ctx.arc(7, 4, 3, 0, Math.PI * 2)
        break
      case 19:
        ctx.roundRect(-10, -6, 13, 12, 2.5)
        ctx.moveTo(3, -2)
        ctx.lineTo(10, -5.5)
        ctx.lineTo(10, 5.5)
        ctx.lineTo(3, 2)
        break
      case 20:
        ctx.moveTo(-4, -6)
        ctx.lineTo(-9, 0)
        ctx.lineTo(-4, 6)
        ctx.moveTo(4, -6)
        ctx.lineTo(9, 0)
        ctx.lineTo(4, 6)
        break
      case 21:
        ctx.roundRect(-10, -7, 20, 14, 2.5)
        ctx.moveTo(-6, -2.5)
        ctx.lineTo(-2.5, 0)
        ctx.lineTo(-6, 2.5)
        ctx.moveTo(0, 3)
        ctx.lineTo(5, 3)
        break
      case 22:
        ctx.moveTo(-6.5, -9)
        ctx.lineTo(6.5, -9)
        ctx.lineTo(6.5, 9)
        ctx.lineTo(0, 4)
        ctx.lineTo(-6.5, 9)
        ctx.closePath()
        break
      case 23:
      default:
        ctx.arc(0, 0, 9.5, 0, Math.PI * 2)
        ctx.moveTo(5.5, 0)
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2)
        ctx.moveTo(1.8, 0)
        ctx.arc(0, 0, 1.8, 0, Math.PI * 2)
        break
    }
    ctx.stroke()
    ctx.restore()
  }

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      drawGlyph(r * cols + col, padX + col * cellW, padY + r * cellH)
    }
  }
  return c
}

const VERT_SRC = /* glsl */ `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

const FRAG_SRC = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform sampler2D uGridTex;
uniform float uAspect;          // 0.8
uniform vec2 uPillCenter;       // (0.5, 0.635 + pressY)
uniform vec2 uPillHalf;         // (0.435, 0.078) scaled by pressScale
uniform float uPillTiltRad;     // capsule spring tilt
uniform float uSpotIntensity;   // smooth spring attack / slower release intensity
uniform float uMatrixWave;      // radial halftone wave expansion 0..1
uniform vec2 uActiveIconLocal;  // x-offset inside pill space
uniform vec3 uActiveColor;      // smoothly blended active color

float sdCapsulePill(vec2 p, vec2 b) {
  float r = b.y;
  vec2 inner = vec2(max(b.x - r, 0.0), 0.0);
  vec2 q = abs(p) - inner;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 rotate2D(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

vec3 sampleGridColor(vec2 uv, vec2 spotWorld, vec3 spotColor, float spotAmt) {
  float mask = texture2D(uGridTex, clamp(uv, 0.002, 0.998)).a;
  vec3 idleCol = vec3(0.145, 0.145, 0.168);

  vec2 delta = (uv - spotWorld) * vec2(uAspect, 1.0);
  float d = length(delta);
  float radial = exp(-d * 4.1) * spotAmt;
  vec3 tint = mix(idleCol, spotColor, clamp(radial * 1.12, 0.0, 0.88));

  float edgeVig = 1.0 - smoothstep(0.32, 0.9, length((uv - 0.5) * vec2(0.85, 1.0)));
  return tint * mask * (0.34 + 0.66 * edgeVig);
}

void main() {
  // Active spotlight world coordinate (rotates cleanly with capsule!)
  vec2 spotWorld = uPillCenter + rotate2D(uActiveIconLocal, uPillTiltRad) / vec2(uAspect, 1.0);

  vec3 bgBase = vec3(0.043, 0.043, 0.051);
  vec3 bgCol = bgBase + sampleGridColor(vUv, spotWorld, uActiveColor, uSpotIntensity);

  vec2 pAspect = (vUv - uPillCenter) * vec2(uAspect, 1.0);
  vec2 halfAspect = uPillHalf * vec2(uAspect, 1.0);
  vec2 pRot = rotate2D(pAspect, -uPillTiltRad);

  float d = sdCapsulePill(pRot, halfAspect);

  // Soft realistic ambient occlusion drop shadow underneath pill
  vec2 shadowP = rotate2D((vUv - (uPillCenter + vec2(0.0, 0.025))) * vec2(uAspect, 1.0), -uPillTiltRad);
  float shadowDist = sdCapsulePill(shadowP, halfAspect);
  float shadowMask = exp(-max(shadowDist, 0.0) * 26.0) * 0.78;
  bgCol = mix(bgCol, vec3(0.0), shadowMask * step(0.0, d));

  float pillMask = 1.0 - smoothstep(-0.002, 0.002, d);
  if (pillMask <= 0.002) {
    gl_FragColor = vec4(bgCol, 1.0);
    return;
  }

  // True crystal cylindrical lens optical refraction:
  // Center gently zooms background slightly (~1.12x) while rim bends outward smoothly
  float depthNorm = clamp(-d / halfAspect.y, 0.0, 1.0); // 0 at edge, 1 deep inside
  float rimBend = pow(1.0 - depthNorm, 2.6);

  float eps = 0.0025;
  vec2 grad = normalize(vec2(
    sdCapsulePill(pRot + vec2(eps, 0.0), halfAspect) - sdCapsulePill(pRot - vec2(eps, 0.0), halfAspect),
    sdCapsulePill(pRot + vec2(0.0, eps), halfAspect) - sdCapsulePill(pRot - vec2(0.0, eps), halfAspect)
  ) + 1e-5);
  vec2 worldGrad = rotate2D(grad, uPillTiltRad) / vec2(uAspect, 1.0);

  // Smooth isotropic optical zoom + curved rim pull (no harsh stripe artifacts!)
  vec2 lensUv = vUv - (vUv - uPillCenter) * 0.11 - worldGrad * (rimBend * 0.036);

  // Silky 9-tap circular Poisson-disc frosted blur through crystal lens
  vec3 refracted = vec3(0.0);
  float rBlur = 0.0052;
  refracted += sampleGridColor(lensUv, spotWorld, uActiveColor, uSpotIntensity) * 0.20;
  refracted += sampleGridColor(lensUv + vec2( rBlur,  0.0), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2(-rBlur,  0.0), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2( 0.0,  rBlur), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2( 0.0, -rBlur), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2( rBlur * 0.7,  rBlur * 0.7), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2(-rBlur * 0.7,  rBlur * 0.7), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2( rBlur * 0.7, -rBlur * 0.7), spotWorld, uActiveColor, uSpotIntensity) * 0.10;
  refracted += sampleGridColor(lensUv + vec2(-rBlur * 0.7, -rBlur * 0.7), spotWorld, uActiveColor, uSpotIntensity) * 0.10;

  // Slightly brighter liquid-glass interior fill matching rgba(28, 28, 32, 0.55)
  vec3 glassCol = mix(refracted + vec3(0.072, 0.072, 0.084), vec3(0.11, 0.11, 0.125), 0.36);

  // Staggered radial halftone matrix centered exactly behind active slot in pill space
  if (uSpotIntensity > 0.008) {
    vec2 rel = pRot - uActiveIconLocal;
    float gridScale = 58.0;
    vec2 gPos = rel * gridScale;
    vec2 gCell = floor(gPos + 0.5);
    vec2 gLocal = gPos - gCell;
    float cellDist = length(gCell) / 6.0;
    if (cellDist <= 1.25) {
      float falloff = max(0.0, 1.0 - cellDist);
      // Outward cascade wave as slot triggers
      float waveGate = smoothstep(cellDist * 0.55, cellDist * 0.55 + 0.38, uMatrixWave);
      float dotRadius = mix(0.11, 0.44, falloff * falloff) * waveGate * uSpotIntensity;
      float circleMask = 1.0 - smoothstep(dotRadius - 0.055, dotRadius + 0.045, length(gLocal));
      float dotAlpha = falloff * falloff * 0.76 * waveGate * uSpotIntensity;
      glassCol += uActiveColor * circleMask * dotAlpha;
    }
    float halo = exp(-length(rel) * 16.0) * 0.22 * uSpotIntensity;
    glassCol += uActiveColor * halo;
  }

  // Crisp Fresnel specular edge + glossy curved endcap highlight
  float rimBorder = exp(-abs(d) * 340.0);
  float endcapFactor = 0.62 + 0.60 * abs(grad.x);
  float topEdgeSheen = smoothstep(0.0, -halfAspect.y * 0.92, pRot.y) * 0.055;
  glassCol += vec3(1.0) * (rimBorder * 0.24 * endcapFactor + topEdgeSheen);

  vec3 outCol = mix(bgCol, glassCol, pillMask);
  gl_FragColor = vec4(outCol, 1.0);
}
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const s = gl.createShader(type)!
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(s)
    gl.deleteShader(s)
    throw new Error(`FreeIcons GLSL error: ${info}`)
  }
  return s
}

function linkProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc)
  const p = gl.createProgram()!
  gl.attachShader(p, vs)
  gl.attachShader(p, fs)
  gl.linkProgram(p)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(p)
    gl.deleteProgram(p)
    throw new Error(`FreeIcons link error: ${info}`)
  }
  return p
}

function NavGlyph({ slot, active }: { slot: NavSlotConfig; active: boolean }) {
  const color = active ? slot.color : '#E8E8EC'

  return (
    <div
      className="relative flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
      style={{
        transform: active ? 'scale(1.13)' : 'scale(1)',
      }}
    >
      {slot.id === 0 && (
        <svg viewBox="0 0 28 28" className="h-7 w-7">
          <path
            d="M4.5 12.2L14 4.5L23.5 12.2V22C23.5 23.1 22.6 24 21.5 24H17V17.5C17 16.4 16.1 15.5 15 15.5H13C11.9 15.5 11 16.4 11 17.5V24H6.5C5.4 24 4.5 23.1 4.5 22V12.2Z"
            fill={color}
            fillOpacity={active ? 1 : 0}
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-200 ease-out"
          />
        </svg>
      )}

      {slot.id === 1 && (
        <svg viewBox="0 0 28 28" className="h-7 w-7">
          <circle
            cx="14"
            cy="14"
            r="9.5"
            fill={color}
            fillOpacity={active ? 1 : 0}
            stroke={color}
            strokeWidth="2.2"
            className="transition-all duration-200 ease-out"
          />
          <polygon
            points="17.6,10.4 15.4,15.4 10.4,17.6 12.6,12.6"
            fill={active ? '#18181C' : 'none'}
            stroke={active ? '#18181C' : color}
            strokeWidth="1.9"
            strokeLinejoin="round"
            className="transition-all duration-200 ease-out"
          />
        </svg>
      )}

      {slot.id === 2 && (
        <svg viewBox="0 0 28 28" className="h-7 w-7">
          <path
            d="M14 23.2C14 23.2 4.8 17.2 4.8 10.6C4.8 7.5 7.2 5.2 10.1 5.2C12 5.2 13.4 6.2 14 7.4C14.6 6.2 16 5.2 17.9 5.2C20.8 5.2 23.2 7.5 23.2 10.6C23.2 17.2 14 23.2 14 23.2Z"
            fill={color}
            fillOpacity={active ? 1 : 0}
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-200 ease-out"
          />
        </svg>
      )}

      {slot.id === 3 && (
        <svg viewBox="0 0 28 28" className="h-7 w-7">
          <path
            d="M19.8 11.5C19.8 8.3 17.2 5.7 14 5.7C10.8 5.7 8.2 8.3 8.2 11.5C8.2 16.5 6 18.2 6 18.2H22C22 18.2 19.8 16.5 19.8 11.5Z"
            fill={color}
            fillOpacity={active ? 1 : 0}
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-200 ease-out"
          />
          <path
            d="M11.8 21.5C12.2 22.3 13 22.8 14 22.8C15 22.8 15.8 22.3 16.2 21.5"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="transition-colors duration-200 ease-out"
          />
        </svg>
      )}

      {slot.id === 4 && (
        <svg viewBox="0 0 28 28" className="h-7 w-7">
          <circle
            cx="14"
            cy="9.5"
            r="3.8"
            fill={color}
            fillOpacity={active ? 1 : 0}
            stroke={color}
            strokeWidth="2.2"
            className="transition-all duration-200 ease-out"
          />
          <path
            d="M6.5 22.5C6.5 18.8 9.8 16.2 14 16.2C18.2 16.2 21.5 18.8 21.5 22.5Z"
            fill={color}
            fillOpacity={active ? 1 : 0}
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-200 ease-out"
          />
        </svg>
      )}
    </div>
  )
}

/** Smooth continuous C1 position curve for the 6.00s closed loop */
function sampleCometPath(sec: number): {
  x: number
  y: number
  color: string
  activeSlot: FreeNavSlot | null
  spotTarget: number
} {
  const t = ((sec % 6) + 6) % 6
  const sx = (id: number) => NAV_SLOTS[id].centerXNorm
  const py = PILL_CENTER_Y
  const ease = (u: number) => u * u * (3 - 2 * u)
  const lerp = (a: number, b: number, u: number) => a + (b - a) * u

  // 0.00 - 0.35: glide down-right from upper sky into Home (0)
  if (t < 0.35) {
    const k = ease(t / 0.35)
    return {
      x: lerp(0.56, sx(0), k),
      y: lerp(0.36, py, k),
      color: '#A99DF9',
      activeSlot: null,
      spotTarget: 0,
    }
  }
  // 0.35 - 1.40: linger on Home (0) then gently hop right to Compass (1)
  if (t < 1.4) {
    const moveStart = 1.0
    if (t < moveStart) {
      return { x: sx(0), y: py, color: '#A99DF9', activeSlot: 0, spotTarget: 1 }
    }
    const k = ease((t - moveStart) / (1.4 - moveStart))
    return {
      x: lerp(sx(0), sx(1), k),
      y: py - Math.sin(k * Math.PI) * 0.045,
      color: lerpColorHex('#A99DF9', '#38A9FF', k),
      activeSlot: k < 0.45 ? 0 : 1,
      spotTarget: 1,
    }
  }
  // 1.40 - 2.35: linger on Compass (1)
  if (t < 2.35) {
    return { x: sx(1), y: py, color: '#38A9FF', activeSlot: 1, spotTarget: 1 }
  }
  // 2.35 - 2.85: arc gracefully up-right toward Heart (2)
  if (t < 2.85) {
    const k = ease((t - 2.35) / 0.5)
    return {
      x: lerp(sx(1), sx(2), k),
      y: py - Math.sin(k * Math.PI) * 0.085,
      color: lerpColorHex('#38A9FF', '#FF7A85', k),
      activeSlot: null,
      spotTarget: 0,
    }
  }
  // 2.85 - 3.55: linger on Heart (2)
  if (t < 3.55) {
    return { x: sx(2), y: py, color: '#FF7A85', activeSlot: 2, spotTarget: 1 }
  }
  // 3.55 - 4.45: high graceful arc toward Bell (3) shifting coral -> amber gold
  if (t < 4.45) {
    const k = ease((t - 3.55) / 0.9)
    return {
      x: lerp(sx(2), sx(3), k),
      y: py - Math.sin(k * Math.PI) * 0.145,
      color: lerpColorHex('#FF7A85', '#FFB81C', k),
      activeSlot: null,
      spotTarget: 0,
    }
  }
  // 4.45 - 4.90: Bell (3) active
  if (t < 4.9) {
    return { x: sx(3), y: py, color: '#FFB81C', activeSlot: 3, spotTarget: 1 }
  }
  // 4.90 - 5.25: quick arc to Profile (4)
  if (t < 5.25) {
    const k = ease((t - 4.9) / 0.35)
    return {
      x: lerp(sx(3), sx(4), k),
      y: py - Math.sin(k * Math.PI) * 0.045,
      color: lerpColorHex('#FFB81C', '#3FD5AE', k),
      activeSlot: null,
      spotTarget: 0,
    }
  }
  // 5.25 - 5.55: Profile (4) active
  if (t < 5.55) {
    return { x: sx(4), y: py, color: '#3FD5AE', activeSlot: 4, spotTarget: 1 }
  }
  // 5.55 - 6.00: lift up-left back to origin (0.56, 0.36) for seamless 6.00s loop!
  const k = ease((t - 5.55) / 0.45)
  return {
    x: lerp(sx(4), 0.56, k),
    y: lerp(py, 0.36, k),
    color: lerpColorHex('#3FD5AE', '#A99DF9', k),
    activeSlot: null,
    spotTarget: 0,
  }
}

export function FreeIconsGlassDock({
  autoPlayLoop = true,
  className = '',
}: {
  autoPlayLoop?: boolean
  className?: string
}) {
  const [isAuto, setIsAuto] = useState(autoPlayLoop)
  const [selectedSlot, setSelectedSlot] = useState<FreeNavSlot | null>(0)
  const [badgeSlot, setBadgeSlot] = useState<FreeNavSlot | null>(0)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pillOverlayRef = useRef<HTMLDivElement | null>(null)
  const cometHeadRef = useRef<HTMLDivElement | null>(null)
  const trailRefs = useRef<Array<HTMLSpanElement | null>>([])

  const simRef = useRef({
    isAuto,
    manualSlot: selectedSlot,
    tiltDeg: 0,
    tiltVel: 0,
    pressScale: 1,
    pressVel: 0,
    spotLocalX: 0,
    spotIntensity: 0,
    matrixWave: 0,
    color: [0.663, 0.616, 0.976] as [number, number, number],
    lastSlot: null as FreeNavSlot | null,
    demoStart: performance.now(),
  })

  useEffect(() => {
    simRef.current.isAuto = isAuto
    if (isAuto) {
      simRef.current.demoStart = performance.now()
    }
  }, [isAuto])

  useEffect(() => {
    simRef.current.manualSlot = selectedSlot
    if (!simRef.current.isAuto && selectedSlot !== null) {
      // Tactile downward press bounce on user click
      simRef.current.pressVel = -0.34
      simRef.current.matrixWave = 0.05
    }
  }, [selectedSlot])

  const triggerSlotPress = useCallback((slotId: FreeNavSlot) => {
    simRef.current.pressVel = -0.36
    simRef.current.matrixWave = 0.05
    setIsAuto(false)
    setSelectedSlot(slotId)
    setBadgeSlot(slotId)
  }, [])

  /** Main 60/120fps WebGL + zero-re-render DOM spring animation loop */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const atlas = buildIconGridAtlas()

    const gl =
      (canvas.getContext('webgl2', { antialias: true }) as WebGLRenderingContext | null) ??
      (canvas.getContext('webgl', { antialias: true }) as WebGLRenderingContext | null)
    if (!gl) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = STAGE_W * dpr
    canvas.height = STAGE_H * dpr
    gl.viewport(0, 0, canvas.width, canvas.height)

    const prog = linkProgram(gl, VERT_SRC, FRAG_SRC)
    const buf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas)

    const aPos = gl.getAttribLocation(prog, 'aPos')
    const uGridTex = gl.getUniformLocation(prog, 'uGridTex')
    const uAspect = gl.getUniformLocation(prog, 'uAspect')
    const uPillCenter = gl.getUniformLocation(prog, 'uPillCenter')
    const uPillHalf = gl.getUniformLocation(prog, 'uPillHalf')
    const uPillTiltRad = gl.getUniformLocation(prog, 'uPillTiltRad')
    const uSpotIntensity = gl.getUniformLocation(prog, 'uSpotIntensity')
    const uMatrixWave = gl.getUniformLocation(prog, 'uMatrixWave')
    const uActiveIconLocal = gl.getUniformLocation(prog, 'uActiveIconLocal')
    const uActiveColor = gl.getUniformLocation(prog, 'uActiveColor')

    let last = performance.now()
    let rafId = 0

    const loop = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000))
      last = now
      const st = simRef.current

      let targetSlot: FreeNavSlot | null = st.manualSlot
      let targetSpot = targetSlot !== null ? 1 : 0

      // 1. Update cursor spline or hide cursor when manual
      if (st.isAuto) {
        const elapsedSec = (now - st.demoStart) / 1000
        const head = sampleCometPath(elapsedSec)
        const ahead = sampleCometPath(elapsedSec + 0.016)
        targetSlot = head.activeSlot
        targetSpot = head.spotTarget

        const dx = ahead.x - head.x
        const dy = ahead.y - head.y
        const moving = Math.hypot(dx, dy) > 0.0005
        const angleRad = moving ? Math.atan2(dy, dx) : -0.45

        if (cometHeadRef.current) {
          cometHeadRef.current.style.opacity = '1'
          cometHeadRef.current.style.left = `${head.x * 100}%`
          cometHeadRef.current.style.top = `${head.y * 100}%`
          cometHeadRef.current.style.transform = `translate(-50%, -50%) rotate(${angleRad}rad)`
          cometHeadRef.current.style.backgroundColor = head.color
          cometHeadRef.current.style.boxShadow = `0 0 16px ${head.color}AA`
        }

        // Trailing droplets follow past positions along exact curved arc!
        const trailOffsets = [0.03, 0.06, 0.095, 0.135]
        for (let i = 0; i < trailOffsets.length; i++) {
          const el = trailRefs.current[i]
          if (!el) continue
          const pt = sampleCometPath(Math.max(0, elapsedSec - trailOffsets[i]))
          const distFromHead = Math.hypot(pt.x - head.x, pt.y - head.y)
          el.style.left = `${pt.x * 100}%`
          el.style.top = `${pt.y * 100}%`
          el.style.backgroundColor = pt.color
          el.style.opacity = moving || distFromHead > 0.002 ? `${0.82 - i * 0.18}` : '0'
        }
      } else {
        if (cometHeadRef.current) cometHeadRef.current.style.opacity = '0'
        for (let i = 0; i < 4; i++) {
          const el = trailRefs.current[i]
          if (el) el.style.opacity = '0'
        }
      }

      if (targetSlot !== st.lastSlot) {
        if (targetSlot !== null) {
          // Subtle tactile bounce & halftone wave trigger on entering slot
          st.pressVel = -0.26
          st.matrixWave = 0.08
        }
        st.lastSlot = targetSlot
        setBadgeSlot((prev) => (prev === targetSlot ? prev : targetSlot))
      }

      const slotCfg = targetSlot !== null ? NAV_SLOTS[targetSlot] : null
      const targetTilt = slotCfg ? slotCfg.tiltDeg : 0
      const targetLocalX = slotCfg ? (slotCfg.centerXNorm - 0.5) * (STAGE_W / STAGE_H) : st.spotLocalX
      const targetRgb = slotCfg ? slotCfg.rgb : st.color

      // 2. Crisp Underdamped Springs (tilt + press scale)
      const tiltForce = (targetTilt - st.tiltDeg) * 240 - st.tiltVel * 18
      st.tiltVel += tiltForce * dt
      st.tiltDeg += st.tiltVel * dt

      const pressForce = (1.0 - st.pressScale) * 280 - st.pressVel * 19
      st.pressVel += pressForce * dt
      st.pressScale += st.pressVel * dt

      // Fast attack / lingering exponential glow tail
      const spotRate = targetSpot > st.spotIntensity ? 14 : 6.2
      st.spotIntensity += (targetSpot - st.spotIntensity) * Math.min(1, dt * spotRate)
      st.matrixWave = Math.min(1, st.matrixWave + dt * 3.8)
      st.spotLocalX += (targetLocalX - st.spotLocalX) * Math.min(1, dt * 16)

      const colorRate = Math.min(1, dt * 15)
      st.color = [
        st.color[0] + (targetRgb[0] - st.color[0]) * colorRate,
        st.color[1] + (targetRgb[1] - st.color[1]) * colorRate,
        st.color[2] + (targetRgb[2] - st.color[2]) * colorRate,
      ]

      // Direct zero-re-render DOM transform matching WebGL pill 1:1!
      if (pillOverlayRef.current) {
        pillOverlayRef.current.style.transform = `rotate(${st.tiltDeg}deg) scale(${st.pressScale})`
      }

      // 3. Draw WebGL Glass Capsule & Refracted Icon Grid
      gl.useProgram(prog)
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.uniform1i(uGridTex, 0)
      gl.uniform1f(uAspect, STAGE_W / STAGE_H)
      gl.uniform2f(uPillCenter, 0.5, PILL_CENTER_Y + (1.0 - st.pressScale) * 0.04)
      gl.uniform2f(uPillHalf, 0.435 * st.pressScale, 0.078 * st.pressScale)
      gl.uniform1f(uPillTiltRad, (st.tiltDeg * Math.PI) / 180)
      gl.uniform1f(uSpotIntensity, st.spotIntensity)
      gl.uniform1f(uMatrixWave, st.matrixWave)
      gl.uniform2f(uActiveIconLocal, st.spotLocalX, 0.0)
      gl.uniform3f(uActiveColor, st.color[0], st.color[1], st.color[2])

      gl.drawArrays(gl.TRIANGLES, 0, 6)
      gl.disableVertexAttribArray(aPos)

      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      gl.deleteBuffer(buf)
      gl.deleteTexture(tex)
      gl.deleteProgram(prog)
    }
  }, [])

  const activeConfig = badgeSlot !== null ? NAV_SLOTS[badgeSlot] : null
  const dropletSizes = useMemo(() => [11, 8, 5.5, 3.5], [])

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0D] p-4 sm:p-6 select-none ${className}`}
    >
      {/* 4:5 Studio Stage matching 1080x1350 frame */}
      <div className="relative w-full max-w-[440px] aspect-[4/5] overflow-hidden rounded-xl border border-white/5 shadow-2xl">
        {/* 60/120fps WebGL2 Optical Lens Refraction + 99-Icon Grid + Halftone Glow */}
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Zero-Jank Direct-Ref Floating Capsule Overlay */}
        <div
          ref={pillOverlayRef}
          className="absolute z-10 flex items-center justify-evenly px-4 will-change-transform"
          style={{
            left: '6.5%',
            right: '6.5%',
            top: '55.7%',
            height: '15.6%',
            borderRadius: '9999px',
          }}
        >
          {NAV_SLOTS.map((slot) => {
            const isActive = badgeSlot === slot.id
            return (
              <button
                key={slot.id}
                type="button"
                aria-label={slot.name}
                aria-pressed={isActive}
                onMouseEnter={() => {
                  if (!isAuto) triggerSlotPress(slot.id)
                }}
                onClick={() => triggerSlotPress(slot.id)}
                className="relative flex h-12 w-12 items-center justify-center rounded-full focus:outline-none cursor-pointer"
              >
                <NavGlyph slot={slot} active={isActive} />
              </button>
            )
          })}
        </div>

        {/* True Curved-Path Teardrop Comet + 4 Trailing Droplets (Zero React Re-render Jitter) */}
        {dropletSizes.map((sz, i) => (
          <span
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el
            }}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
            style={{ width: `${sz}px`, height: `${sz}px` }}
          />
        ))}
        <div
          ref={cometHeadRef}
          className="pointer-events-none absolute z-20 h-4 w-[18px] rounded-[999px_999px_999px_40%] opacity-0 will-change-transform"
        />
      </div>

      {/* Bottom Controls + Telemetry */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-3">
        <span
          className="rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors"
          style={{
            borderColor: activeConfig ? `${activeConfig.color}55` : 'rgba(255,255,255,0.12)',
            backgroundColor: activeConfig ? `${activeConfig.color}18` : 'rgba(255,255,255,0.04)',
            color: activeConfig ? activeConfig.color : '#a1a1aa',
          }}
        >
          {activeConfig ? `Active: ${activeConfig.name} (${activeConfig.color})` : 'Transition Arc'}
        </span>

        <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] text-sky-300">
          WebGL Glass Lens · 99 Grid Icons
        </span>

        <button
          type="button"
          onClick={() => setIsAuto((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            isAuto
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
              : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
          }`}
        >
          {isAuto ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {isAuto ? 'Auto 6s Loop: On' : 'Auto 6s Loop: Off'}
        </button>

        <button
          type="button"
          onClick={() => {
            simRef.current.demoStart = performance.now()
            setIsAuto(true)
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 transition hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay Loop
        </button>
      </div>
    </div>
  )
}
