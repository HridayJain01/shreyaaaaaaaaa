import { motion, useReducedMotion } from 'framer-motion'
import Reveal, { EASE, Words } from './Reveal'
import Particles from './Particles'
import { beginning } from '../content'

function Bubble({
  from,
  text,
  time,
  index,
}: {
  from: 'me' | 'her'
  text: string
  time: string
  index: number
}) {
  const mine = from === 'me'
  return (
    <motion.div
      className={`flex w-full flex-col ${mine ? 'items-end' : 'items-start'}`}
      variants={{
        hidden: { opacity: 0, y: 14, scale: 0.96 },
        show: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.05 }}
    >
      <div
        className={[
          'max-w-[80%] rounded-[1.4rem] px-4 py-2.5 font-sans text-[0.9rem] font-light leading-relaxed sm:text-[0.95rem]',
          mine
            ? 'rounded-br-md bg-gradient-to-br from-dust/85 to-wine/80 text-blush shadow-[0_10px_30px_-18px_rgba(106,36,56,0.9)]'
            : 'rounded-bl-md border border-white/10 bg-white/[0.07] text-ivory/90',
        ].join(' ')}
      >
        {text}
      </div>
      <span className="mt-1.5 px-1 font-sans text-[0.6rem] font-light tracking-[0.18em] text-blush/30">
        {time}
      </span>
    </motion.div>
  )
}

export default function Beginning() {
  const reduced = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-night via-[#1c0d15] to-plum px-6 py-28 sm:py-40">
      <Particles count={26} seed={1402} className="opacity-70" />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <Reveal>
          <span className="eyebrow text-blush/40">{beginning.eyebrow}</span>
        </Reveal>

        {/* ── the date ── */}
        <div className="mt-10 flex flex-col items-center">
          <Reveal delay={0.1}>
            <span className="block font-display text-[5.5rem] font-light leading-[0.85] text-ivory sm:text-[9rem]">
              {beginning.date.day}
            </span>
          </Reveal>
          <Reveal delay={0.25}>
            <span className="mt-3 block font-sans text-[0.75rem] font-light uppercase tracking-widest3 text-rose/80 sm:text-sm">
              {beginning.date.month}
            </span>
          </Reveal>
          <Reveal delay={0.35} className="mt-8 w-full max-w-[9rem]">
            <div className="hairline text-rose" />
          </Reveal>
        </div>

        {/* ── the setup ── */}
        <div className="mt-14 max-w-xl space-y-5">
          <Reveal delay={0.05}>
            <p className="font-display text-xl font-light italic leading-relaxed text-ivory/70 sm:text-2xl">
              {beginning.lead}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-balance font-display text-[1.7rem] font-light leading-snug text-blush sm:text-[2.4rem]">
              {beginning.emphasis}
            </p>
          </Reveal>
        </div>

        {/* ── late-night conversations ── */}
        <motion.div
          className="mt-16 w-full max-w-md"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ staggerChildren: reduced ? 0 : 0.55, delayChildren: 0.3 }}
        >
          <div className="glass relative overflow-hidden rounded-[1.75rem] p-5 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.9)] sm:p-6">
            {/* header */}
            <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold/70 shadow-[0_0_10px_rgba(217,168,95,0.8)]" />
                <span className="font-sans text-[0.68rem] font-light tracking-[0.2em] text-ivory/50">
                  late night
                </span>
              </div>
              <span className="font-display text-sm italic text-blush/40">28.02</span>
            </div>

            <div className="flex flex-col gap-4">
              {beginning.messages.map((m, i) => (
                <Bubble key={i} from={m.from} text={m.text} time={m.time} index={i} />
              ))}

              {/* typing dots — the pause before hours disappear */}
              <motion.div
                className="flex items-center gap-1.5 pl-1 pt-1"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                transition={{ duration: 0.6 }}
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="h-1.5 w-1.5 rounded-full bg-blush/45"
                    animate={reduced ? undefined : { opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: d * 0.18 }}
                  />
                ))}
              </motion.div>
            </div>
          </div>

          <motion.p
            className="mt-6 font-hand text-2xl text-rose/85 sm:text-3xl"
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 1, ease: EASE }}
          >
            {beginning.caption}
          </motion.p>
        </motion.div>

        {/* ── the turn ── */}
        <div className="mt-32 flex flex-col items-center gap-6 sm:mt-44">
          <Reveal amount={0.7}>
            <p className="font-display text-xl font-light italic text-ivory/55 sm:text-2xl">
              {beginning.outroA}
            </p>
          </Reveal>
          <Words
            text={beginning.outroB}
            className="block text-balance font-display text-[2.2rem] font-light leading-tight text-ivory sm:text-[3.4rem]"
            amount={0.7}
          />
        </div>
      </div>
    </section>
  )
}
