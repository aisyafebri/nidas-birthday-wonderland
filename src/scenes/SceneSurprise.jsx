import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import GiftBoxIllustration from '../components/GiftBoxIllustration'
import { BIRTHDAY_INFO } from '../utils/birthdayData'
import { fireMiniConfetti } from '../utils/confetti'

export default function SceneSurprise({ onNext }) {
  const [isOpen, setIsOpen] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleOpen = () => {
    if (isOpen) return
    setIsOpen(true)
    fireMiniConfetti()
    timerRef.current = setTimeout(() => {
      onNext()
    }, 950)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md mx-auto text-center"
      aria-labelledby="scene1-heading"
    >
      <div className="glass-card rounded-[2rem] px-6 py-8 sm:px-9 sm:py-10">
        {/* Cute date/title badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/75 border border-pink-200 px-3.5 py-1 text-xs font-bold tracking-wide text-purple-700 shadow-xs mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
          <span>{BIRTHDAY_INFO.siteTitle}</span>
        </motion.div>

        <h1
          id="scene1-heading"
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-purple-900 mb-3"
        >
          Hey Nida! <span aria-hidden="true">👀</span>
        </h1>

        <p className="text-[15px] sm:text-base font-semibold text-purple-800/80 leading-relaxed max-w-xs mx-auto mb-5">
          Sepertinya ada sesuatu yang spesial buat kamu hari ini...
        </p>

        {/* Animated Gift Box */}
        <div className="my-2">
          <GiftBoxIllustration isOpen={isOpen} onClick={handleOpen} />
        </div>

        <p className="text-xs font-semibold text-pink-600/80 mb-5">
          {isOpen ? 'Yay! Opening your surprise...' : 'Tap the gift box or button below ✨'}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpen}
          className="btn-wonder w-full sm:w-auto px-8 py-3.5 rounded-full text-base sm:text-lg font-semibold tracking-wide inline-flex items-center justify-center gap-2"
        >
          <span>Open Your Surprise 💌</span>
        </button>

        <p className="mt-6 text-xs font-semibold italic text-purple-700/65">
          Made with love, just for you.
        </p>
      </div>
    </motion.section>
  )
}
