import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import AmbientBackdrop from './components/AmbientBackdrop'
import TopControls from './components/TopControls'
import SceneSurprise from './scenes/SceneSurprise'
import SceneMission from './scenes/SceneMission'
import SceneLetter from './scenes/SceneLetter'
import SceneWish from './scenes/SceneWish'
import SceneCelebration from './scenes/SceneCelebration'
import { BIRTHDAY_INFO, SCENE_LABELS } from './utils/birthdayData'
import { musicBox } from './utils/musicBox'

export default function App() {
  const [scene, setScene] = useState(0)
  const [maxUnlocked, setMaxUnlocked] = useState(0)
  const [missionUnlocked, setMissionUnlocked] = useState(false)
  const [letterOpened, setLetterOpened] = useState(false)
  const [candlesLit, setCandlesLit] = useState(true)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const [liveMsg, setLiveMsg] = useState('')

  const touchStartRef = useRef({ x: 0, y: 0, active: false })

  useEffect(() => {
    return () => {
      musicBox.stop()
    }
  }, [])

  const goToScene = useCallback((nextIndex) => {
    const clamped = Math.max(0, Math.min(SCENE_LABELS.length - 1, nextIndex))
    setScene(clamped)
    setMaxUnlocked((prev) => Math.max(prev, clamped))
    setLiveMsg(`Now showing ${SCENE_LABELS[clamped].label} screen.`)
  }, [])

  const handleReplay = useCallback(() => {
    setMissionUnlocked(false)
    setLetterOpened(false)
    setCandlesLit(true)
    setScene(0)
    setMaxUnlocked(0)
    setLiveMsg('Replaying the birthday surprise from the beginning.')
  }, [])

  const handleToggleMusic = () => {
    const playing = musicBox.toggle()
    setMusicPlaying(playing)
  }

  const handleToggleMotion = () => {
    setMotionPaused((p) => !p)
  }

  // Swipe left/right between unlocked scenes on smartphones
  const handleTouchStart = (e) => {
    if (e.target.closest('button, a, .draggable-item, .cute-scroll')) return
    const touch = e.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, active: true }
  }

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active) return
    touchStartRef.current.active = false
    const touch = e.changedTouches[0]
    const dx = touch.clientX - touchStartRef.current.x
    const dy = touch.clientY - touchStartRef.current.y

    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.75) return

    if (dx > 0 && scene > 0) {
      goToScene(scene - 1)
    } else if (dx < 0 && scene < maxUnlocked) {
      goToScene(scene + 1)
    }
  }

  const isCelebration = scene === 4

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100dvh] w-full flex flex-col overflow-x-clip ${
          isCelebration ? 'wonderland-bg-celebration' : 'wonderland-bg'
        }`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Screen reader announcements */}
        <div className="sr-only-live" aria-live="polite">
          {liveMsg}
        </div>

        {/* Floating ambient hearts, stars, and draggable balloons */}
        <AmbientBackdrop
          festive={isCelebration}
          motionPaused={motionPaused}
          showBalloons={scene !== 2}
        />

        {/* Top navigation bar with journey progress + music + motion pause */}
        <TopControls
          currentScene={scene}
          maxUnlockedScene={maxUnlocked}
          onSelectScene={goToScene}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
          motionPaused={motionPaused}
          onToggleMotion={handleToggleMotion}
        />

        {/* Main centered scene area */}
        <main className="relative z-10 flex-1 w-full flex flex-col items-center justify-center px-4 py-5 sm:py-8">
          <AnimatePresence mode="wait">
            {scene === 0 && (
              <SceneSurprise key="scene-0" onNext={() => goToScene(1)} />
            )}

            {scene === 1 && (
              <SceneMission
                key="scene-1"
                unlocked={missionUnlocked}
                onUnlock={() => setMissionUnlocked(true)}
                onNext={() => goToScene(2)}
              />
            )}

            {scene === 2 && (
              <SceneLetter
                key="scene-2"
                isOpened={letterOpened}
                onOpenEnvelope={() => setLetterOpened(true)}
                onNext={() => goToScene(3)}
              />
            )}

            {scene === 3 && (
              <SceneWish
                key="scene-3"
                candlesLit={candlesLit}
                onCandlesBlown={() => setCandlesLit(false)}
                onNext={() => goToScene(4)}
              />
            )}

            {scene === 4 && (
              <SceneCelebration key="scene-4" onReplay={handleReplay} />
            )}
          </AnimatePresence>
        </main>

        {/* Bottom quick swipe / prev-next navigation hint for unlocked steps */}
        <footer className="relative z-20 w-full max-w-2xl mx-auto px-4 pb-4 pt-1 flex items-center justify-between text-xs font-bold text-purple-700/75">
          <button
            type="button"
            onClick={() => goToScene(scene - 1)}
            disabled={scene === 0}
            aria-label="Go to previous scene"
            className="glass-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1 disabled:opacity-0 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>

          <span className="text-[11px] font-semibold text-purple-700/60 text-center">
            {maxUnlocked > 0 ? 'Swipe or use arrows to revisit • ' : ''}
            {BIRTHDAY_INFO.shortName}&apos;s 26th
          </span>

          <button
            type="button"
            onClick={() => goToScene(scene + 1)}
            disabled={scene >= maxUnlocked}
            aria-label="Go to next unlocked scene"
            className="glass-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1 disabled:opacity-0 disabled:pointer-events-none"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </MotionConfig>
  )
}
