'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Layers3 } from 'lucide-react'
import { Github } from '@/components/brand-icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { personalInfo, projects } from '@/lib/site-data'

const filters = ['All', 'AI/ML', 'Full Stack', 'Web'] as const

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>('All')

  const visible =
    active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Deployed Systems"
          title="Precision Engineering & Neural Deployments"
          description="Production-grade systems spanning computer vision, secure platforms, and intelligent web tooling."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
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
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="group glass premium-border flex min-h-full flex-col overflow-hidden rounded-lg transition-all motion-safe:hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="relative h-48 overflow-hidden sm:h-44">
                  <Image
                    src={p.image}
                    alt={`${p.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-background/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary backdrop-blur">
                    {p.category}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground backdrop-blur">
                    <Layers3 className="size-3" /> {p.role}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap gap-1.5">
                    {p.badges.map((b) => (
                      <Badge
                        key={b}
                        variant="outline"
                        className="border-accent/40 bg-accent/10 font-mono text-[10px] uppercase tracking-wider text-accent"
                      >
                        {b}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-primary">
                    {p.duration}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    {p.liveUrl ? (
                      <Button
                        render={
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          />
                        }
                        size="sm"
                        className="flex-1 bg-primary font-mono text-xs uppercase tracking-wider text-primary-foreground transition-transform duration-300 hover:bg-primary/90 motion-safe:hover:scale-105 motion-safe:active:scale-95"
                      >
                        <ExternalLink className="size-3.5" /> Live Demo
                      </Button>
                    ) : (
                      <Button
                        render={<a href="#contact" />}
                        size="sm"
                        className="flex-1 bg-primary font-mono text-xs uppercase tracking-wider text-primary-foreground transition-transform duration-300 hover:bg-primary/90 motion-safe:hover:scale-105 motion-safe:active:scale-95"
                      >
                        <ExternalLink className="size-3.5" /> Discuss Project
                      </Button>
                    )}
                    <Button
                      render={
                        <a
                          href={p.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                        />
                      }
                      size="sm"
                      variant="outline"
                      className="flex-1 border-border font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95"
                    >
                      <Github className="size-3.5" /> Source
                    </Button>
                  </div>
                </div>
              </motion.article>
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
