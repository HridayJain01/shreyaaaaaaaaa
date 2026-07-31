import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import Reveal, { EASE } from './Reveal'
import ScrollLine from './ScrollLine'
import StarField from './StarField'
import MagneticButton from './MagneticButton'
import { lucky } from '../content'

const CONVERGE_AT = 0.63

/** [in, full, holdEnd, out] for each of the drifting thoughts */
const RANGES: [number, number, number, number][] = [
  [0, 0.04, 0.1, 0.135],
  [0.135, 0.175, 0.225, 0.26],
  [0.26, 0.3, 0.35, 0.385],
  [0.385, 0.425, 0.475, 0.51],
  [0.51, 0.55, 0.615, 0.65],
]

export default function Lucky() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [converged, setConverged] = useState(false)
  const [asked, setAsked] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v >= CONVERGE_AT
    setConverged((prev) => (prev === next ? prev : next))
  })

  return (
    <section className="relative bg-night">
      {/* dusk falls */}
      <div className="flex h-[46vh] items-end justify-center bg-gradient-to-b from-ivory via-[#6b3b46] to-night pb-12">
        <Reveal amount={0.2}>
          <span className="eyebrow text-blush/45">{lucky.eyebrow}</span>
        </Reveal>
      </div>

      {/* ── the sky of possibilities ──
          collapses to a single screen when motion isn't wanted */}
      <div ref={ref} className={reduced ? 'relative' : 'relative h-[540vh]'}>
        <div
          className={
            reduced
              ? 'relative min-h-screen-safe overflow-hidden py-24'
              : 'sticky top-0 h-screen-safe overflow-hidden'
          }
        >
          <StarField converged={converged && !reduced} />
          <div className="pointer-events-none absolute inset-0 vignette" />

          <div className="relative z-10 flex h-full items-center justify-center px-6">
            <div className="relative flex w-full max-w-3xl items-center justify-center text-center">
              {reduced ? (
                <div className="flex flex-col gap-5">
                  {lucky.steps.slice(0, 7).map((s) => (
                    <p key={s} className="font-display text-xl font-light italic text-ivory/80">
                      {s}
                    </p>
                  ))}
                </div>
              ) : (
                <>
                  {RANGES.map((range, i) => (
                    <ScrollLine
                      key={lucky.steps[i]}
                      progress={scrollYProgress}
                      range={range}
                      className={
                        i === 0
                          ? 'text-balance font-display text-[1.6rem] font-light italic leading-snug text-ivory/60 sm:text-[2.3rem]'
                          : 'text-balance px-2 font-display text-[1.8rem] font-light leading-snug text-ivory/85 sm:text-[2.8rem]'
                      }
                    >
                      {lucky.steps[i]}
                    </ScrollLine>
                  ))}

                  <ScrollLine
                    progress={scrollYProgress}
                    range={[0.66, 0.71, 0.77, 0.805]}
                    className="font-display text-[1.7rem] font-light italic text-blush/70 sm:text-[2.4rem]"
                  >
                    {lucky.steps[5]}
                  </ScrollLine>

                  <ScrollLine
                    progress={scrollYProgress}
                    range={[0.83, 0.9]}
                    rise={30}
                    className="font-display text-[3rem] font-light leading-none text-ivory drop-shadow-[0_0_40px_rgba(244,217,160,0.35)] sm:text-[5.5rem]"
                  >
                    {lucky.steps[6]}
                  </ScrollLine>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── and I still wonder ── */}
      <div className="relative overflow-hidden px-6 pb-40 pt-28 sm:pb-52 sm:pt-40">
        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <Reveal amount={0.7} duration={1.5}>
            <p className="font-display text-xl font-light italic text-ivory/55 sm:text-2xl">
              {lucky.steps[7]}
            </p>
          </Reveal>

          <Reveal delay={0.4} amount={0.7} duration={1.5} className="mt-6">
            <p className="text-balance font-display text-[1.9rem] font-light leading-tight text-blush sm:text-[3rem]">
              {lucky.steps[8]}
            </p>
          </Reveal>

          <div className="mt-20 flex flex-col items-center gap-1 sm:mt-28 sm:gap-2">
            {lucky.big.map((word, i) => (
              <Reveal key={`${word}-${i}`} delay={i * 0.35} amount={0.6} duration={1.4} y={30}>
                <span
                  className={`block font-display text-[2.8rem] font-light leading-[1.05] sm:text-[5rem] ${
                    i === 2 ? 'gold-text' : 'text-ivory'
                  }`}
                >
                  {word}
                </span>
              </Reveal>
            ))}
          </div>

          {/* ── the little question ── */}
          <div className="mt-16 flex min-h-[7rem] flex-col items-center justify-start">
            <AnimatePresence mode="wait">
              {!asked ? (
                <motion.div
                  key="ask"
                  exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                  transition={{ duration: 0.5 }}
                >
                  <Reveal amount={0.6}>
                    <MagneticButton
                      onClick={() => setAsked(true)}
                      className="cta-outline text-[0.8rem]"
                      strength={0.28}
                    >
                      {lucky.askLabel}
                    </MagneticButton>
                  </Reveal>
                </motion.div>
              ) : (
                <motion.p
                  key="answer"
                  className="max-w-md text-balance font-hand text-[1.7rem] leading-snug text-glow sm:text-[2.4rem]"
                  initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1.1, ease: EASE }}
                >
                  {lucky.answer}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
