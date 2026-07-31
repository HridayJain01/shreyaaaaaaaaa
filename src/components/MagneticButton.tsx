import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useFinePointer } from '../lib/hooks'

type Props = {
  children: ReactNode
  onClick?: () => void
  className?: string
  strength?: number
  disabled?: boolean
  ariaLabel?: string
}

/**
 * A button that leans toward the cursor. Desktop only —
 * on touch it's just a generously sized, well-behaved button.
 */
export default function MagneticButton({
  children,
  onClick,
  className = '',
  strength = 0.32,
  disabled,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const magnetic = fine && !reduced

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { stiffness: 220, damping: 18, mass: 0.4 }
  const x = useSpring(mx, spring)
  const y = useSpring(my, spring)

  const handleMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="inline-flex p-4"
      style={{ margin: '-1rem' }}
    >
      <motion.button
        type="button"
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={onClick}
        style={magnetic ? { x, y } : undefined}
        whileHover={reduced ? undefined : { scale: 1.035 }}
        whileTap={reduced ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`cta focus-ring group ${className}`}
      >
        {/* slow sheen that crosses the button on hover */}
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-sheen" />
        </span>
        <span className="relative">{children}</span>
      </motion.button>
    </div>
  )
}
