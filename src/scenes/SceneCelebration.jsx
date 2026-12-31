import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Heart, PartyPopper, RotateCcw, Sparkles } from 'lucide-react'
import BirthdayCake from '../components/BirthdayCake'
import PartyPoppers from '../components/PartyPoppers'
import { BIRTHDAY_INFO } from '../utils/birthdayData'
import { fireCandleBlowExplosion, startCelebrationShow } from '../utils/confetti'

export default function SceneCelebration({ onReplay }) {
  useEffect(() => {
    const stopShow = startCelebrationShow()
    return () => stopShow()
  }, [])

  return (
    <>
      <PartyPoppers active />

      <motion.section
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -16 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg mx-auto text-center"
        aria-labelledby="scene5-heading"
      >
        <div className="glass-card rounded-[2.2rem] px-6 py-7 sm:px-9 sm:py-9 relative overflow-hidden">
          {/* Decorative animated heart row */}
          <div className="flex items-center justify-center gap-2.5 mb-3" aria-hidden="true">
            {[0, 0.15, 0.3].map((delay, i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.22, 1], y: [0, -5, 0] }}
                transition={{ duration: 1.5, delay, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart
                  className={`${
                    i === 1 ? 'w-6 h-6 text-pink-500 fill-pink-400' : 'w-4 h-4 text-purple-400 fill-purple-300'
                  }`}
                />
              </motion.div>
            ))}
          </div>

          <h2
            id="scene5-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-magic animate-shimmer-text"
          >
            HAPPY 26TH BIRTHDAY!
          </h2>

          <p className="font-script text-3xl sm:text-4xl text-pink-600 mt-1 drop-shadow-xs">
            {BIRTHDAY_INFO.fullName}
          </p>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-amber-200 px-4 py-1 mt-2.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-purple-800">
              {BIRTHDAY_INFO.birthDateShort}
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
          </div>

          {/* Center cake */}
          <div className="my-2">
            <BirthdayCake lit={false} showSmoke={false} compact />
          </div>

          {/* Heartfelt closing wish */}
          <p className="text-[15px] sm:text-base font-semibold text-purple-900/90 leading-relaxed max-w-sm mx-auto mb-6">
            May your 26th chapter be filled with happiness, beautiful memories, and endless blessings!
          </p>

          {/* Interactive actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fireCandleBlowExplosion()}
              className="btn-gold w-full sm:w-auto px-6 py-3 rounded-full text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2"
            >
              <PartyPopper className="w-4 h-4" aria-hidden="true" />
              <span>More Confetti!</span>
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="btn-wonder w-full sm:w-auto px-7 py-3 rounded-full text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Replay the Surprise 💗</span>
            </button>
          </div>
        </div>
      </motion.section>
    </>
  )
}
