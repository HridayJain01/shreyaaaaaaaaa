import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { seeded } from '../lib/hooks'

type Props = {
  count?: number
  seed?: number
  className?: string
  color?: string
}

/**
 * Very soft ambient dust. Pure CSS so it costs almost nothing
 * on a phone; deterministic so it never re-scatters on re-render.
 */
export default function Particles({
  count = 34,
  seed = 28022,
  className = '',
  color = 'rgba(244, 217, 160, 0.75)',
}: Props) {
  const reduced = useReducedMotion()

  const dots = useMemo(() => {
    const rand = seeded(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: rand() * 100,
      top: rand() * 100,
      size: 1 + rand() * 2.4,
      delay: rand() * 9,
      dur: 7 + rand() * 9,
      opacity: 0.2 + rand() * 0.5,
    }))
  }, [count, seed])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            background: color,
            opacity: d.opacity,
            boxShadow: `0 0 ${d.size * 4}px ${color}`,
            animation: reduced
              ? undefined
              : `drift ${d.dur}s ease-in-out ${d.delay}s infinite, twinkle ${d.dur * 0.7}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
