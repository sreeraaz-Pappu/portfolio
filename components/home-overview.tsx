'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  GraduationCap,
  Layers,
  MessageSquareCode,
  Rocket,
  Terminal,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SectionHeading } from '@/components/section-heading'
import {
  achievements,
  certificates,
  personalInfo,
  projects,
  skills,
} from '@/lib/site-data'

const featuredProjects = projects.slice(0, 2)

export function HomeOverview() {
  return (
    <div className="relative">
      {/* About teaser */}
      <section className="relative scroll-mt-20 py-16 sm:py-24">
        <div className="pointer-events-none absolute left-[-6%] top-10 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="// Overview"
            title="An Engineer Building Intelligent Systems"
            description={personalInfo.about}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button
              render={<Link href="/about" />}
              variant="outline"
              className="border-border font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95"
            >
              Read Full Story <ArrowRight className="size-4" />
            </Button>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <GraduationCap className="size-4 text-primary" />
              B.Tech CSE &middot; CGPA 7.97
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured systems preview */}
      <section className="relative scroll-mt-20 border-y border-border/40 bg-secondary/20 py-16 sm:py-24">
        <div className="pointer-events-none absolute right-[-6%] top-0 size-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="// Featured Systems"
            title="Deployed & Recruiter-Ready Builds"
            description="A glimpse of the production-grade systems engineered across computer vision, secure platforms, and intelligent web tooling."
          />
          <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2">
            {featuredProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass premium-border-anim flex flex-col overflow-hidden rounded-lg transition-all motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={`${p.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-background/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.badges.slice(0, 3).map((b) => (
                      <Badge
                        key={b}
                        variant="outline"
                        className="border-accent/40 bg-accent/10 font-mono text-[10px] uppercase tracking-wider text-accent"
                      >
                        {b}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button
              render={<Link href="/projects" />}
              className="bg-primary px-5 font-mono text-xs uppercase tracking-wider text-primary-foreground glow-cyan transition-transform duration-300 hover:bg-primary/90 motion-safe:hover:scale-105 motion-safe:active:scale-95"
            >
              <Layers className="size-4" /> View All Systems
            </Button>
          </div>
        </div>
      </section>

      {/* Stack snapshot */}
      <section className="relative scroll-mt-20 py-16 sm:py-24">
        <div className="pointer-events-none absolute bottom-0 left-[-4%] size-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="// Capabilities"
            title="A Full-Stack & AI/ML Toolkit"
            description="Languages, frameworks, and intelligence tooling spanning the entire development lifecycle."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3 sm:mt-12">
            {skills.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass premium-border-anim rounded-lg px-5 py-4 text-center"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {group.title}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {group.skills.length} tools
                </p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button
              render={<Link href="/stack" />}
              variant="outline"
              className="border-border font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95"
            >
              Explore Full Stack <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Certifications + Ask AI teaser */}
      <section className="relative scroll-mt-20 border-y border-border/40 bg-secondary/20 py-16 sm:py-24">
        <div className="pointer-events-none absolute left-[10%] top-0 size-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass premium-border-anim flex flex-col rounded-lg p-6 sm:p-8"
            >
              <Award className="size-8 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">
                Certifications &amp; Impact
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {certificates.length} validated credentials and{' '}
                {achievements.length} leadership achievements, from cloud NLP
                badges to national-level hackathon and conference
                participation.
              </p>
              <Button
                render={<Link href="/certifications" />}
                variant="outline"
                className="mt-5 w-fit border-border font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95"
              >
                <Rocket className="size-4" /> View Credentials
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass premium-border-anim flex flex-col rounded-lg p-6 sm:p-8"
            >
              <Terminal className="size-8 text-accent" />
              <h3 className="mt-4 text-xl font-semibold">
                Ask the AI Knowledge Engine
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                A local terminal-style assistant that answers recruiter
                questions about background, skills, projects, and education
                instantly.
              </p>
              <Button
                render={<Link href="/ask-ai" />}
                variant="outline"
                className="mt-5 w-fit border-border font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95"
              >
                <MessageSquareCode className="size-4" /> Launch Terminal
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative scroll-mt-20 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-balance text-3xl font-bold sm:text-4xl">
              Let&apos;s Build Something{' '}
              <span className="bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent">
                Intelligent
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Open for internships, research collaborations, AI/ML projects,
              and full-stack development roles.
            </p>
            <Button
              render={<Link href="/contact" />}
              className="mt-7 bg-primary px-6 font-mono text-xs uppercase tracking-widest text-primary-foreground glow-cyan transition-transform duration-300 hover:bg-primary/90 motion-safe:hover:scale-105 motion-safe:active:scale-95"
            >
              Get In Touch <ArrowRight className="size-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
