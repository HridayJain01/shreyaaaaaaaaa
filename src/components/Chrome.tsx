import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { her } from '../content'

/** hairline progress mark at the very top of the page */
export function ScrollProgress({ visible }: { visible: boolean }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 })

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[75] h-[2px] origin-left"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.8 }}
      aria-hidden
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-rose/0 via-rose/70 to-gold/80"
        style={{ scaleX }}
      />
    </motion.div>
  )
}

/** the date, kept small and out of the way — for whoever notices */
export function DateBadge({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      className="pb-safe fixed bottom-5 right-5 z-[70] flex items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1, delay: visible ? 0.8 : 0 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      aria-hidden={!visible}
    >
      <AnimatePresence>
        {open && (
          <motion.span
            className="whitespace-nowrap font-hand text-lg text-rose/70"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.45 }}
          >
            where it started
          </motion.span>
        )}
      </AnimatePresence>
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        aria-label="28 February"
        className="focus-ring cursor-default rounded-full px-2 py-1 font-sans text-[0.6rem] font-light tracking-widest2 text-blush/25 transition-colors duration-500 hover:text-blush/70"
      >
        {her.startDate}
      </button>
    </motion.div>
  )
}
