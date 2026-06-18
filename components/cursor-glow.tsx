'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

function subscribeNoop() {
  return () => {}
}

function canShowGlow() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)')
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  )
  return canHover.matches && !prefersReducedMotion.matches
}

export function CursorGlow() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    canShowGlow,
    () => false,
  )
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { damping: 30, stiffness: 200, mass: 0.4 })
  const springY = useSpring(y, { damping: 30, stiffness: 200, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[55] size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-soft-light"
      style={{
        x: springX,
        y: springY,
        background:
          'radial-gradient(circle, color-mix(in srgb, var(--neon-cyan) 35%, transparent) 0%, transparent 70%)',
      }}
    />
  )
}
