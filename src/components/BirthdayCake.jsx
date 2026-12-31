import { motion } from 'framer-motion'

function Strawberry({ x, y, rotate = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Berry body */}
      <path
        d="M0 -11 C-8 -11 -11 -2 -9 5 C-7 11 -3 14 0 15 C3 14 7 11 9 5 C11 -2 8 -11 0 -11 Z"
        fill="#f43f5e"
      />
      {/* Highlight */}
      <ellipse cx="-3.5" cy="-3" rx="2.4" ry="4.5" fill="#fda4af" opacity="0.6" transform="rotate(-15 -3.5 -3)" />
      {/* Golden seeds */}
      <circle cx="0" cy="-2" r="0.9" fill="#fef08a" />
      <circle cx="4" cy="1" r="0.9" fill="#fef08a" />
      <circle cx="-4" cy="3" r="0.9" fill="#fef08a" />
      <circle cx="2" cy="7" r="0.9" fill="#fef08a" />
      <circle cx="-2" cy="9" r="0.8" fill="#fef08a" />
      {/* Cute leafy crown */}
      <path
        d="M0 -10 C-4 -14 -8 -12 -9 -8 C-5 -9 -2 -8 0 -6 C2 -8 5 -9 9 -8 C8 -12 4 -14 0 -10 Z"
        fill="#4ade80"
      />
      <path d="M0 -10 L0 -15" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  )
}

function CandleFlame({ x, y, lit, showSmoke }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Wick */}
      <line x1="0" y1="6" x2="0" y2="14" stroke="#5b342e" strokeWidth="2.4" strokeLinecap="round" />

      {/* Warm glowing halo */}
      {lit && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="animate-halo"
        >
          <circle cx="0" cy="-2" r="24" fill="url(#flameHalo)" />
        </motion.g>
      )}

      {/* Animated layered flame */}
      {lit && (
        <g className="animate-flame">
          <path
            d="M0 -20 C-9 -8 -10 2 0 8 C10 2 9 -8 0 -20 Z"
            fill="url(#flameOuter)"
          />
          <path
            d="M0 -12 C-5 -4 -5 2 0 6 C5 2 5 -4 0 -12 Z"
            fill="url(#flameInner)"
          />
          <ellipse cx="0" cy="2" rx="2.5" ry="3.5" fill="#fffdf0" />
        </g>
      )}

      {/* Soft smoke puffs after blowing out */}
      {showSmoke && (
        <g>
          {[
            { cx: -2, cy: 2, r: 6, drift: '-10px', delay: '0s' },
            { cx: 3, cy: -1, r: 7, drift: '12px', delay: '0.18s' },
            { cx: 0, cy: 0, r: 5.5, drift: '4px', delay: '0.35s' },
            { cx: -3, cy: -2, r: 6.5, drift: '-6px', delay: '0.52s' },
          ].map((s, idx) => (
            <circle
              key={idx}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill="rgba(226, 214, 232, 0.85)"
              className="animate-smoke"
              style={{
                '--drift': s.drift,
                animationDelay: s.delay,
              }}
            />
          ))}
        </g>
      )}
    </g>
  )
}

export default function BirthdayCake({ lit = true, showSmoke = false, compact = false }) {
  return (
    <div className={`relative mx-auto flex items-center justify-center ${compact ? 'w-56 sm:w-64' : 'w-72 sm:w-80'}`}>
      {/* Ambient glow behind lit cake */}
      <div
        className={`absolute top-6 w-48 h-48 rounded-full blur-3xl transition-all duration-700 pointer-events-none ${
          lit ? 'bg-amber-200/60 scale-105' : 'bg-pink-200/40 scale-95'
        }`}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 320 300"
        className="relative w-full h-auto drop-shadow-xl select-none"
        role="img"
        aria-label={lit ? 'Birthday cake with glowing number 26 candles' : 'Birthday cake with blown out number 26 candles'}
      >
        <defs>
          <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#fdba74" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flameOuter" x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
          <linearGradient id="flameInner" x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <linearGradient id="cakePinkBottom" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="30%" stopColor="#ffc8e3" />
            <stop offset="72%" stopColor="#ffb3d9" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
          <linearGradient id="cakePinkTop" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="38%" stopColor="#ffe4f2" />
            <stop offset="78%" stopColor="#ffc2e0" />
            <stop offset="100%" stopColor="#f9a8d4" />
          </linearGradient>
          <linearGradient id="creamIcing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fff1e6" />
          </linearGradient>
          <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fce7f3" />
          </linearGradient>
          <linearGradient id="candleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="160" cy="276" rx="112" ry="13" fill="rgba(126, 34, 206, 0.14)" />

        {/* Pedestal stand */}
        <path d="M132 246 L188 246 L202 272 L118 272 Z" fill="#e9d5ff" />
        <ellipse cx="160" cy="272" rx="46" ry="8" fill="#d8b4fe" />
        <ellipse cx="160" cy="244" rx="126" ry="18" fill="url(#plateGrad)" stroke="#fde68a" strokeWidth="2.5" />
        <ellipse cx="160" cy="241" rx="112" ry="12" fill="none" stroke="#f9a8d4" strokeWidth="1.2" opacity="0.55" />

        {/* Bottom cake tier */}
        <path
          d="M64 176 L256 176 L256 232 Q256 244 160 244 Q64 244 64 232 Z"
          fill="url(#cakePinkBottom)"
        />
        {/* Subtle horizontal cream filling stripe */}
        <path
          d="M64 206 Q160 218 256 206 L256 213 Q160 225 64 213 Z"
          fill="#fff7ed"
          opacity="0.88"
        />
        {/* Bottom gold pearl border */}
        {Array.from({ length: 13 }).map((_, idx) => {
          const px = 76 + idx * 14
          const py = 232 + Math.sin((idx / 12) * Math.PI) * 6
          return <circle key={`bp-${idx}`} cx={px} cy={py} r="4.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="0.7" />
        })}

        {/* Cream frosting top & drips for bottom tier */}
        <ellipse cx="160" cy="176" rx="96" ry="16" fill="url(#creamIcing)" />
        <path
          d="M64 176
             C64 188 74 196 80 196 C88 196 88 184 98 184 C108 184 108 202 118 202
             C128 202 128 186 140 186 C152 186 150 205 162 205
             C174 205 174 186 186 186 C198 186 198 200 208 200
             C218 200 218 184 230 184 C240 184 242 195 249 195
             C255 195 256 186 256 176 Z"
          fill="url(#creamIcing)"
        />

        {/* Top cake tier */}
        <path
          d="M92 118 L228 118 L228 168 Q228 178 160 178 Q92 178 92 168 Z"
          fill="url(#cakePinkTop)"
        />
        {/* Decorative rainbow sprinkles on top tier */}
        <rect x="114" y="152" width="7" height="3" rx="1.5" fill="#fde047" transform="rotate(-18 114 152)" />
        <rect x="142" y="160" width="7" height="3" rx="1.5" fill="#a855f7" transform="rotate(24 142 160)" />
        <rect x="176" y="155" width="7" height="3" rx="1.5" fill="#fb7185" transform="rotate(-12 176 155)" />
        <rect x="202" y="160" width="7" height="3" rx="1.5" fill="#38bdf8" transform="rotate(15 202 160)" />
        <rect x="128" y="166" width="6" height="2.8" rx="1.4" fill="#4ade80" transform="rotate(10 128 166)" />
        <rect x="188" y="166" width="6" height="2.8" rx="1.4" fill="#f59e0b" transform="rotate(-22 188 166)" />

        {/* Cream frosting top & drips for upper tier */}
        <ellipse cx="160" cy="118" rx="68" ry="13" fill="#ffffff" />
        <path
          d="M92 118
             C92 132 100 138 106 138 C113 138 114 126 123 126 C132 126 132 146 141 146
             C150 146 150 128 160 128 C170 128 171 144 180 144
             C189 144 190 127 199 127 C208 127 210 138 217 138
             C224 138 228 130 228 118 Z"
          fill="url(#creamIcing)"
        />

        {/* Whipped cream rosettes around base of upper tier */}
        {[98, 122, 198, 222].map((rx, idx) => (
          <g key={`ros-${idx}`} transform={`translate(${rx}, 173)`}>
            <ellipse cx="0" cy="2" rx="9" ry="5.5" fill="#fff7ed" />
            <ellipse cx="0" cy="-1.5" rx="6" ry="4" fill="#ffffff" />
            <circle cx="0" cy="-4.5" r="2.2" fill="#f9a8d4" />
          </g>
        ))}

        {/* Cute strawberries decorating top and middle tier */}
        <Strawberry x={110} y={110} rotate={-16} scale={0.95} />
        <Strawberry x={210} y={110} rotate={16} scale={0.95} />
        <Strawberry x={86} y={168} rotate={-22} scale={0.85} />
        <Strawberry x={234} y={168} rotate={22} scale={0.85} />
        <Strawberry x={160} y={171} rotate={0} scale={0.78} />

        {/* Number Candles "2" and "6" */}
        <g transform="translate(0, 6)">
          {/* Candle holders */}
          <rect x="133" y="96" width="12" height="12" rx="3" fill="#fde68a" />
          <rect x="175" y="96" width="12" height="12" rx="3" fill="#fde68a" />

          {/* Number "2" */}
          <text
            x="139"
            y="99"
            textAnchor="middle"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="60"
            fill="url(#candleGrad)"
            stroke="#ffffff"
            strokeWidth="4.5"
            paintOrder="stroke fill"
          >
            2
          </text>
          {/* Number "6" */}
          <text
            x="181"
            y="99"
            textAnchor="middle"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="60"
            fill="url(#candleGrad)"
            stroke="#ffffff"
            strokeWidth="4.5"
            paintOrder="stroke fill"
          >
            6
          </text>

          {/* Subtle gold shimmer dots on candles */}
          <circle cx="130" cy="64" r="2.2" fill="#fffbeb" opacity="0.85" />
          <circle cx="176" cy="70" r="2.2" fill="#fffbeb" opacity="0.85" />

          {/* Flames / Smoke */}
          <CandleFlame x={139} y={36} lit={lit} showSmoke={showSmoke} />
          <CandleFlame x={181} y={36} lit={lit} showSmoke={showSmoke} />
        </g>

        {/* Little decorative sparkles */}
        <path d="M52 106 L55 113 L62 116 L55 119 L52 126 L49 119 L42 116 L49 113 Z" fill="#fde047" />
        <path d="M270 100 L272.5 106 L278.5 108.5 L272.5 111 L270 117 L267.5 111 L261.5 108.5 L267.5 106 Z" fill="#c084fc" />
      </svg>
    </div>
  )
}
