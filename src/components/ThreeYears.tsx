import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal, { EASE } from './Reveal'
import { threeYears } from '../content'

function Milestone({
  label,
  text,
  index,
}: {
  label: string
  text: string
  index: number
}) {
  return (
    <Reveal delay={index * 0.14} amount={0.5} className="flex-1">
      <div className="group relative h-full overflow-hidden rounded-[1.6rem] border border-wine/10 bg-white/50 px-7 py-9 text-left shadow-[0_30px_60px_-45px_rgba(58,20,36,0.7)] backdrop-blur-sm transition-all duration-700 hover:border-wine/25 hover:bg-white/70">
        <span
          className="pointer-events-none absolute -right-6 -top-8 font-display text-[6rem] font-light leading-none text-wine/[0.06] transition-transform duration-700 group-hover:scale-110"
          aria-hidden
        >
          0{index + 1}
        </span>
        <span className="eyebrow block text-dust">{label}</span>
        <div className="my-4 h-px w-8 bg-dust/40 transition-all duration-700 group-hover:w-14" />
        <p className="font-display text-xl font-light leading-snug text-wine sm:text-2xl">{text}</p>
      </div>
    </Reveal>
  )
}

export default function ThreeYears() {
  const reduced = useReducedMotion()
  const [taps, setTaps] = useState(0)
  const eggOut = taps >= 3

  return (
    <section
      className="relative overflow-hidden px-6 py-28 sm:py-40"
      style={{
        background:
          'linear-gradient(to bottom, #3B1526 0%, #5c2033 16%, #97555f 38%, #ddb2b0 58%, #F3E6DA 76%, #FBF5EE 100%)',
      }}
    >
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center">
        <Reveal>
          <span className="eyebrow text-blush/45">{threeYears.eyebrow}</span>
        </Reveal>

        {/* ── the number ── */}
        <button
          type="button"
          onClick={() => setTaps((t) => t + 1)}
          aria-label="three years"
          className="focus-ring mt-10 flex cursor-default flex-col items-center rounded-3xl px-4 py-2"
        >
          <div className="relative flex items-center justify-center">
            {/* drawn ring */}
            {!reduced && (
              <svg
                viewBox="0 0 200 200"
                className="pointer-events-none absolute h-[15rem] w-[15rem] sm:h-[22rem] sm:w-[22rem]"
                aria-hidden
              >
                <motion.circle
                  cx="100"
                  cy="100"
                  r="88"
                  fill="none"
                  stroke="rgba(217,168,95,0.35)"
                  strokeWidth="0.6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 2.6, ease: EASE, delay: 0.3 }}
                  style={{ rotate: -90, transformOrigin: '50% 50%' }}
                />
              </svg>
            )}

            <motion.span
              className="gold-text block font-display text-[9rem] font-light leading-[0.8] sm:text-[15rem]"
              initial={{ opacity: 0, scale: 0.72, filter: 'blur(18px)' }}
              whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.8, ease: EASE }}
            >
              {threeYears.number}
            </motion.span>
          </div>

          <Reveal delay={0.5}>
            <span className="mt-2 block font-sans text-sm font-light uppercase tracking-widest3 text-blush/85 sm:text-base">
              {threeYears.unit}
            </span>
          </Reveal>
        </button>

        <Reveal delay={0.65}>
          <p className="mt-7 text-balance text-center font-display text-2xl font-light italic text-ivory/80 sm:text-3xl">
            {threeYears.subtitle}
          </p>
        </Reveal>

        {/* ── easter egg ── */}
        <AnimatePresence>
          {eggOut && (
            <motion.p
              className="mt-6 font-hand text-2xl text-glow sm:text-3xl"
              initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: EASE }}
            >
              {threeYears.egg}
            </motion.p>
          )}
        </AnimatePresence>

        {/* ── the three years ── */}
        <div className="mt-24 flex w-full flex-col gap-5 sm:mt-32 sm:flex-row sm:gap-6">
          {threeYears.milestones.map((m, i) => (
            <Milestone key={m.label} label={m.label} text={m.text} index={i} />
          ))}
        </div>

        {/* ── and somehow ── */}
        <div className="mt-28 flex flex-col items-center gap-5 text-center sm:mt-40">
          <Reveal amount={0.7}>
            <p className="font-display text-xl font-light italic text-dust sm:text-2xl">
              {threeYears.closingA}
            </p>
          </Reveal>
          <Reveal delay={0.35} amount={0.7}>
            <p className="max-w-2xl text-balance font-display text-[1.9rem] font-light leading-tight text-wine sm:text-[3rem]">
              {threeYears.closingB}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
