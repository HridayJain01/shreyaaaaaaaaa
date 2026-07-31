import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { EASE } from './Reveal'
import MagneticButton from './MagneticButton'
import ShreWord from './ShreWord'
import { letter, letterFooter } from '../content'

const PARAGRAPHS = letter.split('\n\n')

export default function LoveLetter({
  onFinish,
  leaving,
}: {
  onFinish: () => void
  leaving: boolean
}) {
  const reduced = useReducedMotion()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)

  // 0 → rolled up, 1 → fully unfurled
  const unfurl = useMotionValue(reduced ? 1 : 0)
  const clipPath = useTransform(unfurl, (v) => `inset(0% 0% ${(1 - v) * 100}% 0%)`)
  const rollPercent = useTransform(unfurl, (v) => v * 100)
  const rollTop = useMotionTemplate`calc(${rollPercent}% - 11px)`
  const rollOpacity = useTransform(unfurl, [0, 0.06, 0.9, 1], [0, 1, 1, 0])
  const rollScale = useTransform(unfurl, [0, 0.1, 1], [0.9, 1, 1])

  useEffect(() => {
    if (reduced) return
    const controls = animate(unfurl, 1, { duration: 2.6, ease: [0.22, 1, 0.32, 1], delay: 0.55 })
    return controls.stop
  }, [reduced, unfurl])

  return (
    <motion.div
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain"
      initial={{ opacity: 0 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: leaving ? 0.9 : 0.7, ease: 'easeInOut' }}
      style={{ pointerEvents: leaving ? 'none' : 'auto' }}
      ref={scrollRef}
      onScroll={(e) => {
        if (!scrolled && (e.target as HTMLDivElement).scrollTop > 40) setScrolled(true)
      }}
    >
      {/* the room goes dark around it */}
      <div className="fixed inset-0 -z-10 bg-[#0e060b]" />
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 45% at 50% 30%, rgba(106,36,56,0.5) 0%, rgba(14,6,11,0) 72%)',
        }}
      />

      <div className="flex min-h-full items-start justify-center px-4 py-10 sm:px-6 sm:py-16">
        <motion.div
          className="relative w-full max-w-[42rem] origin-center"
          initial={reduced ? false : { scale: 0.88, opacity: 0, filter: 'blur(12px)', scaleY: 1 }}
          animate={
            leaving
              ? { scaleY: 0.02, opacity: 0, filter: 'blur(6px)' }
              : { scale: 1, scaleY: 1, opacity: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: leaving ? 0.85 : 1, ease: leaving ? 'easeInOut' : EASE }}
        >
          {/* paper */}
          <motion.article
            className="paper-surface relative rounded-[4px] px-6 py-14 shadow-[0_60px_120px_-50px_rgba(0,0,0,0.95)] sm:px-14 sm:py-20"
            style={{ clipPath }}
          >
            {/* faint deckled edges */}
            <span className="pointer-events-none absolute inset-0 rounded-[4px] ring-1 ring-wine/[0.07]" aria-hidden />

            {/* ornament */}
            <div className="mx-auto mb-12 flex w-full max-w-[12rem] items-center gap-3 text-dust/60" aria-hidden>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-current" />
              <span className="font-display text-xs">♡</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-current" />
            </div>

            <div className="mx-auto max-w-[34rem]">
              {PARAGRAPHS.map((para, i) => (
                <motion.p
                  key={i}
                  className="mb-7 whitespace-pre-line break-words font-hand text-[1.35rem] leading-[1.75] text-[#4a2030] last:mb-0 sm:text-[1.7rem] sm:leading-[1.7]"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.7 + Math.min(i, 8) * 0.22 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* ── the sign-off ── */}
            <div className="mt-16 flex flex-col items-center gap-6 border-t border-wine/10 pt-12 text-center">
              <motion.p
                className="font-display text-lg font-light italic tracking-wide text-dust sm:text-2xl"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.2, ease: EASE }}
              >
                {letterFooter.arrow}
              </motion.p>

              <motion.p
                className="text-balance font-display text-[1.7rem] font-light leading-snug text-wine sm:text-[2.4rem]"
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
              >
                {letterFooter.wishPrefix}
                <ShreWord />
                {letterFooter.wishSuffix}
              </motion.p>

              <motion.div
                initial={reduced ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="mt-4"
              >
                <MagneticButton onClick={onFinish} className="cta-ink">
                  {letterFooter.cta}
                </MagneticButton>
              </motion.div>
            </div>
          </motion.article>

          {/* the roll travelling down the page */}
          {!reduced && (
            <motion.div
              className="pointer-events-none absolute inset-x-[-6px] h-[22px] rounded-full"
              aria-hidden
              style={{
                top: rollTop,
                opacity: rollOpacity,
                scaleX: rollScale,
                background:
                  'linear-gradient(to bottom, rgba(120,80,60,0.05) 0%, rgba(90,55,45,0.28) 42%, rgba(255,246,232,0.85) 62%, rgba(214,186,158,0.35) 100%)',
                boxShadow: '0 14px 26px -12px rgba(60,30,25,0.55)',
              }}
            />
          )}
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center pb-safe"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.8, delay: scrolled ? 0 : 3.4 }}
      >
        <motion.span
          className="rounded-full bg-black/25 px-4 py-1.5 font-sans text-[0.6rem] font-light uppercase tracking-widest2 text-blush/70 backdrop-blur-sm"
          animate={reduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {letterFooter.scrollHint}
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
