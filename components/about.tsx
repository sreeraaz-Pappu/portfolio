'use client'

import { motion } from 'framer-motion'
import { Compass, GraduationCap, MapPin, Target } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { education, heroMetrics, personalInfo } from '@/lib/site-data'

const currentFocus = personalInfo.role.split('|').map((s) => s.trim())

const recruiterValue = [
  `${heroMetrics[0].value} ${heroMetrics[0].label.toLowerCase()} delivered on a production computer vision system.`,
  `${heroMetrics[1].value} ${heroMetrics[1].label.toLowerCase()} handled in real time across the same pipeline.`,
  `${heroMetrics[2].value} ${heroMetrics[2].label.toLowerCase()} shipped end-to-end, from model training to deployment.`,
]

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="pointer-events-none absolute left-[-6%] top-10 size-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-[-4%] size-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Profile"
          title="About the Architect"
          description={personalInfo.about}
        />

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass h-fit rounded-lg border border-border/60 p-5 sm:p-6"
          >
            <h3 className="font-mono text-sm uppercase tracking-wider text-accent">
              Coordinates
            </h3>
            <div className="mt-4 flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                {personalInfo.location}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center sm:gap-3">
              {[
                { v: '7.97', l: 'CGPA' },
                { v: heroMetrics[2].value, l: 'Projects' },
                { v: heroMetrics[1].value, l: heroMetrics[1].label },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-lg border border-border/60 bg-secondary/40 p-2.5 sm:p-3"
                >
                  <p className="text-xl font-bold text-primary text-glow-cyan sm:text-2xl">
                    {s.v}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <div>
            <h3 className="mb-6 flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent">
              <GraduationCap className="size-5" /> Education Timeline
            </h3>
            <ol className="relative border-l border-border/60 pl-6">
              {education.map((e, i) => (
                <motion.li
                  key={e.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="mb-8 last:mb-0"
                >
                  <span className="absolute -left-[7px] mt-1.5 size-3 rounded-full bg-primary glow-cyan" />
                  <p className="font-mono text-xs text-primary">{e.period}</p>
                  <h4 className="mt-1 font-semibold">{e.degree}</h4>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {e.score}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass premium-border-anim rounded-lg p-5 sm:p-6"
          >
            <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent">
              <Compass className="size-5" /> Current Focus
            </h3>
            <ul className="mt-4 space-y-3">
              {currentFocus.map((focus) => (
                <li
                  key={focus}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary glow-cyan" />
                  {focus}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass premium-border-anim rounded-lg p-5 sm:p-6"
          >
            <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent">
              <Target className="size-5" /> Recruiter Value
            </h3>
            <ul className="mt-4 space-y-3">
              {recruiterValue.map((value) => (
                <li
                  key={value}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent glow-purple" />
                  {value}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
