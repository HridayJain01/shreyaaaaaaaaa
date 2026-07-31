import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

import Intro from './components/Intro'
import Beginning from './components/Beginning'
import ThreeYears from './components/ThreeYears'
import MemoryWall from './components/Memory'
import Qualities from './components/Qualities'
import ThroughEverything from './components/ThroughEverything'
import Oasis from './components/Oasis'
import DaphneSimon from './components/DaphneSimon'
import Lucky from './components/Lucky'
import Timeline from './components/Timeline'
import Envelope from './components/Envelope'
import LoveLetter from './components/LoveLetter'
import Finale, { BEATS } from './components/Finale'
import MusicPlayer from './components/MusicPlayer'
import CursorHearts from './components/CursorHearts'
import { DateBadge, ScrollProgress } from './components/Chrome'

import { useMemories, useScrollLock, useTimedSteps } from './lib/hooks'

type Phase = 'intro' | 'story' | 'letter' | 'finale'

/** how long each overlay is kept mounted after it starts fading out */
const INTRO_FADE = 1400
const LETTER_FADE = 1000

export default function App() {
  const [phase, setPhase] = useState<Phase>('intro')
  /** bumped on replay so the whole story remounts and every reveal is new again */
  const [run, setRun] = useState(0)

  /**
   * Overlays own their own exits rather than leaning on AnimatePresence:
   * a re-render mid-exit can strand an exiting tree on screen forever,
   * and that would land on the one screen that must never break.
   */
  const [introMounted, setIntroMounted] = useState(true)
  const [letterMounted, setLetterMounted] = useState(false)

  const timers = useRef<number[]>([])
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const photos = useMemories()
  useScrollLock(phase !== 'story')
  const finaleStep = useTimedSteps(BEATS, phase === 'finale')

  const begin = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setPhase('story')
    later(() => setIntroMounted(false), INTRO_FADE)
  }, [later])

  const openLetter = useCallback(() => {
    setLetterMounted(true)
    setPhase('letter')
  }, [])

  const finishLetter = useCallback(() => {
    setPhase('finale')
    later(() => setLetterMounted(false), LETTER_FADE)
  }, [later])

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    timers.current.forEach(clearTimeout)
    timers.current = []
    setLetterMounted(false)
    setIntroMounted(true)
    setRun((r) => r + 1)
    setPhase('intro')
  }, [])

  const behindOverlay = phase === 'letter' || phase === 'finale'

  return (
    <>
      {/* ── the story itself ──
          Mounted only once she's chosen to come along, so no reveal
          quietly plays itself out behind the opening screen. */}
      {phase !== 'intro' && (
        <motion.main
          key={run}
          className="relative"
          aria-hidden={behindOverlay}
          style={behindOverlay ? { pointerEvents: 'none' } : undefined}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
        >
          <Beginning />
          <ThreeYears />
          <MemoryWall photos={photos} />
          <Qualities />
          <ThroughEverything />
          <Oasis />
          <DaphneSimon />
          <Lucky />
          <Timeline />
          <Envelope onOpen={openLetter} />
        </motion.main>
      )}

      {/* ── overlays ── */}
      {introMounted && <Intro key={`intro-${run}`} onBegin={begin} leaving={phase !== 'intro'} />}

      {letterMounted && (
        <LoveLetter key={`letter-${run}`} onFinish={finishLetter} leaving={phase === 'finale'} />
      )}

      {phase === 'finale' && <Finale key={`finale-${run}`} step={finaleStep} onReplay={replay} />}

      {/* ── quiet chrome ── */}
      <ScrollProgress visible={phase === 'story'} />
      <DateBadge visible={phase === 'story'} />
      <MusicPlayer visible={phase !== 'intro'} />
      <CursorHearts />
      <div className="grain-layer" aria-hidden />
    </>
  )
}
