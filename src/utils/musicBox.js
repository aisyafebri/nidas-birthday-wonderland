// Optional gentle Web Audio music box playing "Happy Birthday".
// Never autoplays; only initializes/starts after explicit user click.

const NOTE_FREQ = {
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
}

// [note, durationInBeats]
const MELODY = [
  ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
  ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
  ['G4', 0.75], ['G4', 0.25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 1.6],
  ['F5', 0.75], ['F5', 0.25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2.4],
]

class MusicBoxController {
  constructor() {
    this.ctx = null
    this.isPlaying = false
    this.timerId = null
    this.step = 0
    this.beatMs = 460
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  playTone(freq, durationSec) {
    const ctx = this.ctx
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const gain = ctx.createGain()
    const overGain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.45)

    overGain.gain.setValueAtTime(0.0001, now)
    overGain.gain.exponentialRampToValueAtTime(0.018, now + 0.02)
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.7)

    osc.connect(gain)
    overtone.connect(overGain)
    overGain.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + durationSec * 1.55)
    overtone.stop(now + durationSec * 0.8)
  }

  scheduleNext() {
    if (!this.isPlaying) return
    const [note, beats] = MELODY[this.step]
    const freq = NOTE_FREQ[note]
    const durationMs = beats * this.beatMs
    if (freq) {
      this.playTone(freq, durationMs / 1000)
    }
    this.step = (this.step + 1) % MELODY.length
    const pauseExtra = this.step === 0 ? 900 : 0
    this.timerId = window.setTimeout(() => this.scheduleNext(), durationMs + pauseExtra)
  }

  start() {
    if (this.isPlaying) return true
    const ctx = this.ensureContext()
    if (!ctx) return false
    this.isPlaying = true
    this.scheduleNext()
    return true
  }

  stop() {
    this.isPlaying = false
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId)
      this.timerId = null
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop()
      return false
    }
    return this.start()
  }
}

export const musicBox = new MusicBoxController()
