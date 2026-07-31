import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type Point = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
}

/**
 * Every possibility, drifting. When `converged` flips, they all
 * let go except one — the one that was always going to be her.
 */
export default function StarField({
  converged,
  className = '',
}: {
  converged: boolean
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const convergedRef = useRef(converged)
  const reduced = useReducedMotion()

  convergedRef.current = converged

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let points: Point[] = []
    let raf = 0
    let visible = true
    let fade = 1
    let hero = 0

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const build = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.round(Math.min(260, Math.max(90, (width * height) / 5200)))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: 0.4 + Math.random() * 1.5,
        a: 0.18 + Math.random() * 0.62,
      }))
    }

    const heroPos = () => ({ x: width / 2, y: height * 0.4 })

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      const target = convergedRef.current ? 0 : 1
      fade += (target - fade) * 0.03
      hero += ((convergedRef.current ? 1 : 0) - hero) * 0.03

      ctx.fillStyle = '#F7E6D2'
      for (const p of points) {
        if (!reduced) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < -4) p.x = width + 4
          if (p.x > width + 4) p.x = -4
          if (p.y < -4) p.y = height + 4
          if (p.y > height + 4) p.y = -4
        }
        ctx.globalAlpha = p.a * fade
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // the one that stayed
      const { x, y } = heroPos()
      const pulse = reduced ? 1 : 1 + Math.sin(t / 900) * 0.12
      const strength = Math.max(0.12, hero)

      const glow = ctx.createRadialGradient(x, y, 0, x, y, 90 * pulse * strength + 8)
      glow.addColorStop(0, `rgba(255,240,206,${0.55 * strength})`)
      glow.addColorStop(0.45, `rgba(244,217,160,${0.18 * strength})`)
      glow.addColorStop(1, 'rgba(244,217,160,0)')
      ctx.globalAlpha = 1
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(x, y, 90 * pulse * strength + 10, 0, Math.PI * 2)
      ctx.fill()

      ctx.globalAlpha = Math.max(0.35 * fade, hero)
      ctx.fillStyle = '#FFF6E4'
      ctx.beginPath()
      ctx.arc(x, y, 1.6 + 1.4 * hero * pulse, 0, Math.PI * 2)
      ctx.fill()

      ctx.globalAlpha = 1
    }

    const loop = (t: number) => {
      if (visible) draw(t)
      raf = requestAnimationFrame(loop)
    }

    build()
    if (reduced) {
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(() => {
      build()
      if (reduced) draw(0)
    })
    ro.observe(wrap)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0 },
    )
    io.observe(wrap)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduced])

  return (
    <div ref={wrapRef} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
