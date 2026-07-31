import { motion, useReducedMotion } from 'framer-motion'
import Reveal, { EASE, Words } from './Reveal'
import { qualities } from '../content'

function Quality({
  word,
  line,
  index,
}: {
  word: string
  line: string
  index: number
}) {
  const reduced = useReducedMotion()
  const alignRight = index % 2 === 1

  return (
    <motion.article
      className={`group flex flex-col ${
        alignRight ? 'sm:items-end sm:text-right' : 'sm:items-start sm:text-left'
      } items-center text-center`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.55 }}
      transition={{ staggerChildren: reduced ? 0 : 0.18 }}
    >
      <motion.span
        className="eyebrow text-dust/60"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 0.9 }}
      >
        {String(index + 1).padStart(2, '0')}
      </motion.span>

      <motion.h3
        className="mt-3 font-display text-[clamp(2.2rem,9vw,5rem)] font-light uppercase leading-[0.95] tracking-[0.01em] text-wine transition-colors duration-700 group-hover:text-dust"
        variants={{
          hidden: { opacity: 0, y: 34, filter: 'blur(12px)' },
          show: { opacity: 1, y: 0, filter: 'blur(0px)' },
        }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        {word}
      </motion.h3>

      <motion.div
        className="mt-5 h-px w-14 bg-gradient-to-r from-transparent via-dust/50 to-transparent sm:w-20"
        variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1 } }}
        transition={{ duration: 1.1, ease: EASE }}
      />

      <motion.p
        className="mt-5 max-w-md text-balance font-sans text-[0.98rem] font-light leading-relaxed text-ink/60 sm:text-lg"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        {line}
      </motion.p>
    </motion.article>
  )
}

export default function Qualities() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory via-[#FAF0E6] to-cream px-6 py-28 sm:py-40">
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(242,213,216,0.7) 0%, transparent 68%)' }}
      />

      <div className="relative mx-auto w-full max-w-4xl">
        {/* ── the dream ── */}
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="eyebrow text-dust">{qualities.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <p className="max-w-xl text-balance font-display text-2xl font-light italic leading-relaxed text-dust sm:text-3xl">
              {qualities.leadA}
            </p>
          </Reveal>
          <Words
            text={qualities.leadB}
            className="mt-5 block max-w-2xl text-balance font-display text-[2rem] font-light leading-tight text-wine sm:text-[3.2rem]"
            amount={0.6}
          />
        </div>

        {/* ── her, one word at a time ── */}
        <div className="mt-32 flex flex-col gap-28 sm:mt-44 sm:gap-40">
          {qualities.items.map((q, i) => (
            <Quality key={q.word} word={q.word} line={q.line} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
