import { useEffect, useRef } from 'react'
import { type AmbientSceneId } from '../lib/ambientScenes'

interface AmbientWorldCanvasProps {
  sceneIndex: AmbientSceneId
  reducedMotion?: boolean
}

export function AmbientWorldCanvas({
  sceneIndex,
  reducedMotion = false,
}: AmbientWorldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX / Math.max(window.innerWidth, 1)
      pointerRef.current.y = e.clientY / Math.max(window.innerHeight, 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let width = 0
    let height = 0

    interface RainDrop {
      x: number
      y: number
      len: number
      speed: number
      alpha: number
    }

    const drops: RainDrop[] = Array.from({ length: 78 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 14 + Math.random() * 24,
      speed: 0.008 + Math.random() * 0.014,
      alpha: 0.06 + Math.random() * 0.14,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || 1344
      height = canvas.clientHeight || 756
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001
      const px = pointerRef.current.x
      const py = pointerRef.current.y

      ctx.clearRect(0, 0, width, height)

      if (sceneIndex === 0) {
        // Subtle nocturnal rain streaks over the botanical plate
        ctx.lineWidth = 1
        for (const drop of drops) {
          if (!reducedMotion) {
            drop.y += drop.speed
            drop.x -= drop.speed * 0.16
            if (drop.y > 1.05) {
              drop.y = -0.05
              drop.x = Math.random()
            }
            if (drop.x < -0.05) drop.x = 1.05
          }
          const x = drop.x * width
          const y = drop.y * height
          ctx.strokeStyle = `rgba(210, 232, 224, ${drop.alpha})`
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x - drop.len * 0.16, y + drop.len)
          ctx.stroke()
        }
      } else if (sceneIndex === 1) {
        // Scene 02: Deep obsidian relief blocks underlit by electric cobalt (#0038FF)
        const base = ctx.createLinearGradient(0, 0, 0, height)
        base.addColorStop(0, '#020308')
        base.addColorStop(0.55, '#030612')
        base.addColorStop(1, '#02040B')
        ctx.fillStyle = base
        ctx.fillRect(0, 0, width, height)

        const gx = width * (0.35 + px * 0.3)
        const gy = height * (0.48 + py * 0.25)
        const cobaltGlow = ctx.createRadialGradient(gx, gy, 30, gx, gy, width * 0.62)
        cobaltGlow.addColorStop(0, 'rgba(0, 56, 255, 0.42)')
        cobaltGlow.addColorStop(0.45, 'rgba(10, 88, 255, 0.18)')
        cobaltGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = cobaltGlow
        ctx.fillRect(0, 0, width, height)

        // Sculptural matte obsidian stepped relief slab silhouettes
        const cols = 9
        const rows = 5
        const slabW = width / cols
        const slabH = (height * 0.44) / rows
        const startY = height * 0.58
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const phase = Math.sin(t * 0.9 + c * 0.7 + r * 0.9) * 0.5 + 0.5
            const lift = reducedMotion ? 0 : phase * 10
            const x = c * slabW + 10
            const y = startY + r * slabH - lift
            const w = slabW - 20
            const h = slabH - 12

            ctx.fillStyle = `rgba(0, 56, 255, ${0.14 + phase * 0.24})`
            ctx.fillRect(x - 2, y + 6, w + 4, h)

            const slabGrad = ctx.createLinearGradient(x, y, x, y + h)
            slabGrad.addColorStop(0, '#1C202B')
            slabGrad.addColorStop(1, '#0D1018')
            ctx.fillStyle = slabGrad
            ctx.fillRect(x, y, w, h)

            ctx.strokeStyle = `rgba(110, 155, 255, ${0.12 + phase * 0.22})`
            ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1)
          }
        }
      } else {
        // Scene 03: Glacial Abyss fluid & caustic specular ribbons
        const abyss = ctx.createLinearGradient(0, 0, 0, height)
        abyss.addColorStop(0, '#020F17')
        abyss.addColorStop(0.5, '#041E2B')
        abyss.addColorStop(1, '#02121B')
        ctx.fillStyle = abyss
        ctx.fillRect(0, 0, width, height)

        const bands = 5
        for (let i = 0; i < bands; i++) {
          const cx =
            width * (0.18 + i * 0.17 + (reducedMotion ? 0 : Math.sin(t * 0.45 + i) * 0.05) + (px - 0.5) * 0.06)
          const cy =
            height * (0.28 + (i % 2) * 0.36 + (reducedMotion ? 0 : Math.cos(t * 0.35 + i) * 0.05) + (py - 0.5) * 0.06)
          const r = width * (0.26 + (i % 3) * 0.07)
          const radial = ctx.createRadialGradient(cx, cy, 10, cx, cy, r)
          radial.addColorStop(0, i % 2 === 0 ? 'rgba(168, 220, 235, 0.24)' : 'rgba(14, 90, 125, 0.36)')
          radial.addColorStop(0.55, 'rgba(10, 62, 88, 0.14)')
          radial.addColorStop(1, 'rgba(2, 15, 23, 0)')
          ctx.fillStyle = radial
          ctx.fillRect(0, 0, width, height)
        }
      }

      if (!reducedMotion) {
        raf = window.requestAnimationFrame(drawFrame)
      }
    }

    raf = window.requestAnimationFrame(drawFrame)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [sceneIndex, reducedMotion])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      {sceneIndex === 0 && (
        <img
          src="/assets/plates/scene-botanical-rain.png"
          alt="Rainy nocturnal botanical forest canopy reflected in dark stillness"
          className="h-full w-full object-cover object-center"
        />
      )}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {/* Perimeter dark HUD contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[86px] bg-gradient-to-b from-black/85 via-black/58 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[112px] bg-gradient-to-t from-black/88 via-black/55 to-transparent"
      />
    </div>
  )
}
