import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

type RevealProps = {
  children: ReactNode
  delay?: number
  y?: number
  blur?: boolean
  duration?: number
  amount?: number
  once?: boolean
  className?: string
  as?: 'div' | 'p' | 'span' | 'li' | 'section' | 'h2' | 'h3'
}

/** The workhorse scroll reveal: soft rise, slight blur lift, long ease. */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  blur = true,
  duration = 1.1,
  amount = 0.4,
  once = true,
  className = '',
  as = 'div',
}: RevealProps) {
  const reduced = useReducedMotion()
  const Tag = motion[as] as typeof motion.div

  if (reduced) {
    const Plain = as as 'div'
    return <Plain className={className}>{children}</Plain>
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(6px)' : 'none' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

type WordsProps = {
  text: string
  className?: string
  delay?: number
  stagger?: number
  amount?: number
  once?: boolean
}

/** Word-by-word rise. Used sparingly, on lines that deserve the pause. */
export function Words({
  text,
  className = '',
  delay = 0,
  stagger = 0.075,
  amount = 0.6,
  once = true,
}: WordsProps) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  if (reduced) return <span className={className}>{text}</span>

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            aria-hidden
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              show: { y: '0%', opacity: 1 },
            }}
            transition={{ duration: 0.95, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export { EASE }
