import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal, { EASE } from './Reveal'
import { useFinePointer } from '../lib/hooks'
import { daphne } from '../content'

/** original filigree — drawn here, not borrowed from anywhere */
function Flourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden>
      <path
        d="M6 6 L6 40 M6 6 L40 6"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M14 14 C14 34 26 46 46 46 C34 46 22 40 14 30"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M14 14 C34 14 46 26 46 46"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.7"
        strokeLinecap="round"
      />
      <circle cx="49" cy="49" r="1.8" fill="currentColor" opacity="0.8" />
      <path
        d="M20 8 C30 8 36 12 38 18"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function DaphneSimon() {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const tilt = fine && !reduced

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 140, damping: 16 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 140, damping: 16 })

  const onMove = (e: React.MouseEvent) => {
    if (!tilt || !cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F6D9A8] via-cream to-ivory px-6 py-28 sm:py-40">
      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <Reveal>
          <span className="eyebrow text-dust">{daphne.eyebrow}</span>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <p className="font-display text-xl font-light italic text-dust sm:text-2xl">
            {daphne.lead}
          </p>
        </Reveal>

        {/* ── the card ── */}
        <div
          className="mt-10 w-full"
          style={{ perspective: 1100 }}
          onMouseMove={onMove}
          onMouseLeave={() => {
            mx.set(0)
            my.set(0)
          }}
        >
          <motion.div
            ref={cardRef}
            className="paper-surface relative mx-auto w-full max-w-xl rounded-[2px] px-7 py-14 shadow-[0_50px_90px_-60px_rgba(58,20,36,0.75)] sm:px-14 sm:py-20"
            style={tilt ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}
            initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.3, ease: EASE }}
          >
            {/* double rule border */}
            <span className="pointer-events-none absolute inset-[10px] border border-wine/20" aria-hidden />
            <span className="pointer-events-none absolute inset-[16px] border border-wine/10" aria-hidden />

            {/* corners */}
            <Flourish className="pointer-events-none absolute left-[6px] top-[6px] h-12 w-12 text-gold sm:h-16 sm:w-16" />
            <Flourish className="pointer-events-none absolute right-[6px] top-[6px] h-12 w-12 -scale-x-100 text-gold sm:h-16 sm:w-16" />
            <Flourish className="pointer-events-none absolute bottom-[6px] left-[6px] h-12 w-12 -scale-y-100 text-gold sm:h-16 sm:w-16" />
            <Flourish className="pointer-events-none absolute bottom-[6px] right-[6px] h-12 w-12 -scale-100 text-gold sm:h-16 sm:w-16" />

            <div className="relative">
              <p className="text-balance font-display text-[1.75rem] font-light italic leading-snug text-wine sm:text-[2.6rem]">
                {daphne.line}
              </p>

              {/* ornamental divider */}
              <div className="mx-auto mt-8 flex w-full max-w-[16rem] items-center gap-3 text-gold">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-current opacity-60" />
                <span className="font-display text-sm">❦</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-current opacity-60" />
              </div>

              <p className="mx-auto mt-8 max-w-sm text-balance font-sans text-[0.95rem] font-light leading-relaxed text-ink/60 sm:text-base">
                {daphne.outro}
              </p>

              <motion.p
                className="mt-6 font-display text-2xl text-dust"
                animate={reduced ? undefined : { scale: [1, 1.14, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                ♡
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
