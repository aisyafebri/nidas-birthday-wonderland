import { Music2, Pause, Play, Sparkles, VolumeX } from 'lucide-react'
import { SCENE_LABELS } from '../utils/birthdayData'

export default function TopControls({
  currentScene,
  maxUnlockedScene,
  onSelectScene,
  musicPlaying,
  onToggleMusic,
  motionPaused,
  onToggleMotion,
}) {
  return (
    <header className="relative z-20 w-full max-w-2xl mx-auto px-3 sm:px-5 pt-3 sm:pt-4 flex items-center justify-between gap-2">
      {/* Progress journey pill */}
      <nav
        aria-label="Birthday surprise progress"
        className="glass-pill rounded-full px-2.5 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-1.5 sm:gap-2"
      >
        <span className="hidden xs:inline-flex items-center gap-1 text-[11px] font-bold tracking-wide text-purple-700/80 pr-1">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" aria-hidden="true" />
          <span>{currentScene + 1}/{SCENE_LABELS.length}</span>
        </span>
        <ol className="flex items-center gap-1.5 sm:gap-2">
          {SCENE_LABELS.map((step) => {
            const isCurrent = step.id === currentScene
            const isDone = step.id < currentScene
            const isUnlocked = step.id <= maxUnlockedScene
            return (
              <li key={step.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => isUnlocked && onSelectScene(step.id)}
                  disabled={!isUnlocked}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`${step.label}${isUnlocked ? '' : ' (locked)'}`}
                  title={isUnlocked ? step.label : 'Keep going to unlock'}
                  className={`rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCurrent
                      ? 'w-7 h-3 sm:w-8 sm:h-3 bg-gradient-to-r from-pink-500 via-purple-400 to-amber-400 shadow-sm shadow-pink-300'
                      : isDone
                        ? 'w-3 h-3 bg-pink-400 hover:bg-pink-500'
                        : isUnlocked
                          ? 'w-3 h-3 bg-purple-300 hover:bg-purple-400'
                          : 'w-2.5 h-2.5 bg-purple-200/70'
                  }`}
                />
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Right utility controls: Optional Music & Motion pause */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicPlaying ? 'Turn off birthday music' : 'Play birthday music'}
          title={musicPlaying ? 'Mute music box' : 'Play music box'}
          className={`glass-pill rounded-full h-9 px-3 flex items-center gap-1.5 text-xs font-bold ${
            musicPlaying ? 'text-pink-600 border-pink-300' : 'text-purple-700'
          }`}
        >
          {musicPlaying ? (
            <Music2 className="w-4 h-4 text-pink-500" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-purple-400" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{musicPlaying ? 'Music On' : 'Music'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMotion}
          aria-label={motionPaused ? 'Resume background animations' : 'Pause background animations'}
          title={motionPaused ? 'Play animations' : 'Pause animations'}
          className="glass-pill rounded-full w-9 h-9 flex items-center justify-center text-purple-700"
        >
          {motionPaused ? (
            <Play className="w-3.5 h-3.5 ml-0.5 text-purple-600" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  )
}
