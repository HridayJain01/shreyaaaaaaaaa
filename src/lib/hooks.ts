import { useEffect, useMemo, useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'

/** true only for real mouse pointers — used to gate desktop-only flourishes */
export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const apply = () => setFine(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])
  return fine
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const apply = () => setMatches(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [query])
  return matches
}

/**
 * Drives a stepped narrative from a tall section's scroll progress.
 * Returns the active step index, holding on the last one.
 */
export function useScrollSteps(ref: React.RefObject<HTMLElement>, count: number) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [step, setStep] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.max(0, Math.min(count - 1, Math.floor(v * count)))
    setStep((prev) => (prev === next ? prev : next))
  })
  return { step, progress: scrollYProgress }
}

const MEMORY_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'jpeg'] as const

function probeImage(src: string) {
  return new Promise<string | null>((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img.naturalWidth > 0 ? src : null)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

/**
 * Looks for /memories/memory-1..N with a few common extensions.
 * Silently resolves to whatever actually exists — the site is
 * complete with zero photos, and richer with six.
 */
export function useMemories(count = 6) {
  const [found, setFound] = useState<string[]>([])
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    let cancelled = false

    const findOne = async (index: number) => {
      for (const ext of MEMORY_EXTENSIONS) {
        const hit = await probeImage(`${base}memories/memory-${index}.${ext}`)
        if (hit) return hit
      }
      return null
    }

    Promise.all(Array.from({ length: count }, (_, i) => findOne(i + 1))).then((results) => {
      if (!cancelled) setFound(results.filter((r): r is string => Boolean(r)))
    })

    return () => {
      cancelled = true
    }
  }, [base, count])

  return found
}

/** Confirms /our-song.mp3 is really there before showing any music UI. */
export function useSongAvailable() {
  const [available, setAvailable] = useState(false)
  const src = useMemo(() => `${import.meta.env.BASE_URL}our-song.mp3`, [])

  useEffect(() => {
    let cancelled = false
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') ?? ''
        const isAudio = res.ok && !type.includes('text/html')
        if (!cancelled) setAvailable(isAudio)
      })
      .catch(() => {
        if (!cancelled) setAvailable(false)
      })
    return () => {
      cancelled = true
    }
  }, [src])

  return { available, src }
}

/** Locks body scroll while an overlay owns the screen. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    document.body.classList.toggle('is-locked', locked)
    return () => document.body.classList.remove('is-locked')
  }, [locked])
}

/** Fires a stepped timeline of reveals. Returns the current step. */
export function useTimedSteps(delays: number[], active = true) {
  const [step, setStep] = useState(-1)
  const timers = useRef<number[]>([])

  useEffect(() => {
    if (!active) {
      setStep(-1)
      return
    }
    timers.current = delays.map((delay, i) =>
      window.setTimeout(() => setStep((s) => Math.max(s, i)), delay),
    )
    return () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [active, delays])

  return step
}

/** Deterministic pseudo-random so layouts don't jump between renders. */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}
