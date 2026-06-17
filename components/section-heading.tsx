'use client'

import { motion } from 'framer-motion'

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-2xl text-center"
    >
      {eyebrow && (
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary text-glow-cyan sm:text-xs sm:tracking-[0.3em]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
    </motion.div>
  )
}
