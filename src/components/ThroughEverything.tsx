import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import Reveal, { EASE } from './Reveal'
import { useMediaQuery } from '../lib/hooks'
import { throughEverything } from '../content'

/** hand-placed so the composition breathes and the centre stays clear */
const POS_DESKTOP = [
  { x: 15, y: 17 },
  { x: 71, y: 13 },
  { x: 41, y: 27 },
  { x: 85, y: 31 },
  { x: 10, y: 41 },
  { x: 89, y: 57 },
  { x: 8, y: 66 },
  { x: 67, y: 74 },
  { x: 25, y: 81 },
  { x: 50, y: 89 },
]

const POS_MOBILE = [
  { x: 26, y: 11 },
  { x: 71, y: 18 },
  { x: 33, y: 26 },
  { x: 74, y: 32 },
  { x: 21, y: 37 },
  { x: 76, y: 65 },
  { x: 22, y: 72 },
  { x: 61, y: 78 },
  { x: 30, y: 84 },
  { x: 52, y: 90 },
]

const WORD_START = 0.1
const WORD_STEP = 0.042
const WORDS_OUT = 0.62

function FloatingWord({
  text,
  index,
  progress,
  compact,
}: {
  text: string
  index: number
  progress: MotionValue<number>
  compact: boolean
}) {
  const pos = (compact ? POS_MOBILE : POS_DESKTOP)[index]
  const inAt = WORD_START + index * WORD_STEP

  const opacity = useTransform(
    progress,
    [inAt, inAt + 0.05, WORDS_OUT, WORDS_OUT + 0.09],
    [0, 1, 1, 0],
  )
  const y = useTransform(progress, [inAt, inAt + 0.09], [18, 0])
  const blurAmount = useTransform(progress, [inAt, inAt + 0.06], [10, 0])
  const filter = useMotionTemplate`blur(${blurAmount}px)`

  // outer span owns the centring, inner owns the animation —
  // framer writes `transform` wholesale, so the two can't share an element
  return (
    <span
      className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
    >
      <motion.span
        className="block font-display font-light italic text-wine/70"
        style={{
          opacity,
          y,
          filter,
          fontSize: compact ? 'clamp(0.95rem,4.6vw,1.4rem)' : 'clamp(1.1rem,2vw,1.9rem)',
        }}
      >
        {text}
      </motion.span>
    </span>
  )
}

export default function ThroughEverything() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const compact = !useMediaQuery('(min-width: 640px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const leadOpacity = useTransform(scrollYProgress, [0, 0.05, 0.13], [1, 1, 0])
  const somehowOpacity = useTransform(scrollYProgress, [0.66, 0.72, 0.79, 0.84], [0, 1, 1, 0])
  const stayedOpacity = useTransform(scrollYProgress, [0.82, 0.9], [0, 1])
  const stayedY = useTransform(scrollYProgress, [0.82, 0.94], [26, 0])

  return (
    <section className="relative bg-gradient-to-b from-cream via-[#EBD3CB] to-[#E3C4BE]">
      {/* ── the stage ──
          With reduced motion the scene collapses into one calm screen
          instead of four screens of scrolling over a frozen picture. */}
      {reduced ? (
        <div className="flex flex-col items-center gap-12 px-6 py-28 text-center">
          <p className="font-display text-[1.7rem] font-light italic leading-snug text-wine sm:text-[2.6rem]">
            {throughEverything.lead}
          </p>
          <ul className="flex max-w-2xl flex-wrap justify-center gap-x-5 gap-y-2">
            {throughEverything.words.map((w) => (
              <li key={w} className="font-display text-lg italic text-wine/70 sm:text-xl">
                {w}
              </li>
            ))}
          </ul>
          <p className="font-display text-[1.7rem] font-light italic text-dust sm:text-[2.4rem]">
            {throughEverything.turnA}
          </p>
          <p className="text-balance max-w-2xl font-display text-[2rem] font-light leading-tight text-wine sm:text-[3.4rem]">
            {throughEverything.turnB}
          </p>
        </div>
      ) : (
        <div ref={ref} className="relative h-[420vh]">
          <div className="sticky top-0 flex h-screen-safe items-center justify-center overflow-hidden px-6">
            {/* scattered words */}
            <div className="absolute inset-0" aria-hidden>
              {throughEverything.words.map((w, i) => (
                <FloatingWord
                  key={w}
                  text={w}
                  index={i}
                  progress={scrollYProgress}
                  compact={compact}
                />
              ))}
            </div>

            {/* centre stage */}
            <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
              <motion.p
                className="absolute font-display text-[1.7rem] font-light italic leading-snug text-wine sm:text-[2.6rem]"
                style={{ opacity: leadOpacity }}
              >
                {throughEverything.lead}
              </motion.p>

              <motion.p
                className="absolute font-display text-[1.7rem] font-light italic text-dust sm:text-[2.4rem]"
                style={{ opacity: somehowOpacity }}
              >
                {throughEverything.turnA}
              </motion.p>

              <motion.p
                className="text-balance px-2 font-display text-[2rem] font-light leading-tight text-wine sm:text-[3.4rem]"
                style={{ opacity: stayedOpacity, y: stayedY }}
              >
                {throughEverything.turnB}
              </motion.p>
            </div>
          </div>
        </div>
      )}

      {/* ── the quiet four ── */}
      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center gap-24 px-6 pb-40 pt-16 text-center sm:gap-32 sm:pb-52">
        {throughEverything.closers.map((line, i) => (
          <Reveal
            key={line}
            amount={0.8}
            duration={1.8}
            y={34}
            delay={0.1}
            className="w-full"
          >
            <p
              className={
                i === throughEverything.closers.length - 1
                  ? 'text-balance font-display text-[1.8rem] font-light leading-snug text-wine sm:text-[2.8rem]'
                  : 'font-display text-[1.6rem] font-light text-wine/75 sm:text-[2.3rem]'
              }
              style={{ transitionTimingFunction: `cubic-bezier(${EASE.join(',')})` }}
            >
              {line}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
