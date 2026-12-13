import { useEffect, useRef } from 'react'

interface PetalParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vRot: number
  swayPhase: number
  swaySpeed: number
  kind: 'petal' | 'leaf'
  color: string
  veinColor: string
  alpha: number
}

interface WashiSakuraParticlesProps {
  isDark?: boolean
  windBurstNonce?: number
  density?: number
}

const LIGHT_PETALS = [
  { color: '#F4A9BC', vein: '#D97B93' },
  { color: '#FADCE4', vein: '#E89EB2' },
  { color: '#EC859E', vein: '#C25974' },
]

const LIGHT_LEAVES = [
  { color: '#83A176', vein: '#5C7750' },
  { color: '#A3BC95', vein: '#738E66' },
]

const DARK_PETALS = [
  { color: '#FF8FC0', vein: '#D4578E' },
  { color: '#FFD0E6', vein: '#E69BBF' },
  { color: '#F472B6', vein: '#B8427D' },
]

const DARK_LEAVES = [
  { color: '#78A889', vein: '#4F7A5F' },
  { color: '#9CC4AA', vein: '#679377' },
]

/**
 * Interactive fixed overlay painting wind-reactive sakura blossoms and young
 * leaves that respond live to scroll velocity, pointer wind, and bursts.
 */
export function WashiSakuraParticles({
  isDark = false,
  windBurstNonce = 0,
  density = 30,
}: WashiSakuraParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<PetalParticle[]>([])
  const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 })
  const scrollVelRef = useRef(0)
  const isDarkRef = useRef(isDark)
  isDarkRef.current = isDark

  // Spawn an immediate whirlwind gust when user stamps Hanko or triggers wind
  useEffect(() => {
    if (windBurstNonce === 0) return
    const list = particlesRef.current
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200
    const h = typeof window !== 'undefined' ? window.innerHeight : 800
    for (let i = 0; i < list.length; i++) {
      const p = list[i]
      p.vx += (Math.random() - 0.35) * 4.5
      p.vy += (Math.random() - 0.5) * 3.2
      p.vRot += (Math.random() - 0.5) * 0.08
      if (Math.random() < 0.3) {
        p.x = Math.random() * w
        p.y = Math.random() * h * 0.45
      }
    }
  }, [windBurstNonce])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || typeof window === 'undefined') return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const makeParticle = (startTop = false): PetalParticle => {
      const w = window.innerWidth
      const h = window.innerHeight
      const isLeaf = Math.random() < 0.28
      const paletteSet = isDarkRef.current
        ? isLeaf
          ? DARK_LEAVES
          : DARK_PETALS
        : isLeaf
        ? LIGHT_LEAVES
        : LIGHT_PETALS
      const picked = paletteSet[Math.floor(Math.random() * paletteSet.length)]

      return {
        x: Math.random() * (w + 120) - 40,
        y: startTop ? -24 - Math.random() * 140 : Math.random() * h,
        vx: -0.45 - Math.random() * 0.65,
        vy: 0.65 + Math.random() * 0.85,
        size: isLeaf ? 9 + Math.random() * 6 : 8 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.032,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.02,
        kind: isLeaf ? 'leaf' : 'petal',
        color: picked.color,
        veinColor: picked.vein,
        alpha: 0.62 + Math.random() * 0.34,
      }
    }

    particlesRef.current = Array.from({ length: density }, () => makeParticle(false))

    let lastScrollY = window.scrollY
    const onScroll = () => {
      const nowY = window.scrollY
      const delta = nowY - lastScrollY
      lastScrollY = nowY
      scrollVelRef.current = Math.max(-18, Math.min(18, scrollVelRef.current + delta * 0.085))
    }

    const onMouseMove = (e: MouseEvent) => {
      const m = mouseRef.current
      if (m.lastX > -9000) {
        m.vx = (e.clientX - m.lastX) * 0.14
        m.vy = (e.clientY - m.lastY) * 0.14
      }
      m.x = e.clientX
      m.y = e.clientY
      m.lastX = e.clientX
      m.lastY = e.clientY
    }

    const onClick = (e: MouseEvent) => {
      const list = particlesRef.current
      for (let i = 0; i < list.length; i++) {
        const p = list[i]
        const dx = p.x - e.clientX
        const dy = p.y - e.clientY
        const dist = Math.hypot(dx, dy)
        if (dist < 180 && dist > 1) {
          const push = (1 - dist / 180) * 5.2
          p.vx += (dx / dist) * push
          p.vy += (dy / dist) * push - 1.2
          p.vRot += (Math.random() - 0.5) * 0.12
        }
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('click', onClick, { passive: true })

    const drawShape = (p: PetalParticle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.alpha
      const s = p.size

      if (p.kind === 'petal') {
        // Authentic notched sakura petal silhouette
        ctx.beginPath()
        ctx.moveTo(0, s * 0.65)
        ctx.bezierCurveTo(-s * 0.72, s * 0.25, -s * 0.68, -s * 0.55, -s * 0.18, -s * 0.65)
        ctx.lineTo(0, -s * 0.42)
        ctx.lineTo(s * 0.18, -s * 0.65)
        ctx.bezierCurveTo(s * 0.68, -s * 0.55, s * 0.72, s * 0.25, 0, s * 0.65)
        ctx.closePath()
        ctx.fillStyle = p.color
        ctx.fill()

        ctx.strokeStyle = p.veinColor
        ctx.lineWidth = 0.65
        ctx.globalAlpha = p.alpha * 0.45
        ctx.stroke()
      } else {
        // Pointed spring sakura leaf with delicate midrib ink vein
        ctx.beginPath()
        ctx.moveTo(0, -s * 0.75)
        ctx.quadraticCurveTo(s * 0.58, -s * 0.1, 0, s * 0.75)
        ctx.quadraticCurveTo(-s * 0.58, -s * 0.1, 0, -s * 0.75)
        ctx.closePath()
        ctx.fillStyle = p.color
        ctx.fill()

        ctx.beginPath()
        ctx.moveTo(0, -s * 0.58)
        ctx.lineTo(0, s * 0.68)
        ctx.strokeStyle = p.veinColor
        ctx.lineWidth = 0.75
        ctx.globalAlpha = p.alpha * 0.7
        ctx.stroke()
      }
      ctx.restore()
    }

    let rafId = 0
    let lastTime = performance.now()

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5)
      lastTime = now

      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      const list = particlesRef.current
      const sv = scrollVelRef.current
      scrollVelRef.current *= 0.91

      const m = mouseRef.current
      m.vx *= 0.88
      m.vy *= 0.88

      for (let i = 0; i < list.length; i++) {
        const p = list[i]
        if (!reducedMotion) {
          p.swayPhase += p.swaySpeed * dt
          const swayX = Math.sin(p.swayPhase) * 0.45

          // Gentle cursor wind interaction
          const dx = p.x - m.x
          const dy = p.y - m.y
          const dist = Math.hypot(dx, dy)
          if (dist < 130 && dist > 1) {
            const force = (1 - dist / 130) * 0.42
            p.vx += ((dx / dist) * force + m.vx * 0.08) * dt
            p.vy += ((dy / dist) * force + m.vy * 0.08) * dt
          }

          // Scroll sweep drags petals & leaves playfully
          p.x += (p.vx + swayX - Math.abs(sv) * 0.18) * dt
          p.y += (p.vy - sv * 0.42) * dt
          p.rot += (p.vRot + Math.abs(sv) * 0.004) * dt

          // Damping back to gentle breeze velocity
          p.vx += (-0.48 - p.vx) * 0.025 * dt
          p.vy += (0.85 - p.vy) * 0.03 * dt

          if (p.y > h + 36) {
            const fresh = makeParticle(true)
            list[i] = fresh
          } else if (p.y < -180 && sv > 2) {
            p.y = h + 20
            p.x = Math.random() * w
          }
          if (p.x < -50) p.x = w + 30
          if (p.x > w + 50) p.x = -30
        }

        drawShape(p)
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('click', onClick)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  )
}
