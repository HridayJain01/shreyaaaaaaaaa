import type { ReactNode } from 'react'
import { motion, useMotionTemplate, useTransform, type MotionValue } from 'framer-motion'

type Props = {
  children: ReactNode
  progress: MotionValue<number>
  /** [in, full, holdEnd, out] — or [in, full] to stay for good */
  range: [number, number, number, number] | [number, number]
  className?: string
  rise?: number
}

/**
 * A line of the story that fades in, holds, and lets go —
 * timed entirely by how far you've scrolled through the scene.
 */
export default function ScrollLine({ children, progress, range, className = '', rise = 22 }: Props) {
  const stops = range as number[]
  const values = range.length === 4 ? [0, 1, 1, 0] : [0, 1]
  const opacity = useTransform(progress, stops, values)
  const y = useTransform(progress, [stops[0], stops[1]], [rise, 0])
  const blur = useTransform(progress, [stops[0], stops[1]], [8, 0])
  const filter = useMotionTemplate`blur(${blur}px)`

  return (
    <motion.div className={`absolute ${className}`} style={{ opacity, y, filter }}>
      {children}
    </motion.div>
  )
}
