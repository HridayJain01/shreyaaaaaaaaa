import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal, { EASE } from './Reveal'
import MagneticButton from './MagneticButton'
import Particles from './Particles'
import { envelope, footerNote } from '../content'

export default function Envelope({ onOpen }: { onOpen: () => void }) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<'sealed' | 'open'>('sealed')
  const [flapBehind, setFlapBehind] = useState(false)
  const timer = useRef<number>()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const openFlap = () => {
    if (phase !== 'sealed') return
    setPhase('open')
    timer.current = window.setTimeout(() => setFlapBehind(true), reduced ? 0 : 380)
  }

  const isOpen = phase === 'open'

  return (
    <section className="relative overflow-hidden bg-[#120810] px-6 pb-24 pt-32 sm:pt-44">
      <Particles count={22} seed={9021} className="opacity-50" />

      {/* single pool of light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(52% 40% at 50% 58%, rgba(106,36,56,0.42) 0%, rgba(18,8,16,0) 70%)',
        }}
      />

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* ── it gets quiet ── */}
        <div className="flex flex-col items-center gap-10 sm:gap-14">
          <Reveal amount={0.8} duration={1.6}>
            <p className="font-display text-2xl font-light italic text-ivory/45 sm:text-3xl">
              {envelope.quietA}
            </p>
          </Reveal>
          <Reveal amount={0.8} duration={1.6} delay={0.2}>
            <p className="font-display text-[1.7rem] font-light text-ivory/75 sm:text-[2.4rem]">
              {envelope.quietB}
            </p>
          </Reveal>
          <Reveal amount={0.8} duration={1.6} delay={0.2}>
            <p className="text-balance font-display text-[1.9rem] font-light leading-snug text-blush sm:text-[2.8rem]">
              {envelope.quietC}
            </p>
          </Reveal>
        </div>

        {/* ── the envelope ── */}
        <Reveal amount={0.4} delay={0.1} className="mt-24 w-full sm:mt-32">
          <div className="relative mx-auto w-[min(88vw,27rem)]">
            {/* the letter, rising out */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-[7%] top-[5%] z-10 h-[92%] rounded-[3px]"
              initial={false}
              animate={
                isOpen
                  ? { y: '-46%', scale: 1, opacity: 1 }
                  : { y: '0%', scale: 0.97, opacity: 1 }
              }
              transition={{ duration: reduced ? 0 : 1.15, ease: EASE, delay: isOpen ? 0.55 : 0 }}
            >
              <span className="paper-surface block h-full w-full rounded-[3px] px-6 py-5 text-left shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]">
                {/* suggestion of handwriting, folded away */}
                <span className="block space-y-2.5 pt-1 opacity-45">
                  {[92, 78, 88, 64, 82, 46].map((w, i) => (
                    <span
                      key={i}
                      className="block h-[3px] rounded-full bg-wine/35"
                      style={{ width: `${w}%` }}
                    />
                  ))}
                </span>
                <span className="absolute inset-x-0 top-1/2 h-px bg-wine/10" />
              </span>
            </motion.div>

            {/* once it's open, the whole thing is one big, forgiving tap target */}
            {isOpen && (
              <motion.button
                type="button"
                onClick={onOpen}
                aria-label="Open the letter"
                className="focus-ring absolute inset-x-0 -top-[46%] z-50 h-[146%] cursor-pointer rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: reduced ? 0 : 1.4 }}
              />
            )}

            {/* envelope body */}
            <div className="relative aspect-[1.5/1] w-full">
              {/* interior */}
              <div className="absolute inset-0 rounded-[5px] bg-[#3a2029] shadow-[0_60px_90px_-50px_rgba(0,0,0,0.95)]" />

              {/* front panel */}
              <div className="absolute inset-0 z-20 overflow-hidden rounded-[5px] bg-gradient-to-b from-[#f2e3d1] to-[#e6d2bd] ring-1 ring-wine/15">
                <div className="absolute inset-0 opacity-[0.5] mix-blend-multiply paper-surface" />
                {/* side seams */}
                <span className="absolute inset-y-0 left-0 w-px bg-wine/10" />
                <span className="absolute inset-y-0 right-0 w-px bg-wine/10" />

                <div className="absolute inset-x-0 bottom-[8%] flex flex-col items-center">
                  <span className="font-display text-[1.5rem] font-light italic text-wine sm:text-[2rem]">
                    {envelope.front}
                  </span>
                  <span className="mt-1.5 h-px w-16 bg-wine/25" />
                  <span className="mt-1.5 font-sans text-[0.58rem] font-light uppercase tracking-widest2 text-wine/50 sm:text-[0.68rem]">
                    {envelope.sub}
                  </span>
                </div>
              </div>

              {/* flap */}
              <motion.div
                className="absolute inset-x-0 top-0 h-[50%] origin-top"
                style={{
                  zIndex: flapBehind ? 5 : 30,
                  transformPerspective: 1100,
                  filter: 'drop-shadow(0 3px 4px rgba(74,38,30,0.28))',
                }}
                initial={false}
                animate={{ rotateX: isOpen ? -174 : 0 }}
                transition={{ duration: reduced ? 0 : 1.05, ease: [0.4, 0, 0.2, 1] }}
              >
                <div
                  className="h-full w-full bg-gradient-to-b from-[#e7d4bb] to-[#d6bd9f]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
              </motion.div>

              {/* wax seal */}
              <AnimatePresence>
                {!isOpen && (
                  <motion.div
                    className="absolute left-1/2 top-[50%] z-40 -translate-x-1/2 -translate-y-1/2"
                    key="seal"
                  >
                    <motion.div
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8f2f42] to-[#5d1c2c] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.8)] sm:h-12 sm:w-12"
                      exit={{ scale: 0.6, opacity: 0, rotate: -25, y: 14 }}
                      transition={{ duration: 0.5, ease: 'easeIn' }}
                    >
                      <span className="font-display text-lg text-blush/80 sm:text-xl">♡</span>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* ── the invitation ── */}
        <div className="mt-14 flex min-h-[5rem] items-start justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="open"
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <Reveal amount={0.5}>
                  <MagneticButton onClick={openFlap} className="cta-outline">
                    {envelope.cta}
                  </MagneticButton>
                </Reveal>
              </motion.div>
            ) : (
              <motion.button
                key="tap"
                type="button"
                onClick={onOpen}
                className="focus-ring rounded-full px-4 py-3 font-hand text-2xl text-glow/80 sm:text-3xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.5, ease: EASE }}
              >
                {envelope.tapPaper}
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-28 font-sans text-[0.62rem] font-light uppercase tracking-widest2 text-blush/25 sm:mt-36">
          {footerNote}
        </p>
      </div>
    </section>
  )
}
