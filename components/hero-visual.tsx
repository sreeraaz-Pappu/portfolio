'use client'

import { motion } from 'framer-motion'
import {
  Atom,
  Boxes,
  BrainCircuit,
  Cloud,
  Cpu,
  GitBranch,
  Server,
  Sparkles,
} from 'lucide-react'

const orbitRingA = [
  { label: 'Python', Icon: BrainCircuit },
  { label: 'Next.js', Icon: Atom },
  { label: 'Node.js', Icon: Server },
]

const orbitRingB = [
  { label: 'Cloud', Icon: Cloud },
  { label: 'Git', Icon: GitBranch },
  { label: 'Models', Icon: Boxes },
]

const codeFragments = [
  { text: 'const ai = init();', pos: 'left-[-8%] top-[6%]', delay: 0 },
  { text: 'model.predict(x)', pos: 'right-[-10%] top-[20%]', delay: 0.4 },
  { text: 'npm run build', pos: 'left-[-4%] bottom-[16%]', delay: 0.8 },
  { text: '<System online/>', pos: 'right-[-6%] bottom-[4%]', delay: 1.2 },
]

const neuralNodes: [number, number][] = [
  [20, 30],
  [80, 22],
  [12, 70],
  [88, 75],
  [50, 12],
  [50, 88],
]

export function HeroVisual() {
  return (
    <div className="relative flex aspect-square w-full max-w-[22rem] items-center justify-center sm:max-w-sm lg:max-w-md">
      {/* ambient glow */}
      <div className="absolute inset-[20%] animate-pulse-ring rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute inset-[32%] rounded-full bg-accent/20 blur-2xl" />

      {/* neural connection lines */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full overflow-visible opacity-70"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="neuralGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.82 0.15 195)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="oklch(0.65 0.24 330)" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {neuralNodes.map(([x1, y1], i) => {
          const [x2, y2] = neuralNodes[(i + 1) % neuralNodes.length]
          return (
            <motion.line
              key={`nline-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#neuralGradient)"
              strokeWidth={0.5}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0.2, 0.7, 0.2] }}
              transition={{
                pathLength: { duration: 1.2, delay: i * 0.1 },
                opacity: { duration: 4, repeat: Infinity, delay: i * 0.2 },
              }}
            />
          )
        })}
        {neuralNodes.map(([x, y], i) => (
          <motion.circle
            key={`nnode-${i}`}
            cx={x}
            cy={y}
            r={1.4}
            fill="oklch(0.82 0.15 195)"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </svg>

      {/* core */}
      <motion.div
        className="glass premium-border relative z-10 flex size-28 items-center justify-center rounded-full sm:size-32"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
        <Cpu className="size-10 text-primary text-glow-cyan sm:size-12" />
        <motion.span
          className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-accent/90 text-accent-foreground shadow-lg"
          animate={{ rotate: [0, 15, 0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles className="size-3.5" />
        </motion.span>
      </motion.div>

      {/* orbit ring A - inner */}
      <motion.div
        className="absolute inset-[10%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border border-primary/20" />
        {orbitRingA.map((item, i) => {
          const angle = (360 / orbitRingA.length) * i
          return (
            <div
              key={item.label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `rotate(${angle}deg) translate(7.4rem)` }}
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                className="flex items-center gap-1.5 rounded-full border border-border/60 bg-background/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground shadow-lg backdrop-blur"
              >
                <item.Icon className="size-3 text-primary" /> {item.label}
              </motion.div>
            </div>
          )
        })}
      </motion.div>

      {/* orbit ring B - outer, reverse direction */}
      <motion.div
        className="absolute inset-[-6%]"
        animate={{ rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border border-accent/15 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        {orbitRingB.map((item, i) => {
          const angle = (360 / orbitRingB.length) * i + 60
          return (
            <div
              key={item.label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `rotate(${angle}deg) translate(10.4rem)` }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
                className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent shadow-lg backdrop-blur"
              >
                <item.Icon className="size-3" /> {item.label}
              </motion.div>
            </div>
          )
        })}
      </motion.div>

      {/* floating code fragments */}
      {codeFragments.map((frag, i) => (
        <motion.span
          key={frag.text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
          className={`animate-float absolute hidden whitespace-nowrap rounded-md border border-border/60 bg-background/80 px-2 py-1 font-mono text-[10px] text-muted-foreground shadow-lg backdrop-blur sm:block ${frag.pos}`}
          style={{ animationDelay: `${frag.delay}s` }}
        >
          {frag.text}
        </motion.span>
      ))}
    </div>
  )
}
