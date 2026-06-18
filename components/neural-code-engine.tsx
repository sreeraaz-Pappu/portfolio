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
  { text: 'const ai = init();', pos: 'left-[-10%] top-[4%]', delay: 0 },
  { text: 'model.predict(x)', pos: 'right-[-12%] top-[18%]', delay: 0.4 },
  { text: 'npm run build', pos: 'left-[-6%] bottom-[14%]', delay: 0.8 },
  { text: '<System online/>', pos: 'right-[-8%] bottom-[2%]', delay: 1.2 },
]

const neuralNodes: [number, number][] = [
  [20, 30],
  [80, 22],
  [12, 70],
  [88, 75],
  [50, 12],
  [50, 88],
]

export function NeuralCodeEngine() {
  return (
    <div className="relative flex aspect-square w-full max-w-[24rem] items-center justify-center sm:max-w-md lg:max-w-lg">
      {/* ambient glow */}
      <div className="absolute inset-[18%] animate-pulse-ring rounded-full bg-[var(--neon-cyan)]/20 blur-3xl" />
      <div className="absolute inset-[30%] rounded-full bg-[var(--neon-purple)]/15 blur-2xl" />

      {/* neural connection lines */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full overflow-visible opacity-55"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="neuralGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--neon-cyan)' }} stopOpacity="0.55" />
            <stop offset="100%" style={{ stopColor: 'var(--neon-purple)' }} stopOpacity="0.35" />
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
              animate={{ pathLength: 1, opacity: [0.12, 0.5, 0.12] }}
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
            style={{ fill: 'var(--neon-cyan)' }}
            animate={{ opacity: [0.35, 0.85, 0.35] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </svg>

      {/* glass core - the engine */}
      <motion.div
        className="holo-panel glass premium-border relative z-10 flex size-32 items-center justify-center overflow-hidden rounded-full shadow-2xl sm:size-36"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon-cyan)]/20 via-transparent to-[var(--neon-purple)]/15" />
        <div className="absolute left-[18%] top-[14%] size-8 rounded-full bg-white/15 blur-md sm:size-10" />
        <Cpu className="size-10 text-primary text-glow-cyan sm:size-12" />
        <motion.span
          className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg"
          animate={{ rotate: [0, 15, 0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles className="size-3.5" />
        </motion.span>
      </motion.div>

      {/* orbit ring A - inner code modules */}
      <motion.div
        className="absolute inset-[10%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border border-primary/15" />
        {orbitRingA.map((item, i) => {
          const angle = (360 / orbitRingA.length) * i
          return (
            <div
              key={item.label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `rotate(${angle}deg) translate(8rem)` }}
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                className="glass-soft flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground shadow-lg"
              >
                <item.Icon className="size-3 text-primary" /> {item.label}
              </motion.div>
            </div>
          )
        })}
      </motion.div>

      {/* orbit ring B - outer modules, reverse direction */}
      <motion.div
        className="absolute inset-[-8%]"
        animate={{ rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border border-accent/12 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        {orbitRingB.map((item, i) => {
          const angle = (360 / orbitRingB.length) * i + 60
          return (
            <div
              key={item.label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `rotate(${angle}deg) translate(11rem)` }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
                className="glass-soft flex items-center gap-1.5 rounded-full border border-accent/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent shadow-lg"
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
          className={`animate-float glass-soft absolute hidden whitespace-nowrap rounded-md border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground shadow-lg sm:block ${frag.pos}`}
          style={{ animationDelay: `${frag.delay}s` }}
        >
          {frag.text}
        </motion.span>
      ))}
    </div>
  )
}
