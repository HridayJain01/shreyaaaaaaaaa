import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useSongAvailable } from '../lib/hooks'

/**
 * Optional, never autoplaying, never restarting.
 * If /public/our-song.mp3 isn't there, this renders nothing at all.
 */
export default function MusicPlayer({ visible }: { visible: boolean }) {
  const { available, src } = useSongAvailable()
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!available) return
    const audio = new Audio(src)
    audio.loop = true
    audio.preload = 'none'
    audio.volume = 0
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [available, src])

  const fadeTo = (target: number, done?: () => void) => {
    const audio = audioRef.current
    if (!audio) return
    const start = audio.volume
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900)
      audio.volume = start + (target - start) * k
      if (k < 1) requestAnimationFrame(tick)
      else done?.()
    }
    requestAnimationFrame(tick)
  }

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      fadeTo(0, () => audio.pause())
      setPlaying(false)
    } else {
      audio.volume = 0
      void audio
        .play()
        .then(() => fadeTo(0.55))
        .catch(() => setPlaying(false))
      setPlaying(true)
    }
  }

  if (!available) return null

  return (
    <motion.div
      className="pb-safe fixed bottom-5 left-5 z-[70]"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 14 }}
      transition={{ duration: 0.8, delay: visible ? 0.6 : 0 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      aria-hidden={!visible}
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause our song' : 'Play our song'}
        aria-pressed={playing}
        className="focus-ring glass group flex items-center gap-3 rounded-full py-2.5 pl-3.5 pr-5 transition-colors duration-500 hover:border-white/25"
      >
        {/* four little bars */}
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="w-[2px] rounded-full bg-blush/85"
              animate={
                playing && !reduced
                  ? { height: ['30%', '100%', '55%', '85%', '30%'] }
                  : { height: '30%' }
              }
              transition={
                playing && !reduced
                  ? { duration: 1.5 + i * 0.22, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.4 }
              }
              style={{ height: '30%' }}
            />
          ))}
        </span>
        <span className="font-sans text-[0.62rem] font-light uppercase tracking-widest2 text-ivory/70 transition-colors group-hover:text-ivory">
          {playing ? 'our song' : 'play our song'}
        </span>
      </button>
    </motion.div>
  )
}
