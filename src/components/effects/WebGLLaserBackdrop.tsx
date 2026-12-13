'use client'

import { useEffect, useRef } from 'react'

export interface WebGLLaserBackdropProps {
  /** Render only when enabled (e.g., Dark Mode + user toggle) */
  enabled?: boolean
  /** Horizontal offset in aspect-correct UV space (0.32 places beam neatly right of hero text) */
  xOffset?: number
  coreWidth?: number
  glowWidth?: number
  smokeDensity?: number
  maxDpr?: number
  className?: string
}

const LASER_VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const LASER_FRAGMENT_SHADER = `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_color;
uniform float u_xOffset;
uniform float u_coreWidth;
uniform float u_glowWidth;
uniform float u_smokeDensity;

varying vec2 v_uv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 p = (v_uv - 0.5) * aspect;
  float x = p.x - u_xOffset;
  float distanceToBeam = abs(x);

  float core = exp(-pow(distanceToBeam / max(u_coreWidth, 0.0005), 2.0));
  float glow = exp(-pow(distanceToBeam / max(u_glowWidth, 0.001), 1.45));
  float scatter = exp(-pow(distanceToBeam / max(u_glowWidth * 5.2, 0.01), 1.25));
  float pulse = 0.9 + 0.1 * sin(u_time * 1.15);

  vec2 fogUv = p * 3.1 + vec2(0.0, -u_time * 0.035);
  fogUv.x += sin(p.y * 3.5 + u_time * 0.11) * 0.12;
  float fogBase = fbm(fogUv);
  float fogFine = fbm(p * 7.5 + vec2(sin(u_time * 0.07) * 0.35, u_time * 0.05));
  float fog = smoothstep(0.32, 0.86, fogBase * 0.72 + fogFine * 0.28);
  float smoke = fog * scatter * u_smokeDensity;

  vec3 brand = clamp(u_color, 0.0, 1.0);
  vec3 haloColor = mix(brand, vec3(1.0), 0.16);
  vec3 smokeColor = mix(brand, vec3(0.55), 0.28) * 0.55;
  vec3 hotCore = vec3(1.0, 0.97, 0.92);

  vec3 color = vec3(0.004, 0.005, 0.009);
  color += smokeColor * smoke;
  color += haloColor * glow * 0.44 * pulse;
  color += hotCore * core * 1.25;

  float vignette = smoothstep(1.3, 0.2, length(p));
  color *= vignette;

  float alpha = clamp(smoke * 0.65 + glow * 0.62 + core * 0.95, 0.0, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim()
  const value =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  if (value.length !== 6) return [0.0, 0.333, 1.0]
  return [
    parseInt(value.slice(0, 2), 16) / 255,
    parseInt(value.slice(2, 4), 16) / 255,
    parseInt(value.slice(4, 6), 16) / 255,
  ]
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function WebGLLaserBackdrop({
  enabled = true,
  xOffset = 0.26,
  coreWidth = 0.0042,
  glowWidth = 0.032,
  smokeDensity = 0.48,
  maxDpr = 1.5,
  className = '',
}: WebGLLaserBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    })
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, LASER_VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, LASER_FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }

    const positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    gl.useProgram(program)
    const posLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      color: gl.getUniformLocation(program, 'u_color'),
      xOffset: gl.getUniformLocation(program, 'u_xOffset'),
      coreWidth: gl.getUniformLocation(program, 'u_coreWidth'),
      glowWidth: gl.getUniformLocation(program, 'u_glowWidth'),
      smokeDensity: gl.getUniformLocation(program, 'u_smokeDensity'),
    }

    const accentHex =
      getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-blue')
        .trim() || '#0055FF'
    const rgb = hexToRgb01(accentHex)

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = reduceMotionQuery.matches
    let rafId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const drawFrame = (now = 0) => {
      gl.useProgram(program)
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
      gl.uniform1f(uniforms.time, now * 0.001)
      gl.uniform3f(uniforms.color, rgb[0], rgb[1], rgb[2])
      gl.uniform1f(uniforms.xOffset, xOffset)
      gl.uniform1f(uniforms.coreWidth, coreWidth)
      gl.uniform1f(uniforms.glowWidth, glowWidth)
      gl.uniform1f(uniforms.smokeDensity, smokeDensity)

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const loop = (now: number) => {
      if (document.hidden || reduced) {
        rafId = 0
        return
      }
      drawFrame(now)
      rafId = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (!document.hidden && !reduced && !rafId) {
        rafId = requestAnimationFrame(loop)
      }
    }

    const onReducedChange = () => {
      reduced = reduceMotionQuery.matches
      if (reduced && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
        drawFrame(0)
      } else if (!reduced && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(loop)
      }
    }

    const onResize = () => {
      resize()
      drawFrame(performance.now())
    }

    resize()
    drawFrame(0)
    if (!reduced && !document.hidden) {
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    reduceMotionQuery.addEventListener('change', onReducedChange)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      reduceMotionQuery.removeEventListener('change', onReducedChange)
      gl.deleteBuffer(positionBuffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [enabled, xOffset, coreWidth, glowWidth, smokeDensity, maxDpr])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      data-webgl-laser
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-screen w-screen ${className}`}
    />
  )
}
