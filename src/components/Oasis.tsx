import { useRef } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import ScrollLine from './ScrollLine'
import { oasis } from '../content'

export default function Oasis() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'], layoutEffect: false })

  // the whole environment warms as she arrives
  const sky = useTransform(scrollYProgress, [0.36, 0.86], ['#E3C4BE', '#F9E7C9'])
  const skyLow = useTransform(scrollYProgress, [0.36, 0.86], ['#D8B4AC', '#F6D9A8'])
  const duneFar = useTransform(scrollYProgress, [0.36, 0.86], ['#CFB0A6', '#F0CE9E'])
  const duneMid = useTransform(scrollYProgress, [0.36, 0.86], ['#BC9689', '#E3B27E'])
  const duneNear = useTransform(scrollYProgress, [0.36, 0.86], ['#A2786F', '#C9925F'])

  const sunOpacity = useTransform(scrollYProgress, [0.42, 0.88], [0, 0.85])
  const sunY = useTransform(scrollYProgress, [0.42, 0.95], [70, -10])
  const glowOpacity = useTransform(scrollYProgress, [0.5, 0.9], [0, 1])
  const waterScale = useTransform(scrollYProgress, [0.58, 0.92], [0, 1])
  const waterOpacity = useTransform(scrollYProgress, [0.58, 0.8], [0, 1])
  const grade = useMotionTemplate`linear-gradient(to bottom, ${sky} 0%, ${skyLow} 100%)`

  return (
    <section className="relative bg-[#F6D9A8]" ref={ref}>
      {/* one warm screen instead of four, when motion isn't wanted */}
      <div className={reduced ? 'relative' : 'relative h-[440vh]'}>
        <div
          className={
            reduced
              ? 'relative h-screen-safe overflow-hidden'
              : 'sticky top-0 h-screen-safe overflow-hidden'
          }
        >
          {/* sky */}
          <motion.div
            className="absolute inset-0"
            style={reduced ? { background: '#F3D9B6' } : { backgroundImage: grade }}
          />

          {/* sun — outer div centres, inner div rises */}
          <div className="absolute left-1/2 top-[24%] -translate-x-1/2">
            <motion.div
              className="h-44 w-44 rounded-full sm:h-60 sm:w-60"
              style={{
                opacity: reduced ? 0.7 : sunOpacity,
                y: reduced ? 0 : sunY,
                background:
                  'radial-gradient(circle, rgba(255,244,221,0.95) 0%, rgba(244,217,160,0.5) 40%, rgba(244,217,160,0) 72%)',
              }}
            />
          </div>

          {/* dunes */}
          <svg
            className="absolute inset-x-0 bottom-0 h-[58%] w-full"
            viewBox="0 0 1440 600"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              {/* water, but only as much of it as a feeling needs */}
              <radialGradient id="oasis-water" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.85" />
                <stop offset="26%" stopColor="#EFE7D2" stopOpacity="0.72" />
                <stop offset="58%" stopColor="#BDD2CB" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#BDD2CB" stopOpacity="0" />
              </radialGradient>
            </defs>

            <motion.path
              d="M0,300 C220,240 380,300 620,265 C860,230 1080,290 1440,245 L1440,600 L0,600 Z"
              style={{ fill: reduced ? '#EAC79A' : duneFar }}
              opacity={0.85}
            />
            <motion.path
              d="M0,380 C260,320 420,395 700,355 C980,315 1180,385 1440,340 L1440,600 L0,600 Z"
              style={{ fill: reduced ? '#DFAE7B' : duneMid }}
              opacity={0.9}
            />

            {/* the oasis itself — soft-edged, so it glimmers rather than sits */}
            <motion.ellipse
              cx="740"
              cy="446"
              rx="235"
              ry="46"
              fill="url(#oasis-water)"
              style={{
                opacity: reduced ? 1 : waterOpacity,
                scaleX: reduced ? 1 : waterScale,
                transformOrigin: '740px 446px',
              }}
            />
            {/* a single glint of light on the surface */}
            <motion.ellipse
              cx="740"
              cy="437"
              rx="86"
              ry="3.5"
              style={{
                fill: 'rgba(255,253,246,0.6)',
                opacity: reduced ? 0.6 : waterOpacity,
                scaleX: reduced ? 1 : waterScale,
                transformOrigin: '740px 437px',
              }}
            />

            <motion.path
              d="M0,470 C240,420 460,495 760,455 C1040,418 1240,480 1440,445 L1440,600 L0,600 Z"
              style={{ fill: reduced ? '#C9925F' : duneNear }}
            />
          </svg>

          {/* warm bloom over the oasis */}
          <motion.div
            className="pointer-events-none absolute bottom-[8%] left-1/2 h-44 w-[26rem] max-w-[80vw] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              opacity: reduced ? 0.8 : glowOpacity,
              background:
                'radial-gradient(circle, rgba(255,238,205,0.85) 0%, rgba(242,213,216,0.35) 45%, transparent 72%)',
            }}
          />

          {/* words */}
          <div className="relative z-10 flex h-full items-center justify-center px-6">
            <div className="relative flex w-full max-w-2xl items-center justify-center text-center">
              {reduced ? (
                <div className="flex flex-col items-center gap-4">
                  <p className="font-display text-2xl font-light italic text-wine">
                    {oasis.desertLead}
                  </p>
                  <p className="font-display text-xl font-light text-wine/70">
                    {oasis.desertWords.join(' ')}
                  </p>
                  <p className="font-display text-2xl font-light italic text-wine">{oasis.turn}</p>
                  <p className="font-display text-5xl font-light text-wine">{oasis.title}</p>
                </div>
              ) : (
                <>
                  <ScrollLine
                    progress={scrollYProgress}
                    range={[0, 0.05, 0.15, 0.2]}
                    className="text-balance font-display text-[1.8rem] font-light italic leading-snug text-wine/85 sm:text-[2.7rem]"
                  >
                    {oasis.desertLead}
                  </ScrollLine>
                  {oasis.desertWords.map((word, i) => (
                    <ScrollLine
                      key={word}
                      progress={scrollYProgress}
                      range={
                        [
                          0.2 + i * 0.11,
                          0.24 + i * 0.11,
                          0.29 + i * 0.115,
                          0.33 + i * 0.115,
                        ] as [number, number, number, number]
                      }
                      className="font-display text-[2.2rem] font-light tracking-wide text-wine/70 sm:text-[3.2rem]"
                    >
                      {word}
                    </ScrollLine>
                  ))}
                  <ScrollLine
                    progress={scrollYProgress}
                    range={[0.58, 0.65, 0.74, 0.79]}
                    className="text-balance font-display text-[2rem] font-light italic leading-snug text-wine sm:text-[3rem]"
                  >
                    {oasis.turn}
                  </ScrollLine>
                  <ScrollLine
                    progress={scrollYProgress}
                    range={[0.79, 0.88]}
                    className="font-display text-[3.4rem] font-light leading-none text-wine drop-shadow-[0_2px_18px_rgba(255,240,210,0.9)] sm:text-[6rem]"
                  >
                    {oasis.title}
                  </ScrollLine>
                </>
              )}
            </div>
          </div>

          {/* chapter mark */}
          <span className="eyebrow absolute left-1/2 top-8 -translate-x-1/2 text-wine/35">
            {oasis.eyebrow}
          </span>
        </div>
      </div>
    </section>
  )
}
