'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function MotionSection({
  children,
  id,
  className,
}: {
  children: React.ReactNode
  id?: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.85, 1],
    [0.45, 1, 1, 0.55],
  )
  const scale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.85, 1],
    [0.97, 1, 1, 0.985],
  )

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ opacity, scale }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
