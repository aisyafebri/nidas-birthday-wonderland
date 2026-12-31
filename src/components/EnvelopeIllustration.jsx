import { motion } from 'framer-motion'

export default function EnvelopeIllustration({ isOpen = false, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label="Open birthday letter envelope"
      whileHover={isOpen ? {} : { scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="relative w-64 h-48 sm:w-80 sm:h-56 mx-auto block rounded-2xl focus-visible:outline-purple-700"
    >
      {/* Glow beneath */}
      <div
        className="absolute inset-4 rounded-full bg-pink-300/45 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <svg viewBox="0 0 320 220" className="relative w-full h-full drop-shadow-xl" aria-hidden="true">
        <defs>
          <linearGradient id="envBack" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffd9ec" />
            <stop offset="100%" stopColor="#e9d5ff" />
          </linearGradient>
          <linearGradient id="envFrontL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffeaf4" />
            <stop offset="100%" stopColor="#ffcce3" />
          </linearGradient>
          <linearGradient id="envFrontR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fce7f3" />
            <stop offset="100%" stopColor="#f5d0fe" />
          </linearGradient>
          <linearGradient id="envFlap" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#ffedf6" />
            <stop offset="100%" stopColor="#f9b4d4" />
          </linearGradient>
          <linearGradient id="sealGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6aa8" />
            <stop offset="100%" stopColor="#be185d" />
          </linearGradient>
        </defs>

        {/* Soft shadow */}
        <ellipse cx="160" cy="204" rx="115" ry="12" fill="rgba(126, 34, 206, 0.14)" />

        {/* Back envelope body */}
        <rect x="28" y="56" width="264" height="142" rx="16" fill="url(#envBack)" stroke="#ffffff" strokeWidth="3" />

        {/* Peeking letter card */}
        <motion.g
          animate={isOpen ? { y: -56 } : { y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="48" y="66" width="224" height="118" rx="10" fill="#fffdf9" stroke="#fbcfe8" strokeWidth="2" />
          <line x1="76" y1="92" x2="178" y2="92" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          <line x1="76" y1="112" x2="244" y2="112" stroke="#d8b4fe" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <line x1="76" y1="128" x2="228" y2="128" stroke="#fbcfe8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <text
            x="160"
            y="108"
            textAnchor="middle"
            fontSize="12"
            fill="#a855f7"
            fontFamily="Fredoka, sans-serif"
            fontWeight="600"
            opacity="0"
          >
            For Nida
          </text>
        </motion.g>

        {/* Left & Right envelope flaps */}
        <path d="M28 70 L160 144 L28 188 Z" fill="url(#envFrontL)" />
        <path d="M292 70 L160 144 L292 188 Z" fill="url(#envFrontR)" />
        {/* Bottom triangle */}
        <path d="M36 196 L160 118 L284 196 Z" fill="#fff5fa" opacity="0.92" />
        <path d="M40 194 L160 122 L280 194" fill="none" stroke="rgba(244, 114, 182, 0.28)" strokeWidth="2" />

        {/* Top opening flap */}
        <motion.g
          animate={isOpen ? { scaleY: -1, y: 0 } : { scaleY: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '160px 60px' }}
        >
          <path
            d="M32 62 Q160 156 288 62"
            fill="url(#envFlap)"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 62 L160 142 L284 62 Z"
            fill="url(#envFlap)"
          />
        </motion.g>

        {/* Cute golden heart wax seal */}
        <motion.g
          animate={isOpen ? { opacity: 0, scale: 0.4 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          style={{ transformOrigin: '160px 128px' }}
        >
          <circle cx="160" cy="128" r="24" fill="#fde68a" opacity="0.55" />
          <circle cx="160" cy="128" r="20" fill="url(#sealGrad)" stroke="#fff7ed" strokeWidth="2.5" />
          <path
            d="M160 137 C160 137 148 130.5 148 123.5 C148 120 150.6 117.5 153.8 117.5 C156 117.5 158 118.6 160 121 C162 118.6 164 117.5 166.2 117.5 C169.4 117.5 172 120 172 123.5 C172 130.5 160 137 160 137 Z"
            fill="#fff5fa"
          />
        </motion.g>
      </svg>
    </motion.button>
  )
}
