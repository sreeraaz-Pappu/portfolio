'use client'

import { motion } from 'framer-motion'

const LANDMARKS: [number, number][] = [
  [50, 88], // 0 wrist
  [38, 80], [28, 68], [20, 58], [14, 50], // thumb 1-4
  [42, 62], [40, 44], [39, 30], [38, 18], // index 5-8
  [52, 60], [52, 40], [52, 24], [52, 10], // middle 9-12
  [62, 62], [64, 44], [65, 30], [66, 18], // ring 13-16
  [72, 66], [76, 52], [78, 40], [80, 30], // pinky 17-20
]

const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
]

const FINGERTIPS = new Set([4, 8, 12, 16, 20])

export function HandTrackingVisual() {
  return (
    <div className="relative flex aspect-square w-full max-w-[18rem] items-center justify-center sm:max-w-sm lg:max-w-md">
      {/* outer scanner rings */}
      <div className="absolute inset-0 animate-spin-slow [transform-style:preserve-3d]">
        <div className="absolute inset-[6%] rounded-full border border-accent/30 [transform:rotateX(72deg)] glow-purple" />
      </div>
      <div className="absolute inset-[4%] animate-spin-slow-reverse">
        <div className="absolute inset-0 rounded-full border border-primary/20 [transform:rotateX(108deg)_rotateZ(20deg)]" />
      </div>

      {/* glow halo */}
      <div className="absolute inset-[18%] animate-pulse-ring rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute inset-[30%] rounded-full bg-accent/15 blur-2xl" />

      {/* hand landmark skeleton */}
      <motion.div
        className="relative size-[72%]"
        animate={{ scale: [1, 1.035, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          viewBox="0 0 100 100"
          className="size-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="boneGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.15 195)" stopOpacity="0.85" />
              <stop offset="100%" stopColor="oklch(0.65 0.24 330)" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {BONES.map(([a, b], i) => {
            const [x1, y1] = LANDMARKS[a]
            const [x2, y2] = LANDMARKS[b]
            return (
              <motion.line
                key={`bone-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="url(#boneGradient)"
                strokeWidth={1.1}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 1.2, delay: i * 0.03, ease: 'easeOut' }}
              />
            )
          })}

          {LANDMARKS.map(([x, y], i) => {
            const isTip = FINGERTIPS.has(i)
            return (
              <motion.circle
                key={`node-${i}`}
                cx={x}
                cy={y}
                r={isTip ? 2.4 : 1.5}
                fill={isTip ? 'oklch(0.65 0.24 330)' : 'oklch(0.82 0.15 195)'}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: isTip ? [0.6, 1, 0.6] : [0.5, 0.9, 0.5],
                  scale: 1,
                }}
                transition={{
                  duration: isTip ? 2.6 : 3.4,
                  repeat: Infinity,
                  delay: i * 0.06,
                  ease: 'easeInOut',
                }}
                style={{
                  filter: isTip
                    ? 'drop-shadow(0 0 4px oklch(0.65 0.24 330 / 0.9))'
                    : 'drop-shadow(0 0 3px oklch(0.82 0.15 195 / 0.7))',
                }}
              />
            )
          })}
        </svg>
      </motion.div>

      {/* recognition scan sweep */}
      <motion.div
        className="absolute inset-[10%] overflow-hidden rounded-3xl"
        aria-hidden="true"
      >
        <motion.div
          className="absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-primary/15 to-transparent"
          animate={{ y: ['-100%', '300%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    </div>
  )
}
