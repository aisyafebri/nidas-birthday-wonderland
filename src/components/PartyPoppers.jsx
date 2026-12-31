import { motion } from 'framer-motion'

function PopperCone({ flip = false }) {
  return (
    <svg
      viewBox="0 0 90 90"
      className={`w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="popperBody" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      {/* Cone */}
      <path d="M12 78 L38 28 L66 56 Z" fill="url(#popperBody)" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Stripes */}
      <path d="M26 52 L44 68" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M35 37 L57 59" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
      {/* Burst ribbons */}
      <path d="M52 26 Q66 12 78 20" stroke="#f472b6" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M60 38 Q78 34 84 48" stroke="#a855f7" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M44 22 Q46 8 58 6" stroke="#fbbf24" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Pom-pom dots */}
      <circle cx="76" cy="24" r="4.5" fill="#fb7185" />
      <circle cx="66" cy="12" r="4" fill="#fde047" />
      <circle cx="80" cy="42" r="4" fill="#c084fc" />
    </svg>
  )
}

export default function PartyPoppers({ active = false }) {
  if (!active) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-10 sm:bottom-16 z-30 flex items-end justify-between px-2 sm:px-8 overflow-hidden" aria-hidden="true">
      <motion.div
        initial={{ x: -90, y: 40, opacity: 0, rotate: -25 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14 }}
      >
        <PopperCone />
      </motion.div>

      <motion.div
        initial={{ x: 90, y: 40, opacity: 0, rotate: 25 }}
        animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.08 }}
      >
        <PopperCone flip />
      </motion.div>
    </div>
  )
}
