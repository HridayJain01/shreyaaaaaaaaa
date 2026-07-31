import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useFinePointer } from '../lib/hooks'

type Heart = { id: number; x: number; y: number; drift: number; size: number }

/** Every so often, a very small heart trails the cursor. Desktop only. */
export default function CursorHearts() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    if (!fine || reduced) return

    let last = 0
    let lastX = 0
    let lastY = 0
    let id = 0

    const onMove = (e: MouseEvent) => {
      const now = performance.now()
      const moved = Math.hypot(e.clientX - lastX, e.clientY - lastY)
      lastX = e.clientX
      lastY = e.clientY
      // rare enough to feel like a small secret
      if (now - last < 420 || moved < 14 || Math.random() > 0.32) return
      last = now
      const heart: Heart = {
        id: id++,
        x: e.clientX + (Math.random() - 0.5) * 16,
        y: e.clientY + (Math.random() - 0.5) * 16,
        drift: (Math.random() - 0.5) * 26,
        size: 8 + Math.random() * 6,
      }
      setHearts((prev) => [...prev.slice(-9), heart])
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== heart.id))
      }, 1500)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [fine, reduced])

  if (!fine || reduced) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden>
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="absolute text-rose/70"
            style={{ left: h.x, top: h.y, fontSize: h.size }}
            initial={{ opacity: 0, scale: 0.4, y: 0 }}
            animate={{ opacity: 0.8, scale: 1, y: -28, x: h.drift }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          >
            ♡
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}
