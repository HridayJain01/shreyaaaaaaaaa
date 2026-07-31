import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './Reveal'
import MagneticButton from './MagneticButton'
import Particles from './Particles'
import { seeded } from '../lib/hooks'
import { finale } from '../content'

const BEATS = [700, 3600, 6600, 9200, 11600]

function FloatingHearts({ show }: { show: boolean }) {
  const reduced = useReducedMotion()
  const hearts = useMemo(() => {
    const rand = seeded(280222)
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 4 + rand() * 92,
      delay: rand() * 12,
      dur: 13 + rand() * 10,
      size: 9 + rand() * 13,
      opacity: 0.18 + rand() * 0.32,
    }))
  }, [])

  if (!show || reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-[-6vh] text-rose"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            opacity: h.opacity,
            animation: `rise ${h.dur}s linear ${h.delay}s infinite`,
          }}
        >
          ♡
        </span>
      ))}
    </div>
  )
}

export default function Finale({ step, onReplay }: { step: number; onReplay: () => void }) {
  const reduced = useReducedMotion()
  const s = reduced ? 4 : step

  const showA = s === 0
  const showB = s === 1
  const showHeart = s >= 2
  const showWish = s >= 3
  const showReplay = s >= 4

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-[#0b050a] px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, ease: 'easeInOut' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 35% at 50% 50%, rgba(106,36,56,0.4) 0%, rgba(11,5,10,0) 70%)',
        }}
      />
      <Particles count={26} seed={777} className="opacity-60" />
      <FloatingHearts show={showReplay} />

      <div className="relative flex w-full max-w-xl flex-col items-center text-center">
        {/* one slot, three moments */}
        <div className="relative flex h-28 w-full items-center justify-center sm:h-32">
          <motion.p
            className="absolute text-balance font-display text-[1.7rem] font-light italic leading-snug text-ivory/70 sm:text-[2.5rem]"
            initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
            animate={{
              opacity: showA ? 1 : 0,
              y: showA ? 0 : s < 0 ? 16 : -14,
              filter: showA ? 'blur(0px)' : 'blur(10px)',
            }}
            transition={{ duration: 1.5, ease: EASE }}
          >
            {finale.lineA}
          </motion.p>

          <motion.p
            className="absolute text-balance font-display text-[2.1rem] font-light leading-snug text-ivory sm:text-[3.2rem]"
            initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
            animate={{
              opacity: showB ? 1 : 0,
              y: showB ? 0 : s < 1 ? 16 : -14,
              filter: showB ? 'blur(0px)' : 'blur(10px)',
            }}
            transition={{ duration: 1.5, ease: EASE }}
          >
            {finale.lineB}
          </motion.p>

          <motion.span
            className="absolute font-display text-[3.4rem] text-rose drop-shadow-[0_0_40px_rgba(217,160,168,0.55)] sm:text-[5rem]"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: showHeart ? 1 : 0,
              scale: showHeart && !reduced ? [1, 1.1, 1] : showHeart ? 1 : 0.5,
            }}
            transition={{
              opacity: { duration: 1.4, ease: EASE },
              scale: showHeart
                ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.4 },
            }}
          >
            {finale.heart}
          </motion.span>
        </div>

        {/* the wish */}
        <motion.p
          className="mt-12 text-balance font-display text-[1.8rem] font-light leading-snug text-blush sm:text-[2.6rem]"
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          animate={{
            opacity: showWish ? 1 : 0,
            y: showWish ? 0 : 18,
            filter: showWish ? 'blur(0px)' : 'blur(10px)',
          }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          {finale.wish}
        </motion.p>

        {/* replay */}
        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: showReplay ? 1 : 0, y: showReplay ? 0 : 12 }}
          transition={{ duration: 1.4, ease: EASE }}
          style={{ pointerEvents: showReplay ? 'auto' : 'none' }}
          aria-hidden={!showReplay}
        >
          <MagneticButton
            onClick={onReplay}
            className="cta-outline text-[0.75rem]"
            strength={0.25}
            disabled={!showReplay}
          >
            {finale.replay}
          </MagneticButton>
        </motion.div>
      </div>

      <span className="absolute bottom-7 font-sans text-[0.6rem] font-light tracking-widest3 text-blush/20">
        28 / 02
      </span>
    </motion.div>
  )
}

export { BEATS }
