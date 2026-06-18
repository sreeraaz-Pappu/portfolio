'use client'

import { motion } from 'framer-motion'
import {
  GraduationCap,
  CloudCheck,
  IdCard,
  Users,
  ClipboardCheck,
  Rocket,
  Presentation,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { achievements, certificates } from '@/lib/site-data'

const icons: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  cloud: CloudCheck,
  badge: IdCard,
  users: Users,
  clipboard: ClipboardCheck,
  rocket: Rocket,
  presentation: Presentation,
}

export function Credentials() {
  return (
    <section className="relative scroll-mt-24 border-y border-border/60 bg-secondary/20 py-16 sm:py-24">
      <div className="pointer-events-none absolute left-[-6%] top-0 size-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-[-4%] size-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Validated Expertise"
          title="Certifications & Impact"
          description="Credentials and leadership impact that back up the engineering work."
        />

        <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-3">
          {certificates.map((c, i) => {
            const Icon = icons[c.icon]
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass premium-border-anim rounded-3xl p-6 text-center transition-all motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/10 sm:p-7"
              >
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 transition-transform duration-300 group-hover:rotate-6">
                  <Icon className="size-7 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass premium-border mt-8 rounded-3xl p-6 sm:p-9"
        >
          <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent">
            <Rocket className="size-5" /> Leadership &amp; Impact
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((l, i) => {
              const Icon = icons[l.icon]
              return (
                <motion.div
                  key={l.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="size-5 text-accent" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold">{l.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {l.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
