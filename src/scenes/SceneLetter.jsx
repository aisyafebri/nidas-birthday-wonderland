import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MailOpen, Sparkles } from 'lucide-react'
import EnvelopeIllustration from '../components/EnvelopeIllustration'
import { BIRTHDAY_INFO, LETTER_PARAGRAPHS } from '../utils/birthdayData'

export default function SceneLetter({ onNext, isOpened, onOpenEnvelope }) {
  const [showLetterCard, setShowLetterCard] = useState(isOpened)
  const fullText = useMemo(() => LETTER_PARAGRAPHS.join('\n\n'), [])
  const [typedLength, setTypedLength] = useState(isOpened ? fullText.length : 0)

  const handleOpen = () => {
    if (isOpened) return
    onOpenEnvelope()
  }

  useEffect(() => {
    if (!isOpened || showLetterCard) return
    const t = setTimeout(() => setShowLetterCard(true), 700)
    return () => clearTimeout(t)
  }, [isOpened, showLetterCard])

  // Gentle typing animation after letter card appears
  useEffect(() => {
    if (!showLetterCard || typedLength >= fullText.length) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setTypedLength(fullText.length)
      return
    }
    const id = window.setInterval(() => {
      setTypedLength((prev) => {
        const next = Math.min(fullText.length, prev + 6)
        return next
      })
    }, 28)
    return () => window.clearInterval(id)
  }, [showLetterCard, typedLength, fullText.length])

  const isTypingDone = typedLength >= fullText.length
  const visibleText = fullText.slice(0, typedLength)
  const visibleParagraphs = visibleText.split('\n\n')

  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-lg mx-auto text-center"
      aria-labelledby="scene3-heading"
    >
      <AnimatePresence mode="wait">
        {!showLetterCard ? (
          <motion.div
            key="envelope-view"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-[2rem] px-6 py-8 sm:px-9 sm:py-10"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-pink-200 px-3.5 py-1 text-xs font-bold text-pink-600 mb-4">
              <MailOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>A Letter For {BIRTHDAY_INFO.shortName}</span>
            </div>

            <h2
              id="scene3-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-purple-900 mb-2"
            >
              You Have Mail! <span aria-hidden="true">💌</span>
            </h2>
            <p className="text-sm sm:text-[15px] font-semibold text-purple-700/80 mb-5">
              {isOpened ? 'Opening your letter...' : 'Tap the envelope seal to read your birthday letter.'}
            </p>

            <div className="my-3">
              <EnvelopeIllustration isOpen={isOpened} onOpen={handleOpen} />
            </div>

            {!isOpened && (
              <button
                type="button"
                onClick={handleOpen}
                className="btn-wonder mt-4 px-7 py-3 rounded-full text-base font-semibold"
              >
                Open Envelope 💌
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="letter-view"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="letter-paper rounded-[2rem] px-5 py-6 sm:px-8 sm:py-8 text-left relative"
          >
            {/* Washi tape decorative strip */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm bg-gradient-to-r from-pink-200/90 via-purple-200/90 to-amber-100/90 border border-white/80 shadow-xs -rotate-2"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-pink-200/70">
              <div>
                <h2
                  id="scene3-heading"
                  className="font-script text-xl sm:text-2xl text-pink-600 leading-tight"
                >
                  A Letter for Nida
                </h2>
                <p className="text-xs font-bold text-purple-500 mt-0.5">
                  {BIRTHDAY_INFO.celebrationDate}
                </p>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            </div>

            {/* Letter body */}
            <div className="cute-scroll max-h-[50dvh] sm:max-h-[54dvh] overflow-y-auto pr-1 space-y-4 text-[15px] sm:text-[16px] font-semibold text-purple-950/90 leading-[30px]">
              {visibleParagraphs.map((para, idx) => {
                const isFirst = idx === 0
                return (
                  <p
                    key={idx}
                    className={`whitespace-pre-line ${
                      isFirst
                        ? 'font-display font-bold text-pink-600 text-lg sm:text-xl'
                        : ''
                    }`}
                  >
                    {para}
                    {idx === visibleParagraphs.length - 1 && !isTypingDone && (
                      <span className="inline-block w-1.5 h-4 bg-pink-500 ml-0.5 align-middle rounded-full animate-pulse" aria-hidden="true" />
                    )}
                  </p>
                )
              })}
            </div>

            {/* Actions */}
            <div className="mt-6 pt-4 border-t border-pink-200/70 flex flex-col sm:flex-row items-center justify-center gap-3">
              {!isTypingDone && (
                <button
                  type="button"
                  onClick={() => setTypedLength(fullText.length)}
                  className="btn-soft w-full sm:w-auto px-5 py-2.5 rounded-full text-sm font-bold"
                >
                  Show Full Letter ✨
                </button>
              )}

              <button
                type="button"
                onClick={onNext}
                className="btn-wonder w-full sm:w-auto px-7 py-3.5 rounded-full text-base font-semibold"
              >
                There&apos;s One More Thing... 🎂
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
