/* eslint-disable */
// Delivered by Originkit · stack: vite · styling: tailwind
const addPropertyControls = () => {};

/**
 * HexagonHyperspace — Recreate the reference exactly. No description was given — read what it is and how it moves from the clip itself.
 *
 * Built on the Background template (lib/templates/BackgroundTemplate.tsx).
 * Only the EFFECT block and the effect controls are specific to this component.
 *
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 800
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
import { useEffect, useRef, type CSSProperties } from "react"

// ── moments-kit v1 ──
// Shared by every moments/ component. Canonical copy: moments/kit/moments-kit.v1.ts.
// Edit there, then paste verbatim into each component; moments/checks/kit-sync.mjs enforces it.

type RGBA = [number, number, number, number]

const COLOR_CACHE = new Map<string, RGBA | null>()

function parseColor(input: string | undefined, fallback: RGBA): RGBA {
    if (typeof input !== "string") return fallback
    let hit = COLOR_CACHE.get(input)
    if (hit === undefined) {
        hit = parseColorRaw(input)
        COLOR_CACHE.set(input, hit)
    }
    return hit ?? fallback
}

function parseColorRaw(raw: string): RGBA | null {
    let s = raw.trim()
    const v = /^var\(\s*--[^,]+,\s*(.+)\)$/.exec(s)
    if (v) s = v[1].trim()
    if (s[0] === "#") {
        const h = s.slice(1)
        const x = (a: string) => parseInt(a, 16)
        let r: number, g: number, b: number, a = 255
        if (h.length === 3 || h.length === 4) {
            r = x(h[0] + h[0]); g = x(h[1] + h[1]); b = x(h[2] + h[2])
            if (h.length === 4) a = x(h[3] + h[3])
        } else if (h.length === 6 || h.length === 8) {
            r = x(h.slice(0, 2)); g = x(h.slice(2, 4)); b = x(h.slice(4, 6))
            if (h.length === 8) a = x(h.slice(6, 8))
        } else return null
        const out: RGBA = [r / 255, g / 255, b / 255, a / 255]
        return out.every(Number.isFinite) ? out : null
    }
    const m = /^(rgba?|hsla?)\(([^)]*)\)$/i.exec(s)
    if (!m) return null
    const parts = m[2].split(/[\s,/]+/).filter(Boolean)
    if (parts.length < 3) return null
    const num = (p: string, scale: number) =>
        p.endsWith("%") ? (parseFloat(p) / 100) * scale : parseFloat(p)
    const alpha = parts.length > 3 ? num(parts[3], 1) : 1
    let rgb: [number, number, number]
    if (m[1].toLowerCase().startsWith("rgb")) {
        rgb = [num(parts[0], 255) / 255, num(parts[1], 255) / 255, num(parts[2], 255) / 255]
    } else {
        const hh = (((parseFloat(parts[0]) % 360) + 360) % 360) / 360
        const ss = num(parts[1], 1), ll = num(parts[2], 1)
        const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss
        const p = 2 * ll - q
        const f = (t: number) => {
            t = (t + 1) % 1
            if (t < 1 / 6) return p + (q - p) * 6 * t
            if (t < 1 / 2) return q
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
            return p
        }
        rgb = [f(hh + 1 / 3), f(hh), f(hh - 1 / 3)]
    }
    const out: RGBA = [rgb[0], rgb[1], rgb[2], alpha]
    return out.every(Number.isFinite) ? out.map((c) => Math.min(1, Math.max(0, c))) as RGBA : null
}

function cssRgba(c: RGBA): string {
    return `rgba(${Math.round(c[0] * 255)}, ${Math.round(c[1] * 255)}, ${Math.round(c[2] * 255)}, ${c[3]})`
}

interface FramerFont {
    fontFamily?: string
    fontWeight?: number | string
    fontStyle?: string
    fontSize?: number | string
    lineHeight?: number | string
    letterSpacing?: number | string
}

const FALLBACK_FAMILY = "Inter, system-ui, sans-serif"

function quoteFamily(family: string): string {
    return family
        .split(",")
        .map((n) => n.trim())
        .filter(Boolean)
        .map((n) => (n[0] === "'" || n[0] === '"' || /^[a-z-]+$/i.test(n) ? n : `"${n.replace(/"/g, '\\"')}"`))
        .join(", ")
}

function fontShorthand(font: FramerFont | undefined, fallbackSize: number, fallbackWeight: number) {
    const f = font || {}
    let size = fallbackSize
    if (typeof f.fontSize === "number" && Number.isFinite(f.fontSize)) size = f.fontSize
    else if (typeof f.fontSize === "string") {
        const n = parseFloat(f.fontSize)
        if (Number.isFinite(n)) size = f.fontSize.includes("rem") ? n * 16 : n
    }
    let lineHeight = size * 1.3
    if (typeof f.lineHeight === "number" && Number.isFinite(f.lineHeight))
        lineHeight = f.lineHeight <= 4 ? f.lineHeight * size : f.lineHeight
    else if (typeof f.lineHeight === "string") {
        const n = parseFloat(f.lineHeight)
        if (Number.isFinite(n))
            lineHeight = f.lineHeight.endsWith("%") ? (n / 100) * size : f.lineHeight.endsWith("em") ? n * size : n <= 4 ? n * size : n
    }
    const family = f.fontFamily ? quoteFamily(f.fontFamily) : FALLBACK_FAMILY
    const shorthand = `${f.fontStyle || "normal"} ${f.fontWeight || fallbackWeight} ${size}px ${family}`
    return { shorthand, size, lineHeight }
}

function wrapLines(measure: (s: string) => number, text: string, maxWidth: number): string[] {
    const out: string[] = []
    for (const para of String(text ?? "").split("\n")) {
        const words = para.split(/ +/)
        let line = ""
        for (const w of words) {
            const next = line ? `${line} ${w}` : w
            if (line && measure(next) > maxWidth) {
                out.push(line)
                line = w
            } else line = next
        }
        out.push(line)
    }
    return out
}

function radiusPx(w: number, h: number, pct: number): number {
    return (Math.min(w, h) / 2) * Math.min(1, Math.max(0, pct / 100))
}

type Phase = "idle" | "playing" | "held" | "restoring"
interface TriggerState { phase: Phase; t: number; timer: number; prevPlay: boolean | undefined }
interface TriggerInput {
    dt: number; animDt: number; playDur: number; restoreDur: number; holdS: number
    play: boolean | undefined; clicked: boolean; onCanvas: boolean
}
interface TriggerEvents { started: boolean; completed: boolean; restored: boolean }

const TRIGGER_IDLE: TriggerState = { phase: "idle", t: 0, timer: 0, prevPlay: undefined }
const CANVAS_IDLE_S = 1
// R3 ruling: compare with epsilon everywhere a float accumulator (dt/animDt
// summed frame by frame) is checked against a duration boundary — repeated
// 0.1 additions land on 0.9999999999999999, not 1, so a strict >= misses the
// transition for exactly one extra frame and the reducer's own tests (which
// assert phase after an exact frame count) go red on that alone.
const EPS = 1e-9

// I2 ruling: controlled mode (play !== undefined) reacts to the play LEVEL
// each step, not an edge against prevPlay — an uncontrolled run (play was
// undefined, so prevPlay never became true) that switches straight to
// play:false must still interrupt on that very frame. prevPlay stays on the
// state shape (set below every step) but is no longer read for a decision.
// I1 ruling: only the two *interrupt* transitions — playing→restoring and
// restoring→playing — mirror progress (t = 1 - s.t) so a controlled toggle
// keeps the visual position continuous. held→restoring and idle→playing are
// normal starts and still begin at t = 0.
function stepTrigger(s: TriggerState, i: TriggerInput): { s: TriggerState; e: TriggerEvents } {
    const e: TriggerEvents = { started: false, completed: false, restored: false }
    const n: TriggerState = { ...s, prevPlay: i.play }
    const controlled = i.play !== undefined
    const start = (t = 0) => { n.phase = "playing"; n.t = t; n.timer = 0; e.started = true }
    const restore = (t = 0) => { n.phase = "restoring"; n.t = t; n.timer = 0 }

    switch (s.phase) {
        case "idle":
            n.timer = s.timer + i.dt
            if (controlled ? i.play === true : i.clicked || (i.onCanvas && n.timer >= CANVAS_IDLE_S - EPS)) start()
            break
        case "playing":
            if (controlled && i.play === false) { restore(1 - s.t); break }
            n.t = Math.min(1, s.t + i.animDt / Math.max(1e-3, i.playDur))
            if (n.t >= 1 - EPS) { n.t = 1; n.phase = "held"; n.timer = 0; e.completed = true }
            break
        case "held":
            if (controlled) { if (i.play === false) restore(0); break }
            n.timer = s.timer + i.dt
            if (n.timer >= i.holdS - EPS) restore(0)
            break
        case "restoring":
            if (controlled && i.play === true) { start(1 - s.t); break }
            n.t = Math.min(1, s.t + i.animDt / Math.max(1e-3, i.restoreDur))
            if (n.t >= 1 - EPS) { n.phase = "idle"; n.t = 0; n.timer = 0; e.restored = true }
            break
    }
    return { s: n, e }
}

interface CardSpec {
    w: number; h: number; dpr: number; fill: string; rounded: number
    title: string; body: string; font: FramerFont | undefined; textColor: string
    image: HTMLImageElement | null; pad: number
}
interface GlyphBox { ch: string; x: number; y: number; w: number; h: number }

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + w, y, x + w, y + h, r)
    ctx.arcTo(x + w, y + h, x, y + h, r)
    ctx.arcTo(x, y + h, x, y, r)
    ctx.arcTo(x, y, x + w, y, r)
    ctx.closePath()
}

/** Paints the card into ctx (canvas already sized w*dpr × h*dpr). Returns glyph boxes in CSS px when asked. */
function drawCard(ctx: CanvasRenderingContext2D, spec: CardSpec, wantGlyphs: boolean): GlyphBox[] {
    const { w, h, dpr, pad } = spec
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const r = radiusPx(w, h, spec.rounded)
    roundRectPath(ctx, 0, 0, w, h, r)
    ctx.fillStyle = cssRgba(parseColor(spec.fill, [1, 1, 1, 1]))
    ctx.fill()
    ctx.save()
    roundRectPath(ctx, 0, 0, w, h, r)
    ctx.clip()
    let y = pad
    if (spec.image && spec.image.naturalWidth > 0) {
        const ih = Math.round(h * 0.5)
        const s = Math.max(w / spec.image.naturalWidth, ih / spec.image.naturalHeight)
        const dw = spec.image.naturalWidth * s, dh = spec.image.naturalHeight * s
        ctx.save()
        ctx.beginPath(); ctx.rect(0, 0, w, ih); ctx.clip()
        ctx.drawImage(spec.image, (w - dw) / 2, (ih - dh) / 2, dw, dh)
        ctx.restore()
        y = ih + pad
    }
    const glyphs: GlyphBox[] = []
    const color = cssRgba(parseColor(spec.textColor, [0, 0, 0, 1]))
    const title = fontShorthand(spec.font, 22, 700)
    const body = fontShorthand(spec.font ? { ...spec.font, fontSize: title.size * 0.68, fontWeight: 400 } : undefined, 15, 400)
    const block = (text: string, f: { shorthand: string; size: number; lineHeight: number }) => {
        if (!text) return
        ctx.font = f.shorthand
        ctx.fillStyle = color
        ctx.textBaseline = "top"
        ctx.textAlign = "left"
        for (const line of wrapLines((s) => ctx.measureText(s).width, text, w - pad * 2)) {
            if (y + f.size > h - pad * 0.5) break
            ctx.fillText(line, pad, y)
            if (wantGlyphs) {
                // Prefix measures, so kerning between neighbours is respected.
                let prefix = ""
                for (const ch of line) {
                    const x = pad + ctx.measureText(prefix).width
                    const cw = pad + ctx.measureText(prefix + ch).width - x
                    if (ch.trim()) glyphs.push({ ch, x, y, w: cw, h: f.lineHeight })
                    prefix += ch
                }
            }
            y += f.lineHeight
        }
        y += f.size * 0.4
    }
    block(spec.title, title)
    block(spec.body, body)
    ctx.restore()
    return glyphs
}

function loadImage(src: string | undefined): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
        if (!src || typeof Image === "undefined") return resolve(null)
        const img = new Image()
        img.crossOrigin = "anonymous"
        img.onload = () => resolve(img)
        img.onerror = () => resolve(null)
        img.src = src
    })
}

function createProgram<U extends string>(gl: WebGL2RenderingContext, vs: string, fs: string, uniforms: readonly U[]) {
    const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!
        gl.shaderSource(s, src)
        gl.compileShader(s)
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
            const log = gl.getShaderInfoLog(s) || "shader compile failed"
            gl.deleteShader(s)
            throw new Error(log)
        }
        return s
    }
    const program = gl.createProgram()!
    const vsh = sh(gl.VERTEX_SHADER, vs)
    const fsh = sh(gl.FRAGMENT_SHADER, fs)
    gl.attachShader(program, vsh)
    gl.attachShader(program, fsh)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const log = gl.getProgramInfoLog(program) || "link failed"
        gl.deleteShader(vsh)
        gl.deleteShader(fsh)
        gl.deleteProgram(program)
        throw new Error(log)
    }
    // Shaders are flagged for deletion once linked; the GL driver frees them
    // for real after they're detached, which happens when the program itself
    // is eventually deleted. No reason to keep the compile units around.
    gl.deleteShader(vsh)
    gl.deleteShader(fsh)
    const u = {} as Record<U, WebGLUniformLocation>
    for (const name of uniforms) {
        const loc = gl.getUniformLocation(program, name)
        if (!loc) {
            gl.deleteProgram(program)
            throw new Error(`uniform ${name} not found`)
        }
        u[name] = loc
    }
    return { program, u }
}
// ── /moments-kit ──

// ══ EFFECT — replace from here ══════════════════════════════════════════════

/** Tuning values. Stripped at publish; the tuned values are baked in here. */
const ADVANCED_DEFAULTS = {
    cycleMs: 900,
    laneAngle: 15,
    copies: 24,
    slots: 34,
    spacing: 8,
    hexSize: 17,
    headRadius: 124,
    headPhase: 61,
    fadeIn: 9,
    falloff: 140,
    fadeOut: 752,
    line: 16,
    lineGrow: 0,
    haloColor: "#693A81",
    halo: 25,
    haloWidth: 12,
    coreStart: 27,
    coreMax: 30,
    coreMin: 16,
    corePeak: 27,
    coreTrough: 62,
    glowColor: "#BB6FE1",
    glowRadius: 6,
    coreInner: "#6A3A8A",
    ringCount: 4,
    ringRatio: 90,
    ringStagger: 50,
    centreX: 50,
    centreY: 50,
    hover: 50,
    grain: 0,
    vignette: 0,
}

// ── moved controls (builder) ──
/**
 * Controls moved in the builder: into Advanced, out of it, or into groups of
 * their own. The code reads each one where it was first written, so the props
 * are put back in that shape before anything reads them.
 */
const MOVED_CONTROLS: { into: Record<string, string>; out: Record<string, string> } = {"into":{},"out":{"hover":"advanced"}}
const GROUP_FALLBACKS: Record<string, any> = { advanced: ADVANCED_DEFAULTS }
function withMovedControls(props: any): any {
    const out = { ...props }
    for (const [k, g] of Object.entries(MOVED_CONTROLS.into)) out[k] = props?.[g]?.[k] ?? GROUP_FALLBACKS[g]?.[k]
    for (const [k, g] of Object.entries(MOVED_CONTROLS.out)) {
        if (out[k] !== undefined) out[g] = { ...(out[g] ?? {}), [k]: out[k] }
    }
    return out
}
// ── /moved controls ──

/** Effect-only props (≤ 3). Add matching rows at the end of addPropertyControls. */
interface EffectProps {
    lanes?: number
    glow?: number
    advanced?: Partial<typeof ADVANCED_DEFAULTS>
}

/** Extra uniforms for this effect, set every frame. */
function effectUniforms(gl: WebGL2RenderingContext, u: (name: string) => WebGLUniformLocation | null, p: Props): void {
    const adv = { ...ADVANCED_DEFAULTS, ...(p.advanced ?? {}) }
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
    const f1 = (name: string, v: number) => gl.uniform1f(u(name), v)
    const c3 = (name: string, v: unknown, d: RGBA) => {
        const c = parseColor(typeof v === "string" ? v : undefined, d)
        gl.uniform3f(u(name), c[0], c[1], c[2])
    }
    const cycleMs = clamp(num(adv.cycleMs, 900), 100, 10000)
    f1("uLanes", Math.round(clamp(num(p.lanes, 12), 3, 48)))
    f1("uGlow", clamp(num(p.glow, 60), 0, 100) / 60)
    f1("uHoverAmt", clamp(num(adv.hover, 50), 0, 100) / 50)
    f1("uCycle", cycleMs / 1000)
    f1("uLaneAngle", (num(adv.laneAngle, 15) * Math.PI) / 180)
    f1("uCopies", Math.round(clamp(num(adv.copies, 10), 1, 40)))
    f1("uSlots", Math.round(clamp(num(adv.slots, 30), 2, 60)))
    f1("uSpacing", 1 + clamp(num(adv.spacing, 10), 2, 80) / 100)
    f1("uHexSize", clamp(num(adv.hexSize, 17), 2, 40) / 100)
    f1("uHeadR", clamp(num(adv.headRadius, 37), 1, 300) / 100)
    f1("uHeadPhase", clamp(num(adv.headPhase, 61), 0, 100) / 100)
    f1("uFadeIn", clamp(num(adv.fadeIn, 14), 1, 200) / 100)
    f1("uFalloff", clamp(num(adv.falloff, 140), 0, 500) / 100)
    f1("uFadeOut", clamp(num(adv.fadeOut, 240), 20, 1000) / 100)
    f1("uLine", clamp(num(adv.line, 3), 0, 40) / 1000)
    f1("uLineGrow", clamp(num(adv.lineGrow, 3), 0, 40) / 1000)
    c3("uHaloCol", adv.haloColor, [0.41, 0.23, 0.51, 1])
    f1("uHalo", clamp(num(adv.halo, 45), 0, 200) / 100)
    f1("uHaloW", clamp(num(adv.haloWidth, 10), 1, 100) / 1000)
    const cMin = clamp(num(adv.coreMin, 16), 1, 200) / 100
    const cMax = Math.max(cMin + 0.001, clamp(num(adv.coreMax, 42), 1, 200) / 100)
    f1("uCoreStart", clamp(num(adv.coreStart, 27), 1, 200) / 100)
    f1("uCoreMax", cMax)
    f1("uCoreMin", cMin)
    const peak = clamp(num(adv.corePeak, 27), 1, 98) / 100
    f1("uCorePeak", peak)
    f1("uCoreTrough", Math.max(peak + 0.01, clamp(num(adv.coreTrough, 61), 2, 99) / 100))
    c3("uGlowCol", adv.glowColor, [0.73, 0.44, 0.88, 1])
    f1("uGlowR", clamp(num(adv.glowRadius, 6), 0, 50) / 100)
    c3("uCoreInner", adv.coreInner, [0.42, 0.23, 0.54, 1])
    f1("uRingCount", Math.round(clamp(num(adv.ringCount, 3), 0, 4)))
    f1("uRingRatio", clamp(num(adv.ringRatio, 70), 10, 95) / 100)
    f1("uRingLag", clamp(num(adv.ringStagger, 50), 0, 1000) / cycleMs)
    gl.uniform2f(u("uCentre"), clamp(num(adv.centreX, 50), 0, 100) / 100, 1 - clamp(num(adv.centreY, 50), 0, 100) / 100)
    f1("uGrain", clamp(num(adv.grain, 0), 0, 100) / 100)
    f1("uVignette", clamp(num(adv.vignette, 0), 0, 100) / 100)
}

/* Hexagon hyperspace: 12 lanes (in pairs either side of the hexagon's axes) of tightly
   nested flat-top hexagon outlines marching outward in log-radius (perspective fly-through),
   one wave per cycle, around a pulsing core hexagon. */
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uPress;
uniform float uPulse;
uniform vec3 uBg;
uniform vec3 uBase;
uniform vec3 uAccent;
uniform float uScale;
uniform float uHoverAmt;
uniform float uLanes;
uniform float uGlow;
uniform float uCycle;
uniform float uLaneAngle;
uniform float uCopies;
uniform float uSlots;
uniform float uSpacing;
uniform float uHexSize;
uniform float uHeadR;
uniform float uHeadPhase;
uniform float uFadeIn;
uniform float uFalloff;
uniform float uFadeOut;
uniform float uLine;
uniform float uLineGrow;
uniform vec3 uHaloCol;
uniform float uHalo;
uniform float uHaloW;
uniform float uCoreStart;
uniform float uCoreMax;
uniform float uCoreMin;
uniform float uCorePeak;
uniform float uCoreTrough;
uniform vec3 uGlowCol;
uniform float uGlowR;
uniform vec3 uCoreInner;
uniform float uRingCount;
uniform float uRingRatio;
uniform float uRingLag;
uniform vec2 uCentre;
uniform float uGrain;
uniform float uVignette;
out vec4 outColor;

const float PI = 3.14159265;

// Flat-top hexagon "apothem distance": edges at y = ±r, vertices left and right.
float hexD(vec2 p) { p = abs(p); return max(p.y, dot(p, vec2(0.8660254, 0.5))); }

float eOut(float x) { x = clamp(x, 0.0, 1.0); float y = 1.0 - x; return 1.0 - y * y * y; }
float eIn(float x) { x = clamp(x, 0.0, 1.0); return mix(x, x * x, 0.6); }

// Core width (vertex to vertex, height units) over the cycle.
float coreW(float f) {
    f = fract(f);
    float pk = uCorePeak;
    float tr = max(uCoreTrough, pk + 0.01);
    if (f < pk) return mix(uCoreStart, uCoreMax, eOut(f / max(pk, 1e-4)));
    if (f < tr) return mix(uCoreMax, uCoreMin, smoothstep(0.0, 1.0, (f - pk) / max(tr - pk, 1e-4)));
    return mix(uCoreMin, uCoreStart, eIn((f - tr) / max(1.0 - tr, 1e-4)));
}

// How much of the core is the darker interior (ring look) vs solid fill.
float innerFrac(float f) {
    f = fract(f);
    if (f < 0.12) return mix(0.2, 0.8, smoothstep(0.0, 0.12, f));
    if (f < 0.45) return mix(0.8, 0.7, smoothstep(0.12, 0.45, f));
    if (f < 0.68) return mix(0.7, 0.38, smoothstep(0.45, 0.68, f));
    return mix(0.38, 0.2, smoothstep(0.68, 1.0, f));
}

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

void main() {
    vec2 frag = gl_FragCoord.xy;
    float px = 1.0 / max(uRes.y, 1.0);
    float hv = uHover * uHoverAmt;
    // Press held (eased 0..1) and the decaying kick of the last tap, both scaled by Hover.
    float pr = clamp(uPress, 0.0, 1.0) * uHoverAmt;
    float kick = exp(-uPulse * 5.0) * uHoverAmt;
    vec2 c = uCentre * uRes;
    vec2 p = (frag - c) / max(uRes.y, 1.0);
    vec2 m = uMouse - 0.5;
    // Steering: the vanishing point leans toward the pointer (core more than lanes, for depth).
    vec2 shift = vec2(m.x * uRes.x / max(uRes.y, 1.0), m.y) * 0.16 * hv;
    float sc = max(uScale, 0.05);
    vec2 qL = (p - shift * 0.6) / sc;
    vec2 qC = (p - shift) / sc;
    float pxs = px / sc;

    float tau = uTime / max(uCycle, 0.05);
    float phi = fract(tau);

    // ── lanes: copies march outward in log-radius; one wave of uCopies per cycle ──
    float lanes = max(uLanes, 1.0);
    float stp = 2.0 * PI / lanes;
    float ang = atan(qL.y, qL.x + 1e-6);
    float k0 = floor((ang - uLaneAngle) / stp + 0.5);
    float dl = log(max(uSpacing, 1.0001));
    float N = max(floor(uSlots + 0.5), 1.0);
    float M = clamp(floor(uCopies + 0.5), 1.0, N);
    float P = N * dl;
    float Lbase = log(max(uHeadR, 1e-3)) - uHeadPhase * P;
    float s = tau * N;
    float ext = uHexSize * 1.1547;
    float mg = 3.0 * uHaloW + 2.0 * pxs;
    float lowest = log(max(uFadeIn * 0.5, 1e-4));

    vec3 lane = vec3(0.0);
    float halo = 0.0;
    for (int dk = -1; dk <= 1; dk++) {
        float th = uLaneAngle + (k0 + float(dk)) * stp;
        vec2 dir = vec2(cos(th), sin(th));
        float along = dot(qL, dir);
        if (along <= 1e-3) continue;
        float lo = max(log(max(along - mg, 1e-4) / (1.0 + ext)), lowest);
        float hi = log((along + mg) / max(1.0 - ext, 0.05));
        float mStart = ceil(s - (hi - Lbase) / dl);
        float mEnd = floor(s - (lo - Lbase) / dl);
        for (int j = 0; j < 16; j++) {
            float mm = mStart + float(j);
            if (mm > mEnd) break;
            if (mod(mm, N) > M - 0.5) continue;
            float d = exp(Lbase + (s - mm) * dl);
            float r = d * uHexSize;
            float e = abs(hexD(qL - dir * d) - r);
            float w = 0.5 * (uLine + uLineGrow * d);
            float ln = 1.0 - smoothstep(w, w + pxs * 1.2, e);
            float b = 1.4 * exp(-uFalloff * d)
                * smoothstep(uFadeIn * 0.5, uFadeIn, d)
                * (1.0 - smoothstep(uFadeOut * 0.6, uFadeOut, d));
            lane += uBase * b * ln;
            halo += b * exp(-e / max(uHaloW, 1e-4));
        }
    }

    // ── core hexagon ──
    float Wc = coreW(phi) * (1.0 + 0.1 * hv + 0.18 * pr + 0.25 * kick);
    float a = Wc / 2.3094;
    float hdC = hexD(qC);
    float norm = clamp((Wc - uCoreMin) / max(uCoreMax - uCoreMin, 1e-4), 0.0, 1.0);
    float inner = innerFrac(phi);
    float body = 1.0 - smoothstep(a - pxs, a + pxs, hdC);
    float hole = 1.0 - smoothstep(a * inner - pxs, a * inner + pxs, hdC);
    float ringIn = 0.0;
    float ringFill = 0.0;
    for (int i = 1; i <= 4; i++) {
        if (float(i) > uRingCount + 0.5) break;
        float ai = coreW(phi - float(i) * uRingLag) / 2.3094 * pow(uRingRatio, float(i));
        float rl = 1.0 - smoothstep(0.006, 0.006 + pxs * 1.2, abs(hdC - ai));
        ringIn = max(ringIn, rl * hole);
        ringFill = max(ringFill, rl * (1.0 - hole));
    }
    float glowMask = exp(-max(hdC - a, 0.0) / max(uGlowR * (0.7 + 0.6 * norm), 1e-4));

    // ── pointer: steering (above), a lit pool of lanes under the pointer ──
    vec2 mp = (uMouse * uRes - frag) / max(uRes.y, 1.0);
    float ptr = exp(-dot(mp, mp) * 6.0);

    // ── tap: two hexagonal shockwaves race out from the core ──
    float shock = 0.0;
    for (int i = 0; i < 2; i++) {
        float t = uPulse - float(i) * 0.12;
        if (t < 0.0 || t > 1.2) continue;
        float k = t / 1.2;
        float R = a + eOut(k) * 7.0;
        float wv = 0.02 + 0.1 * k;
        shock += (1.0 - k) * (1.0 - k) * exp(-abs(hdC - R) / wv) * (i == 0 ? 1.0 : 0.5);
    }
    shock *= uHoverAmt;

    vec3 col = uBg;
    col += lane * (1.0 + glowMask * 1.6 * uGlow + ptr * 1.4 * hv + 0.9 * pr + shock * 2.5);
    col += uHaloCol * (1.0 - exp(-halo)) * uHalo * (0.6 + 0.4 * uGlow) * (1.0 + 0.8 * pr + ptr * hv);
    col += uGlowCol * glowMask * 0.9 * uGlow * (0.7 + 0.5 * norm) * (1.0 - body) * (1.0 + 0.6 * pr + kick);
    col += mix(uGlowCol, uAccent, 0.5) * shock * 0.9 * (1.0 - body);
    vec3 coreCol = mix(uAccent * (0.88 + 0.2 * norm), uCoreInner, hole);
    coreCol = mix(coreCol, uGlowCol, ringFill * 0.35);
    coreCol = mix(coreCol, uAccent, ringIn);
    coreCol = mix(coreCol, uAccent, clamp(kick * 0.6 + pr * 0.3, 0.0, 1.0));
    col = mix(col, coreCol, body);

    vec2 uv = frag / max(uRes, vec2(1.0));
    vec2 vq = (uv - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
    col *= 1.0 - uVignette * smoothstep(0.3, 1.0, length(vq) * 1.2);
    col += (h21(frag + fract(uTime * 7.13) * 311.0) - 0.5) * uGrain * 0.18;
    outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`

// ══ /EFFECT ═════════════════════════════════════════════════════════════════

interface Props extends EffectProps {
    background?: string
    baseColor?: string
    accentColor?: string
    speed?: number
    scale?: number
    style?: CSSProperties
}

function num(v: unknown, d: number): number {
    return typeof v === "number" && Number.isFinite(v) ? v : d
}

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`

export default function HexagonHyperspace(props: Props) {
    props = withMovedControls(props)
    // Read live from propsRef; destructured here so their defaults sit in the signature.
    const { background = "#010001", baseColor = "#9E59C1", accentColor = "#ECC9FA", speed = 30, scale = 10, style } = props
    void [baseColor, accentColor, speed, scale]
    const rootRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const propsRef = useRef(props)
    propsRef.current = props

    useEffect(() => {
        const root = rootRef.current
        const canvas = canvasRef.current
        if (!root || !canvas) return
        const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false })
        if (!gl) return
        const reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

        const sh = (type: number, src: string) => {
            const s = gl.createShader(type)!
            gl.shaderSource(s, src)
            gl.compileShader(s)
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error("HexagonHyperspace shader:", gl.getShaderInfoLog(s))
            return s
        }
        const prog = gl.createProgram()!
        gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
        gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
        gl.linkProgram(prog)
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            console.error("HexagonHyperspace link:", gl.getProgramInfoLog(prog))
            return
        }
        gl.useProgram(prog)
        const buf = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, buf)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
        const loc = gl.getAttribLocation(prog, "aPos")
        gl.enableVertexAttribArray(loc)
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
        const cache = new Map<string, WebGLUniformLocation | null>()
        const u = (name: string) => {
            if (!cache.has(name)) cache.set(name, gl.getUniformLocation(prog, name))
            return cache.get(name) ?? null
        }

        let W = 0
        let H = 0
        const resize = () => {
            W = root.offsetWidth
            H = root.offsetHeight
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.max(1, Math.round(W * dpr))
            canvas.height = Math.max(1, Math.round(H * dpr))
        }
        const ro = new ResizeObserver(resize)
        ro.observe(root)
        resize()

        let mx = 0.5
        let my = 0.5
        let tx = 0.5
        let ty = 0.5
        let over = 0
        let hov = 0
        const onMove = (e: PointerEvent) => {
            if (W <= 0 || H <= 0) return
            tx = e.offsetX / W
            ty = 1 - e.offsetY / H
            over = 1
        }
        const onLeave = () => {
            over = 0
        }
        let down = false
        let press = 0
        let pulse = 99
        const onDown = (e: PointerEvent) => {
            onMove(e)
            down = true
            pulse = 0
        }
        const onUp = () => {
            down = false
        }
        canvas.addEventListener("pointermove", onMove)
        canvas.addEventListener("pointerleave", onLeave)
        canvas.addEventListener("pointerdown", onDown)
        window.addEventListener("pointerup", onUp)
        window.addEventListener("pointercancel", onUp)

        let clock = 0
        let raf = 0
        let last = -1
        const frame = (now: number) => {
            raf = requestAnimationFrame(frame)
            const dt = last < 0 ? 0 : Math.min((now - last) / 1000, 1 / 20)
            last = now
            const p = propsRef.current
            const hoverAmt = Math.max(0, Math.min(100, num(p.advanced?.hover, 50))) / 50
            pulse = Math.min(pulse + dt, 99)
            press += ((down ? 1 : 0) - press) * (1 - Math.exp(-dt * (down ? 5 : 2.5)))
            // Warp: hovering cruises a little faster, holding punches to warp, a tap kicks a burst.
            const warp = 1 + hoverAmt * (0.35 * hov + 1.8 * press + 2.5 * Math.exp(-pulse * 4))
            clock = (clock + dt * (Math.max(0, Math.min(100, num(p.speed, 50))) / 50) * warp * (reduced ? 0.25 : 1)) % 3600
            const k = 1 - Math.exp(-dt * 6)
            mx += (tx - mx) * k
            my += (ty - my) * k
            hov += (over - hov) * k
            const bg = parseColor(p.background, [0.03, 0.03, 0.04, 1])
            const base = parseColor(p.baseColor, [0.23, 0.18, 0.55, 1])
            const acc = parseColor(p.accentColor, [0.91, 0.42, 0.57, 1])
            gl.viewport(0, 0, canvas.width, canvas.height)
            gl.uniform2f(u("uRes"), canvas.width, canvas.height)
            gl.uniform1f(u("uTime"), clock)
            gl.uniform2f(u("uMouse"), mx, my)
            // Raw 0..1: the FRAG scales it by the Advanced `hover` row (RULES.md).
            gl.uniform1f(u("uHover"), hov)
            gl.uniform1f(u("uPress"), press)
            gl.uniform1f(u("uPulse"), pulse)
            gl.uniform3f(u("uBg"), bg[0], bg[1], bg[2])
            gl.uniform3f(u("uBase"), base[0], base[1], base[2])
            gl.uniform3f(u("uAccent"), acc[0], acc[1], acc[2])
            gl.uniform1f(u("uScale"), Math.max(10, Math.min(300, num(p.scale, 100))) / 100)
            effectUniforms(gl, u, p)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        }
        raf = requestAnimationFrame(frame)
        return () => {
            cancelAnimationFrame(raf)
            ro.disconnect()
            canvas.removeEventListener("pointermove", onMove)
            canvas.removeEventListener("pointerleave", onLeave)
            canvas.removeEventListener("pointerdown", onDown)
            window.removeEventListener("pointerup", onUp)
            window.removeEventListener("pointercancel", onUp)
        }
    }, [])

    return (
        <div ref={rootRef} style={{ position: "relative", width: "100%", height: "100%", minWidth: 1200, minHeight: 800, overflow: "hidden", background, ...style }}>
            <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
        </div>
    )
}

