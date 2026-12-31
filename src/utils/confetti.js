import confetti from 'canvas-confetti'

const PASTEL_COLORS = ['#ff85be', '#fda4cf', '#d8b4fe', '#c084fc', '#fde68a', '#fbbf24', '#fff5fa']

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function fireMiniConfetti() {
  if (prefersReduced()) return
  confetti({
    particleCount: 42,
    spread: 62,
    startVelocity: 32,
    origin: { x: 0.5, y: 0.56 },
    colors: PASTEL_COLORS,
    ticks: 180,
    scalar: 0.95,
  })
}

export function fireMissionBurst() {
  if (prefersReduced()) return
  confetti({
    particleCount: 36,
    spread: 75,
    startVelocity: 28,
    origin: { x: 0.5, y: 0.52 },
    colors: ['#ff85be', '#fde68a', '#d8b4fe', '#ffffff'],
    shapes: ['circle', 'square'],
    scalar: 0.9,
  })
}

export function fireSidePoppers() {
  if (prefersReduced()) return
  confetti({
    particleCount: 55,
    angle: 60,
    spread: 65,
    startVelocity: 45,
    origin: { x: 0.04, y: 0.72 },
    colors: PASTEL_COLORS,
    ticks: 240,
  })
  confetti({
    particleCount: 55,
    angle: 120,
    spread: 65,
    startVelocity: 45,
    origin: { x: 0.96, y: 0.72 },
    colors: PASTEL_COLORS,
    ticks: 240,
  })
}

export function fireCandleBlowExplosion() {
  if (prefersReduced()) return
  confetti({
    particleCount: 90,
    spread: 95,
    startVelocity: 42,
    origin: { x: 0.5, y: 0.45 },
    colors: PASTEL_COLORS,
    ticks: 260,
  })
  setTimeout(() => fireSidePoppers(), 180)
  setTimeout(() => {
    confetti({
      particleCount: 45,
      spread: 110,
      startVelocity: 30,
      origin: { x: 0.5, y: 0.35 },
      colors: ['#fde68a', '#ff85be', '#c084fc'],
      ticks: 220,
      scalar: 1.05,
    })
  }, 520)
}

export function startCelebrationShow() {
  if (prefersReduced()) return () => {}
  let active = true
  const timeouts = []

  const burst = (delay, opts) => {
    const id = setTimeout(() => {
      if (!active) return
      confetti({
        colors: PASTEL_COLORS,
        ticks: 250,
        ...opts,
      })
    }, delay)
    timeouts.push(id)
  }

  burst(0, { particleCount: 85, spread: 100, startVelocity: 42, origin: { x: 0.5, y: 0.45 } })
  burst(260, { particleCount: 55, angle: 60, spread: 68, origin: { x: 0.02, y: 0.72 } })
  burst(440, { particleCount: 55, angle: 120, spread: 68, origin: { x: 0.98, y: 0.72 } })
  burst(950, { particleCount: 65, spread: 120, origin: { x: 0.32, y: 0.32 }, scalar: 1.05 })
  burst(1350, { particleCount: 65, spread: 120, origin: { x: 0.68, y: 0.32 }, scalar: 1.05 })
  burst(2000, { particleCount: 70, spread: 90, origin: { x: 0.5, y: 0.25 } })

  const intervalId = setInterval(() => {
    if (!active) return
    confetti({
      particleCount: 28,
      angle: Math.random() > 0.5 ? 62 : 118,
      spread: 58,
      startVelocity: 38,
      origin: { x: Math.random() > 0.5 ? 0.03 : 0.97, y: 0.65 + Math.random() * 0.2 },
      colors: PASTEL_COLORS,
      ticks: 210,
      scalar: 0.92,
    })
  }, 2600)

  return () => {
    active = false
    timeouts.forEach(clearTimeout)
    clearInterval(intervalId)
  }
}
