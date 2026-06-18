'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

export function ParallaxBlob({
  className,
  range = 60,
}: {
  className?: string
  range?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-range, range])

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 -z-10">
      <motion.div
        style={{ y }}
        className={cn('absolute rounded-full blur-3xl', className)}
      />
    </div>
  )
}
