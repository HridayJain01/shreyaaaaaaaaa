import { motion, useReducedMotion } from 'framer-motion'
import Reveal, { EASE } from './Reveal'
import { memories } from '../content'

/** pinned-to-a-wall geometry: alternating sides on a phone, three-up on a desktop */
const LAYOUT = [
  { rotate: -3.2, lift: 0, align: 'justify-self-start' },
  { rotate: 2.4, lift: 44, align: 'justify-self-end' },
  { rotate: -1.6, lift: 14, align: 'justify-self-start' },
  { rotate: 2.8, lift: 30, align: 'justify-self-end' },
  { rotate: -2.2, lift: 0, align: 'justify-self-start' },
  { rotate: 1.8, lift: 52, align: 'justify-self-end' },
]

/** One polaroid. Only ever rendered for a photo that actually exists. */
export function Memory({
  src,
  caption,
  index,
}: {
  src: string
  caption: string
  index: number
}) {
  const reduced = useReducedMotion()
  const cfg = LAYOUT[index % LAYOUT.length]

  return (
    <motion.figure
      className={`relative w-[76%] max-w-[15rem] ${cfg.align} sm:col-span-4 sm:w-full sm:max-w-none`}
      style={{ marginTop: reduced ? 0 : cfg.lift }}
      initial={{ opacity: 0, y: 34, rotate: cfg.rotate * 2.4, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, rotate: cfg.rotate, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: EASE, delay: (index % 3) * 0.1 }}
      whileHover={reduced ? undefined : { rotate: 0, y: -10, scale: 1.02 }}
    >
      {/* tape */}
      <span
        className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 rotate-[-4deg] rounded-[2px] bg-gradient-to-b from-white/70 to-blush/40 opacity-70 shadow-sm backdrop-blur-[1px]"
        aria-hidden
      />
      <div className="rounded-[3px] bg-[#fdfaf5] p-3 pb-14 shadow-[0_28px_60px_-32px_rgba(58,20,36,0.55)] ring-1 ring-wine/[0.06]">
        <div className="aspect-[4/5] w-full overflow-hidden bg-sand/40">
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-4 text-center font-hand text-xl text-wine/70">
          {caption}
        </figcaption>
      </div>
    </motion.figure>
  )
}

export default function MemoryWall({ photos }: { photos: string[] }) {
  if (photos.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-24 sm:py-36">
      {/* soft blush wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 30%, rgba(242,213,216,0.55) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="eyebrow text-dust">{memories.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-3 font-display text-4xl font-light italic text-wine sm:text-5xl">
              {memories.title}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-12 sm:gap-y-4">
          {photos.map((src, i) => (
            <Memory key={src} src={src} caption={memories.captions[i % memories.captions.length]} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
