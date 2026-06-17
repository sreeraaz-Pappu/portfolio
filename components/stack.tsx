'use client'

import { motion } from 'framer-motion'
import {
  Code2,
  Coffee,
  FileCode2,
  Braces,
  Database,
  Server,
  Globe,
  Network,
  Brain,
  Eye,
  Hand,
  BarChart3,
  Sigma,
  Table2,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { skills } from '@/lib/site-data'

const iconMap: Record<string, LucideIcon> = {
  C: Code2,
  Java: Coffee,
  Python: FileCode2,
  JavaScript: Braces,
  MySQL: Database,
  MongoDB: Server,
  HTML: Globe,
  CSS: FileCode2,
  'Node.js': Server,
  'Express.js': Network,
  TensorFlow: Brain,
  Keras: Brain,
  OpenCV: Eye,
  MediaPipe: Hand,
  'Scikit-learn': BarChart3,
  NumPy: Sigma,
  Pandas: Table2,
}

export function Stack() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-20 border-y border-border/40 bg-secondary/20 py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute right-[-6%] top-0 size-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-4%] size-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Capabilities"
          title="Neural Architecture Stack"
          description="The languages, frameworks, and intelligence tooling powering every deployment."
        />

        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2 lg:gap-10">
          {skills.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
            >
              <h3 className="mb-4 text-center font-mono text-sm uppercase tracking-[0.2em] text-accent">
                {group.title}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {group.skills.map((skill, si) => {
                  const Icon = iconMap[skill] ?? Code2
                  return (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.4, delay: gi * 0.08 + si * 0.04 }}
                      className="group glass premium-border-anim flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg p-4 transition-all motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.03] hover:glow-cyan"
                    >
                      <span className="flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary/20">
                        <Icon className="size-5 text-primary transition-colors group-hover:text-accent" />
                      </span>
                      <span className="text-center font-mono text-xs text-foreground/90">
                        {skill}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
