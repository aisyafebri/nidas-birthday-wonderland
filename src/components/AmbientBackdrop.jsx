import { motion } from 'framer-motion'

const STARS = [
  { id: 's1', left: '8%', top: '12%', size: 16, dur: '3.1s', delay: '0s', color: '#fde047' },
  { id: 's2', left: '22%', top: '24%', size: 11, dur: '4.2s', delay: '0.6s', color: '#ffffff' },
  { id: 's3', left: '88%', top: '15%', size: 18, dur: '3.5s', delay: '0.3s', color: '#f9a8d4' },
  { id: 's4', left: '76%', top: '28%', size: 12, dur: '2.9s', delay: '1.1s', color: '#fde68a' },
  { id: 's5', left: '12%', top: '68%', size: 14, dur: '3.8s', delay: '0.8s', color: '#d8b4fe' },
  { id: 's6', left: '91%', top: '60%', size: 15, dur: '3.3s', delay: '1.4s', color: '#ffffff' },
  { id: 's7', left: '65%', top: '10%', size: 10, dur: '4.0s', delay: '0.2s', color: '#fde047' },
  { id: 's8', left: '36%', top: '82%', size: 13, dur: '3.6s', delay: '0.9s', color: '#f9a8d4' },
  { id: 's9', left: '83%', top: '84%', size: 15, dur: '3.0s', delay: '0.4s', color: '#fde68a' },
  { id: 's10', left: '5%', top: '44%', size: 10, dur: '4.4s', delay: '1.6s', color: '#ffffff' },
  { id: 's11', left: '50%', top: '16%', size: 11, dur: '3.7s', delay: '1.2s', color: '#e9d5ff' },
  { id: 's12', left: '94%', top: '38%', size: 12, dur: '3.4s', delay: '0.7s', color: '#fbcfe8' },
]

const HEARTS = [
  { id: 'h1', left: '6%', top: '28%', size: 20, dur: '6.2s', delay: '0s', fill: '#ff9ec7', opacity: 0.48 },
  { id: 'h2', left: '90%', top: '24%', size: 18, dur: '7.1s', delay: '0.9s', fill: '#d8b4fe', opacity: 0.46 },
  { id: 'h3', left: '14%', top: '82%', size: 22, dur: '6.8s', delay: '1.4s', fill: '#f9a8d4', opacity: 0.42 },
  { id: 'h4', left: '84%', top: '74%', size: 20, dur: '5.9s', delay: '0.4s', fill: '#fde68a', opacity: 0.55 },
  { id: 'h5', left: '44%', top: '88%', size: 15, dur: '7.6s', delay: '1.8s', fill: '#f472b6', opacity: 0.34 },
]

const BALLOONS = [
  { id: 'b1', side: 'left-[3%] sm:left-[6%]', top: 'top-[18%]', color: '#ff99c8', shine: '#ffe3f1', dur: '6.4s', delay: '0s', size: 'w-11 sm:w-14' },
  { id: 'b2', side: 'right-[3%] sm:right-[6%]', top: 'top-[22%]', color: '#d8b4fe', shine: '#f3e8ff', dur: '7.2s', delay: '0.8s', size: 'w-10 sm:w-14' },
  { id: 'b3', side: 'left-[5%] sm:left-[10%]', top: 'top-[62%]', color: '#fde68a', shine: '#fef9c3', dur: '6.8s', delay: '1.1s', size: 'w-10 sm:w-12' },
  { id: 'b4', side: 'right-[5%] sm:right-[9%]', top: 'top-[64%]', color: '#f9a8d4', shine: '#fff0f7', dur: '6.1s', delay: '0.5s', size: 'w-11 sm:w-13' },
]

function SparkleShape({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z"
        fill={color}
      />
    </svg>
  )
}

function HeartShape({ size, fill }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.6C12 20.6 3.5 15.2 3.5 8.8C3.5 5.9 5.8 3.6 8.6 3.6C10.2 3.6 11.5 4.4 12 5.4C12.5 4.4 13.8 3.6 15.4 3.6C18.2 3.6 20.5 5.9 20.5 8.8C20.5 15.2 12 20.6 12 20.6Z"
        fill={fill}
      />
    </svg>
  )
}

function BalloonGraphic({ color, shine }) {
  return (
    <svg viewBox="0 0 70 120" className="w-full h-auto drop-shadow-md" aria-hidden="true">
      <path
        d="M35 76 C33 88, 39 98, 33 114"
        stroke="rgba(168, 85, 247, 0.35)"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="35" cy="38" rx="26" ry="32" fill={color} />
      <ellipse cx="25" cy="24" rx="8" ry="12" transform="rotate(-22 25 24)" fill={shine} opacity="0.65" />
      <circle cx="29" cy="39" r="2.2" fill={shine} opacity="0.45" />
      <path d="M31 69 L39 69 L36.8 75.5 L33.2 75.5 Z" fill={color} />
      <path d="M30 74 Q35 77 40 74" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" fill="none" />
    </svg>
  )
}

export default function AmbientBackdrop({ festive = false, motionPaused = false, showBalloons = true }) {
  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${motionPaused ? 'motion-paused' : ''}`}
      aria-hidden="true"
    >
      {/* Soft glowing aura orbs */}
      <div
        className={`absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-opacity duration-1000 ${
          festive ? 'bg-amber-200/55 opacity-100' : 'bg-pink-200/55 opacity-90'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-opacity duration-1000 ${
          festive ? 'bg-fuchsia-200/55 opacity-100' : 'bg-purple-200/55 opacity-85'
        }`}
      />
      <div
        className={`absolute -bottom-24 left-1/4 w-80 h-80 rounded-full blur-3xl transition-opacity duration-1000 ${
          festive ? 'bg-pink-300/45 opacity-100' : 'bg-amber-100/55 opacity-80'
        }`}
      />

      {/* Twinkling stars */}
      {STARS.map((star) => (
        <div
          key={star.id}
          className="absolute animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            '--twinkle-dur': star.dur,
            '--twinkle-delay': star.delay,
          }}
        >
          <SparkleShape size={festive ? star.size + 4 : star.size} color={star.color} />
        </div>
      ))}

      {/* Floating hearts */}
      {HEARTS.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-slow"
          style={{
            left: heart.left,
            top: heart.top,
            opacity: festive ? Math.min(0.75, heart.opacity + 0.18) : heart.opacity,
            '--float-dur': heart.dur,
            '--float-delay': heart.delay,
          }}
        >
          <HeartShape size={festive ? heart.size + 4 : heart.size} fill={heart.fill} />
        </div>
      ))}

      {/* Draggable pastel balloons */}
      {showBalloons &&
        BALLOONS.map((b) => (
          <motion.div
            key={b.id}
            drag
            dragElastic={0.25}
            dragMomentum={false}
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.14, rotate: 6 }}
            title="Drag me!"
            className={`pointer-events-auto draggable-item absolute ${b.side} ${b.top} ${b.size} opacity-85 sm:opacity-95`}
          >
            <div
              className="animate-float-slow"
              style={{ '--float-dur': b.dur, '--float-delay': b.delay }}
            >
              <BalloonGraphic color={b.color} shine={b.shine} />
            </div>
          </motion.div>
        ))}

      {/* Extra festive rising balloons in Scene 5 */}
      {festive &&
        [
          { left: '18%', color: '#fb7185', shine: '#ffe4e6', delay: 0.1, dur: 9 },
          { left: '78%', color: '#a78bfa', shine: '#ede9fe', delay: 1.4, dur: 10 },
          { left: '34%', color: '#fcd34d', shine: '#fef9c3', delay: 2.3, dur: 11 },
          { left: '64%', color: '#f472b6', shine: '#fce7f3', delay: 0.7, dur: 9.5 },
        ].map((rb, idx) => (
          <motion.div
            key={`rise-${idx}`}
            initial={{ y: '105vh', opacity: 0.9 }}
            animate={motionPaused ? { y: '25vh', opacity: 0.85 } : { y: '-22vh', opacity: [0.95, 0.95, 0.3] }}
            transition={{
              duration: rb.dur,
              delay: rb.delay,
              repeat: motionPaused ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            className="absolute w-10 sm:w-12"
            style={{ left: rb.left }}
          >
            <BalloonGraphic color={rb.color} shine={rb.shine} />
          </motion.div>
        ))}
    </div>
  )
}
