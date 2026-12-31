import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, Sparkles, Wind } from 'lucide-react'
import BirthdayCake from '../components/BirthdayCake'
import PartyPoppers from '../components/PartyPoppers'
import { fireCandleBlowExplosion } from '../utils/confetti'

export default function SceneWish({ onNext, candlesLit, onCandlesBlown }) {
  const [showSmoke, setShowSmoke] = useState(false)
  const [micState, setMicState] = useState('idle') // idle | listening | error
  const [micMessage, setMicMessage] = useState('')
  const [breathLevel, setBreathLevel] = useState(0)

  const streamRef = useRef(null)
  const audioCtxRef = useRef(null)
  const rafRef = useRef(null)
  const autoNextRef = useRef(null)
  const blowFramesRef = useRef(0)
  const blownRef = useRef(!candlesLit)

  const stopMic = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {})
      audioCtxRef.current = null
    }
    setBreathLevel(0)
    blowFramesRef.current = 0
  }, [])

  useEffect(() => {
    return () => {
      stopMic()
      if (autoNextRef.current) clearTimeout(autoNextRef.current)
    }
  }, [stopMic])

  const triggerBlowOut = useCallback(() => {
    if (blownRef.current) return
    blownRef.current = true
    stopMic()
    setMicState('idle')
    setMicMessage('')
    setShowSmoke(true)
    onCandlesBlown()
    fireCandleBlowExplosion()

    // Smoothly transition to the Big Celebration after savoring the smoke & poppers
    autoNextRef.current = setTimeout(() => {
      onNext()
    }, 3200)
  }, [onCandlesBlown, onNext, stopMic])

  const handleToggleMic = async () => {
    if (!candlesLit) return
    if (micState === 'listening') {
      stopMic()
      setMicState('idle')
      setMicMessage('')
      return
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicState('error')
      setMicMessage('Microphone is not supported on this browser. Please use the button above!')
      return
    }

    try {
      setMicMessage('Requesting microphone permission...')
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      })
      if (blownRef.current) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.45
      source.connect(analyser)

      streamRef.current = stream
      audioCtxRef.current = ctx
      setMicState('listening')
      setMicMessage('Blow softly toward your microphone! 🌬️')

      const dataArray = new Uint8Array(analyser.frequencyBinCount)

      const detect = () => {
        if (blownRef.current || !streamRef.current) return
        analyser.getByteFrequencyData(dataArray)

        // Blowing produces broad energy, especially noticeable in low-to-mid frequencies
        let sum = 0
        const sampleCount = Math.min(48, dataArray.length)
        for (let i = 0; i < sampleCount; i++) {
          sum += dataArray[i]
        }
        const avg = sum / sampleCount
        const normalized = Math.min(100, Math.round((avg / 115) * 100))
        setBreathLevel(normalized)

        // Require sustained puff (~6 frames) so a tiny click doesn't prematurely blow it out
        if (avg > 52) {
          blowFramesRef.current += 1
          if (blowFramesRef.current >= 6) {
            triggerBlowOut()
            return
          }
        } else {
          blowFramesRef.current = Math.max(0, blowFramesRef.current - 1)
        }

        rafRef.current = requestAnimationFrame(detect)
      }

      rafRef.current = requestAnimationFrame(detect)
    } catch {
      stopMic()
      setMicState('error')
      setMicMessage('Microphone access was declined or unavailable. Tap "Blow the Candles!" above instead 💗')
    }
  }

  return (
    <>
      <PartyPoppers active={!candlesLit} />

      <motion.section
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -24, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md mx-auto text-center"
        aria-labelledby="scene4-heading"
      >
        <div className="glass-card rounded-[2rem] px-5 py-7 sm:px-8 sm:py-9 relative">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-amber-200 px-3.5 py-1 text-xs font-bold text-amber-700 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            <span>Turning 26 • 01.01.2027</span>
          </div>

          <h2
            id="scene4-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-purple-900 mb-2"
          >
            {candlesLit ? 'Make a Wish, Nida!' : 'Wish Made! ✨'}
          </h2>

          <p className="text-sm sm:text-[15px] font-semibold text-purple-800/80 max-w-xs mx-auto mb-3">
            {candlesLit
              ? 'Close your eyes, make a wish, and blow your candles!'
              : 'May all your sweetest wishes come true this year 💗'}
          </p>

          {/* Centerpiece Birthday Cake */}
          <div className="my-1">
            <BirthdayCake lit={candlesLit} showSmoke={showSmoke} />
          </div>

          {candlesLit ? (
            <div className="mt-4 flex flex-col gap-3 items-center">
              {/* Primary manual blow button */}
              <button
                type="button"
                onClick={triggerBlowOut}
                className="btn-wonder w-full sm:w-auto px-8 py-3.5 rounded-full text-base sm:text-lg font-semibold inline-flex items-center justify-center gap-2"
              >
                <Wind className="w-5 h-5" aria-hidden="true" />
                <span>Blow the Candles! 🌬️</span>
              </button>

              {/* Optional Microphone blow button */}
              <button
                type="button"
                onClick={handleToggleMic}
                className={`btn-soft w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 ${
                  micState === 'listening' ? '!border-pink-400 !bg-pink-50 text-pink-700' : ''
                }`}
              >
                {micState === 'listening' ? (
                  <>
                    <MicOff className="w-4 h-4 text-pink-600" aria-hidden="true" />
                    <span>Stop Listening</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-purple-600" aria-hidden="true" />
                    <span>Blow with Your Breath</span>
                  </>
                )}
              </button>

              {/* Breath intensity meter when listening */}
              {micState === 'listening' && (
                <div className="w-full max-w-[240px] mt-1">
                  <div className="h-2.5 rounded-full bg-purple-100 border border-white overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-amber-400 transition-[width] duration-75"
                      style={{ width: `${breathLevel}%` }}
                    />
                  </div>
                </div>
              )}

              {micMessage && (
                <p
                  className={`text-xs font-bold max-w-xs ${
                    micState === 'error' ? 'text-rose-600' : 'text-purple-700'
                  }`}
                  role="status"
                >
                  {micMessage}
                </p>
              )}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <button
                type="button"
                onClick={() => {
                  if (autoNextRef.current) clearTimeout(autoNextRef.current)
                  onNext()
                }}
                className="btn-gold px-8 py-3.5 rounded-full text-base font-bold inline-flex items-center justify-center gap-2"
              >
                <span>See the Big Celebration! 🎉</span>
              </button>
            </motion.div>
          )}
        </div>
      </motion.section>
    </>
  )
}
