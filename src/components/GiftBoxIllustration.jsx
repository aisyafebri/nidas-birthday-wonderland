import { motion } from 'framer-motion'

export default function GiftBoxIllustration({ isOpen = false, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Open birthday gift box"
      whileHover={isOpen ? {} : { scale: 1.05, rotate: [-1, 1.5, -1, 0] }}
      whileTap={{ scale: 0.96 }}
      animate={
        isOpen
          ? { scale: 1.04 }
          : {
              y: [0, -8, 0],
              rotate: [0, -1.5, 1.5, 0],
            }
      }
      transition={
        isOpen
          ? { duration: 0.45, ease: 'easeOut' }
          : {
              y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
            }
      }
      className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center rounded-3xl focus-visible:outline-purple-700"
    >
      {/* Soft radial glow behind the box */}
      <div
        className={`absolute inset-4 rounded-full blur-2xl transition-all duration-500 ${
          isOpen ? 'bg-amber-200/85 scale-125' : 'bg-pink-300/55 scale-100'
        }`}
        aria-hidden="true"
      />

      {/* Bursting mini hearts and sparkles when opening */}
      {isOpen && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {[
            { x: -46, y: -74, color: '#ff6aa8', size: 18, delay: 0.05 },
            { x: 44, y: -82, color: '#c084fc', size: 16, delay: 0.1 },
            { x: -8, y: -96, color: '#fbbf24', size: 20, delay: 0.02 },
            { x: 24, y: -62, color: '#f9a8d4', size: 14, delay: 0.14 },
            { x: -28, y: -56, color: '#fde68a', size: 15, delay: 0.12 },
          ].map((p, i) => (
            <motion.svg
              key={i}
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, scale: [0.5, 1.25, 0.9] }}
              transition={{ duration: 0.9, delay: p.delay, ease: 'easeOut' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <path
                d="M12 20.6C12 20.6 3.5 15.2 3.5 8.8C3.5 5.9 5.8 3.6 8.6 3.6C10.2 3.6 11.5 4.4 12 5.4C12.5 4.4 13.8 3.6 15.4 3.6C18.2 3.6 20.5 5.9 20.5 8.8C20.5 15.2 12 20.6 12 20.6Z"
                fill={p.color}
              />
            </motion.svg>
          ))}
        </div>
      )}

      <svg viewBox="0 0 220 220" className="relative w-full h-full drop-shadow-xl" aria-hidden="true">
        <defs>
          <linearGradient id="giftBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffc2de" />
            <stop offset="55%" stopColor="#ff8fc2" />
            <stop offset="100%" stopColor="#e879b9" />
          </linearGradient>
          <linearGradient id="giftLid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffd7ea" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
          <linearGradient id="ribbonGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="boxInsideGlow" x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fff7ed" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="110" cy="192" rx="68" ry="12" fill="rgba(126, 34, 206, 0.14)" />

        {/* Glowing light beam shooting out when opened */}
        <motion.path
          d="M60 105 L160 105 L186 24 L34 24 Z"
          fill="url(#boxInsideGlow)"
          initial={{ opacity: 0, scaleY: 0 }}
          animate={isOpen ? { opacity: 0.9, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
          style={{ transformOrigin: '110px 105px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />

        {/* Box interior dark rim */}
        <rect x="48" y="96" width="124" height="16" rx="6" fill="#be185d" opacity="0.35" />

        {/* Main box body */}
        <rect x="48" y="102" width="124" height="86" rx="14" fill="url(#giftBody)" />
        {/* Soft highlight stripe */}
        <rect x="56" y="110" width="12" height="70" rx="6" fill="#ffffff" opacity="0.22" />
        {/* Cute polka dots */}
        <circle cx="72" cy="130" r="4" fill="#fff5fa" opacity="0.45" />
        <circle cx="78" cy="160" r="3" fill="#fff5fa" opacity="0.4" />
        <circle cx="148" cy="134" r="4" fill="#fff5fa" opacity="0.45" />
        <circle cx="142" cy="164" r="3.2" fill="#fff5fa" opacity="0.4" />

        {/* Vertical gold ribbon on body */}
        <rect x="98" y="102" width="24" height="86" fill="url(#ribbonGold)" />
        <rect x="102" y="102" width="5" height="86" fill="#fff9c4" opacity="0.45" />

        {/* Horizontal gold ribbon accent */}
        <rect x="48" y="140" width="124" height="13" fill="url(#ribbonGold)" opacity="0.92" />

        {/* Animated lid + bow */}
        <motion.g
          animate={
            isOpen
              ? { y: -56, x: 18, rotate: 24 }
              : { y: 0, x: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          style={{ transformOrigin: '166px 96px' }}
        >
          {/* Lid base */}
          <rect x="38" y="78" width="144" height="30" rx="10" fill="url(#giftLid)" />
          <rect x="44" y="83" width="132" height="6" rx="3" fill="#ffffff" opacity="0.32" />
          {/* Lid ribbon */}
          <rect x="97" y="78" width="26" height="30" fill="url(#ribbonGold)" />

          {/* Big fluffy gold bow */}
          <path
            d="M110 78 C92 50, 56 48, 62 72 C66 85, 92 82, 110 78 Z"
            fill="url(#ribbonGold)"
            stroke="#fff7ed"
            strokeWidth="2"
          />
          <path
            d="M110 78 C128 50, 164 48, 158 72 C154 85, 128 82, 110 78 Z"
            fill="url(#ribbonGold)"
            stroke="#fff7ed"
            strokeWidth="2"
          />
          {/* Inner bow folds */}
          <path d="M104 75 C88 60, 72 60, 74 71" stroke="#d97706" strokeWidth="2.5" fill="none" opacity="0.35" strokeLinecap="round" />
          <path d="M116 75 C132 60, 148 60, 146 71" stroke="#d97706" strokeWidth="2.5" fill="none" opacity="0.35" strokeLinecap="round" />
          {/* Bow center knot */}
          <ellipse cx="110" cy="76" rx="11" ry="9" fill="#fbbf24" stroke="#fff7ed" strokeWidth="2" />
        </motion.g>

        {/* Corner sparkle stars */}
        <path
          d="M30 58 C31.5 64 34 66.5 40 68 C34 69.5 31.5 72 30 78 C28.5 72 26 69.5 20 68 C26 66.5 28.5 64 30 58 Z"
          fill="#fde047"
        />
        <path
          d="M188 52 C189.2 57 191 58.8 196 60 C191 61.2 189.2 63 188 68 C186.8 63 185 61.2 180 60 C185 58.8 186.8 57 188 52 Z"
          fill="#c084fc"
        />
      </svg>
    </motion.button>
  )
}
