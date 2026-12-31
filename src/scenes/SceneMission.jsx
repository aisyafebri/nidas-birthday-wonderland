import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, Star } from 'lucide-react'
import { MISSION_BUTTONS } from '../utils/birthdayData'
import { fireMissionBurst } from '../utils/confetti'

export default function SceneMission({ onNext, unlocked, onUnlock }) {
  const [dodgeCount, setDodgeCount] = useState(0)
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 })
  const [playfulHint, setPlayfulHint] = useState('')

  const handlePlayfulHover = () => {
    if (unlocked) return
    // Only dodge playfully on desktop fine-pointer devices, and max 2 times
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches

    if (!isFinePointer || dodgeCount >= 2) return

    const positions = [
      { x: 42, y: -10 },
      { x: -38, y: 8 },
    ]
    const nextPos = positions[dodgeCount] || { x: 0, y: 0 }
    setDodgeOffset(nextPos)
    setDodgeCount((c) => c + 1)
    setPlayfulHint(dodgeCount === 0 ? 'Hehe, too slow! Try again 😉' : 'Okay okay, I’ll stay still now! 💕')
  }

  const handleSelectButton = () => {
    if (unlocked) return
    onUnlock()
    setDodgeOffset({ x: 0, y: 0 })
    setPlayfulHint('')
    fireMissionBurst()
  }

  const buttonToneClass = (tone) => {
    if (tone === 'pink') return 'btn-wonder'
    if (tone === 'gold') return 'btn-gold'
    return 'btn-soft'
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md mx-auto text-center"
      aria-labelledby="scene2-heading"
    >
      <div className="glass-card rounded-[2rem] px-6 py-8 sm:px-9 sm:py-10 relative overflow-hidden">
        {/* Cute mini icon badge */}
        <motion.div
          animate={{ rotate: unlocked ? [0, -10, 10, 0] : 0, scale: unlocked ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-200 via-purple-200 to-amber-100 border-2 border-white shadow-md flex items-center justify-center"
          aria-hidden="true"
        >
          {unlocked ? (
            <Star className="w-8 h-8 text-amber-500 fill-amber-300" />
          ) : (
            <Sparkles className="w-8 h-8 text-purple-600" />
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.div
              key="mission-ask"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-pink-500 mb-2">
                Mini Mission
              </span>
              <h2
                id="scene2-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-purple-900 leading-snug mb-3"
              >
                Before we continue, you have a little mission!
              </h2>
              <p className="text-sm sm:text-[15px] font-semibold text-purple-700/80 mb-6">
                Pick any button below to unlock your birthday letter!
              </p>

              <div className="flex flex-col gap-3.5 items-center py-2">
                {MISSION_BUTTONS.map((btn, index) => (
                  <motion.button
                    key={btn.id}
                    type="button"
                    onClick={handleSelectButton}
                    onMouseEnter={btn.playful ? handlePlayfulHover : undefined}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{
                      opacity: 1,
                      y: btn.playful ? dodgeOffset.y : 0,
                      x: btn.playful ? dodgeOffset.x : 0,
                    }}
                    transition={{
                      opacity: { delay: 0.08 * index, duration: 0.3 },
                      x: { type: 'spring', stiffness: 360, damping: 18 },
                      y: { type: 'spring', stiffness: 360, damping: 18 },
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${buttonToneClass(btn.tone)} w-full max-w-[260px] px-7 py-3.5 rounded-full text-base font-bold`}
                  >
                    {btn.label}
                  </motion.button>
                ))}
              </div>

              <div className="h-6 mt-2 flex items-center justify-center">
                {playfulHint && (
                  <motion.p
                    key={playfulHint}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-bold text-pink-600"
                  >
                    {playfulHint}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mission-unlocked"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Animated stars & hearts celebration row */}
              <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
                {[
                  { Icon: Heart, color: 'text-pink-500 fill-pink-400', delay: 0 },
                  { Icon: Star, color: 'text-amber-500 fill-amber-300', delay: 0.1 },
                  { Icon: Sparkles, color: 'text-purple-500', delay: 0.2 },
                  { Icon: Star, color: 'text-amber-500 fill-amber-300', delay: 0.3 },
                  { Icon: Heart, color: 'text-pink-500 fill-pink-400', delay: 0.4 },
                ].map(({ Icon, color, delay }, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scale: 0, y: 10 }}
                    animate={{ scale: 1, y: [0, -6, 0] }}
                    transition={{
                      scale: { delay, type: 'spring', stiffness: 260, damping: 14 },
                      y: { delay: delay + 0.3, duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                    }}
                  >
                    <Icon className={`w-6 h-6 ${color}`} />
                  </motion.div>
                ))}
              </div>

              <h2
                id="scene2-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-magic leading-snug mb-3"
              >
                YAY! You unlocked your birthday surprise!
              </h2>

              <p className="text-sm sm:text-[15px] font-semibold text-purple-800/80 mb-7">
                A heartfelt letter is waiting inside for you, Nida!
              </p>

              <button
                type="button"
                onClick={onNext}
                className="btn-wonder w-full sm:w-auto px-8 py-3.5 rounded-full text-base sm:text-lg font-semibold"
              >
                Continue to Your Letter 💗
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
