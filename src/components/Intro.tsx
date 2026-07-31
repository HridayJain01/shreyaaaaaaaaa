import { motion, useReducedMotion } from 'framer-motion'
import MagneticButton from './MagneticButton'
import Particles from './Particles'
import { EASE } from './Reveal'
import { useTimedSteps } from '../lib/hooks'
import { intro } from '../content'

const STEPS = [500, 2900, 5000]

export default function Intro({
  onBegin,
  leaving,
}: {
  onBegin: () => void
  leaving: boolean
}) {
  const reduced = useReducedMotion()
  const step = useTimedSteps(STEPS)
  const ready = reduced ? 2 : step

  const showA = ready === 0
  const showB = ready >= 1
  const showCta = ready >= 2

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-night px-6"
      initial={{ opacity: 0, filter: 'blur(0px)', scale: 1 }}
      animate={{
        opacity: leaving ? 0 : 1,
        filter: leaving ? 'blur(10px)' : 'blur(0px)',
        scale: leaving ? 1.04 : 1,
      }}
      transition={{ duration: leaving ? 1.2 : 0.6, ease: EASE }}
      style={{ pointerEvents: leaving ? 'none' : 'auto' }}
    >
      {/* warm bloom behind everything */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 55% at 50% 42%, rgba(106,36,56,0.55) 0%, rgba(59,21,38,0.35) 38%, rgba(21,10,16,0) 72%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 animate-breathe"
        style={{
          background:
            'radial-gradient(38% 30% at 50% 45%, rgba(217,168,95,0.16) 0%, transparent 70%)',
        }}
      />
      <Particles count={40} seed={2802} />
      <div className="pointer-events-none absolute inset-0 vignette" />

      {/* both lines live in the same centred slot and simply trade places */}
      <div className="relative flex h-[19rem] w-full max-w-xl items-center justify-center text-center sm:h-[21rem]">
        <motion.h1
          className="pointer-events-none absolute font-display text-[2.4rem] font-light leading-tight text-ivory sm:text-6xl"
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          animate={{
            opacity: showA ? 1 : 0,
            y: showA ? 0 : ready < 0 ? 18 : -16,
            filter: showA ? 'blur(0px)' : 'blur(10px)',
          }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          {intro.lines[0]}
        </motion.h1>

        <div className="absolute flex flex-col items-center">
          <motion.h1
            className="font-display text-[1.95rem] font-light leading-snug text-ivory sm:text-5xl"
            initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
            animate={{
              opacity: showB ? 1 : 0,
              y: showB ? 0 : 18,
              filter: showB ? 'blur(0px)' : 'blur(10px)',
            }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            {intro.lines[1]}
          </motion.h1>

          <motion.div
            className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-rose/60 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: showB ? 1 : 0, opacity: showB ? 1 : 0 }}
            transition={{ duration: 1.6, delay: showB ? 0.5 : 0, ease: EASE }}
          />

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: showCta ? 1 : 0, y: showCta ? 0 : 14 }}
            transition={{ duration: 1.2, ease: EASE }}
            style={{ pointerEvents: showCta ? 'auto' : 'none' }}
            aria-hidden={!showCta}
          >
            <MagneticButton onClick={onBegin} className="cta-outline" disabled={!showCta}>
              {intro.cta}
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* tiny date mark, low and quiet */}
      <motion.span
        className="absolute bottom-7 font-sans text-[0.6rem] font-light tracking-widest3 text-blush/25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 3.4 }}
      >
        28 / 02
      </motion.span>
    </motion.div>
  )
}
