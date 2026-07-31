import { motion, useReducedMotion } from 'framer-motion'
import Reveal, { EASE } from './Reveal'
import { timeline } from '../content'

function Dot({ variant }: { variant: 'past' | 'present' | 'future' }) {
  const reduced = useReducedMotion()

  if (variant === 'present') {
    return (
      <span className="relative flex h-4 w-4 items-center justify-center">
        {!reduced && (
          <motion.span
            className="absolute h-4 w-4 rounded-full border border-gold/60"
            animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <span className="h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_16px_rgba(217,168,95,0.9)]" />
      </span>
    )
  }

  if (variant === 'future') {
    return (
      <span className="flex h-4 w-4 items-center justify-center">
        <span className="h-2.5 w-2.5 rounded-full border border-blush/50 bg-transparent" />
      </span>
    )
  }

  return (
    <span className="flex h-4 w-4 items-center justify-center">
      <span className="h-2 w-2 rounded-full bg-rose/70" />
    </span>
  )
}

/** dots that keep travelling out past the edge of the screen */
function Travellers({ vertical }: { vertical?: boolean }) {
  const reduced = useReducedMotion()
  if (reduced) return null

  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-blush/60"
          style={vertical ? { left: 6.5, top: 0 } : { top: 6.5, left: 0 }}
          animate={vertical ? { y: [0, 260], opacity: [0, 0.9, 0] } : { x: [0, 320], opacity: [0, 0.9, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: i * 2, ease: 'linear' }}
        />
      ))}
    </>
  )
}

export default function Timeline() {
  const nodes = timeline.nodes

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-night via-[#1d0f16] to-[#120810] px-6 py-28 sm:py-40">
      <div className="relative mx-auto w-full max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="eyebrow text-blush/45">{timeline.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-[2.2rem] font-light italic text-ivory sm:text-[3.2rem]">
              {timeline.title}
            </h2>
          </Reveal>
        </div>

        {/* ── mobile: the line runs down ── */}
        <div className="relative mt-20 sm:hidden">
          <div className="absolute bottom-0 left-[7px] top-1 w-px bg-gradient-to-b from-rose/50 via-rose/30 to-transparent" />
          <div className="flex flex-col gap-16">
            {nodes.map((n, i) => (
              <Reveal key={n.label} delay={i * 0.12} amount={0.5}>
                <div className="flex gap-6">
                  <div className="pt-1">
                    <Dot variant={i === 0 ? 'past' : i === 1 ? 'present' : 'future'} />
                  </div>
                  <div className="flex-1 text-left">
                    <span className="eyebrow block text-blush/50">{n.label}</span>
                    <p className="mt-3 text-balance font-display text-[1.45rem] font-light leading-snug text-ivory/90">
                      {n.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          {/* keeps going */}
          <div className="relative h-52">
            <div className="absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-blush/30 to-transparent" />
            <Travellers vertical />
          </div>
        </div>

        {/* ── desktop: the line runs out to the right ── */}
        <div className="relative mt-24 hidden sm:block">
          <div className="absolute left-0 top-[7px] h-px w-full bg-gradient-to-r from-rose/10 via-rose/45 to-rose/25" />
          {/* and past the edge */}
          <div className="absolute left-full top-[7px] h-px w-[60vw] bg-gradient-to-r from-rose/25 to-transparent" />
          <div className="absolute left-full top-0 w-[60vw]">
            <Travellers />
          </div>

          <div className="relative grid grid-cols-3 gap-10">
            {nodes.map((n, i) => (
              <Reveal key={n.label} delay={i * 0.18} amount={0.5}>
                <div className="flex flex-col">
                  <Dot variant={i === 0 ? 'past' : i === 1 ? 'present' : 'future'} />
                  <span className="eyebrow mt-7 block text-blush/50">{n.label}</span>
                  <p className="mt-4 max-w-xs text-balance font-display text-[1.55rem] font-light leading-snug text-ivory/90 lg:text-[1.8rem]">
                    {n.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ── the count ── */}
        <div className="mt-32 flex flex-col items-center gap-3 text-center sm:mt-44">
          <Reveal amount={0.7}>
            <p className="font-display text-2xl font-light text-ivory/70 sm:text-3xl">
              {timeline.downA}
            </p>
          </Reveal>
          <Reveal delay={0.3} amount={0.7}>
            <motion.p
              className="gold-text font-display text-[3rem] font-light leading-none sm:text-[4.5rem]"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transitionTimingFunction: `cubic-bezier(${EASE.join(',')})` }}
            >
              {timeline.downB}
            </motion.p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
