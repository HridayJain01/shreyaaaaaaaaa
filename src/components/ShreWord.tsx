import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { her } from '../content'

const SWAP = { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const }

/**
 * Easter egg: her name quietly becomes "my Shre ♡" when touched.
 * Deliberately understated — she should find it, not be shown it.
 */
export default function ShreWord({ className = '' }: { className?: string }) {
  const [hovered, setHovered] = useState(false)
  const reduced = useReducedMotion()

  if (reduced) return <span className={className}>{her.name}</span>

  return (
    <span
      className={`relative inline-block cursor-default ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setHovered(false)}
    >
      {/* the box is only ever as wide as what's actually showing */}
      <span className="invisible whitespace-nowrap" aria-hidden>
        {hovered ? her.nameHover : her.name}
      </span>
      <span className="sr-only">{her.name}</span>

      <motion.span
        aria-hidden
        className="absolute left-0 top-0 whitespace-nowrap"
        animate={{
          opacity: hovered ? 0 : 1,
          y: hovered ? -6 : 0,
          filter: hovered ? 'blur(4px)' : 'blur(0px)',
        }}
        transition={SWAP}
      >
        {her.name}
      </motion.span>

      <motion.span
        aria-hidden
        className="absolute left-0 top-0 whitespace-nowrap"
        initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : 6,
          filter: hovered ? 'blur(0px)' : 'blur(4px)',
        }}
        transition={SWAP}
      >
        {her.nameHover}
      </motion.span>
    </span>
  )
}
