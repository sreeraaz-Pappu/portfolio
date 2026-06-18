'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ProjectCard } from '@/components/project-card'
import { SectionHeading } from '@/components/section-heading'
import { personalInfo, projects } from '@/lib/site-data'

const filters = ['All', 'AI/ML', 'Full Stack', 'Web'] as const

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>('All')

  const visible =
    active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="pointer-events-none absolute right-[-6%] top-10 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-4%] size-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Deployed Systems"
          title="Precision Engineering & Neural Deployments"
          description="Production-grade systems spanning computer vision, secure platforms, and intelligent web tooling."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:mt-14">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all motion-safe:hover:scale-105 motion-safe:active:scale-95 ${
                active === f
                  ? 'border-primary bg-primary/15 text-primary glow-cyan'
                  : 'border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent transition-colors hover:text-primary"
          >
            Global Repository <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
