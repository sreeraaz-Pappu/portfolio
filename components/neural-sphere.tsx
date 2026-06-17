'use client'

import { motion } from 'framer-motion'

export function NeuralSphere() {
  return (
    <div className="relative flex aspect-square w-full max-w-[18rem] items-center justify-center sm:max-w-sm lg:max-w-md">
      {/* outer orbital ring */}
      <div className="absolute inset-0 animate-spin-slow [transform-style:preserve-3d]">
        <div className="absolute inset-[8%] rounded-full border border-accent/40 [transform:rotateX(72deg)] glow-purple" />
      </div>
      <div className="absolute inset-[6%] animate-spin-slow-reverse">
        <div className="absolute inset-0 rounded-full border border-primary/25 [transform:rotateX(108deg)_rotateZ(20deg)]" />
      </div>

      {/* glow halo */}
      <div className="absolute inset-[22%] animate-pulse-ring rounded-full bg-primary/20 blur-3xl" />

      {/* wireframe sphere */}
      <motion.div
        className="relative size-[56%] animate-float"
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/70 via-primary/30 to-transparent shadow-[0_0_60px_-5px_oklch(0.82_0.15_195/0.7)]" />
        {/* longitude lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`lon-${i}`}
            className="absolute inset-0 rounded-full border border-primary-foreground/30"
            style={{ transform: `rotateY(${i * 30}deg)` }}
          />
        ))}
        {/* latitude lines */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={`lat-${i}`}
            className="absolute left-0 right-0 rounded-[50%] border border-primary-foreground/20"
            style={{
              top: `${12 + i * 19}%`,
              bottom: `${12 + (3 - i) * 19}%`,
            }}
          />
        ))}
        <div className="absolute left-1/4 top-1/4 size-1/2 rounded-full bg-primary-foreground/40 blur-md" />
      </motion.div>

      {/* floating data nodes */}
      {[
        { top: '12%', left: '78%' },
        { top: '70%', left: '14%' },
        { top: '24%', left: '10%' },
        { top: '82%', left: '70%' },
      ].map((pos, i) => (
        <motion.span
          key={i}
          className="absolute size-2 rounded-full bg-accent shadow-[0_0_10px_oklch(0.65_0.24_330/0.9)]"
          style={pos}
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}
    </div>
  )
}
