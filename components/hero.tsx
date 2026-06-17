'use client'

import { motion } from 'framer-motion'
import {
  Atom,
  BrainCircuit,
  Eye,
  FileDown,
  FolderGit2,
  Hand,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { HandTrackingVisual } from '@/components/hand-tracking-visual'
import { ParticlesBackground } from '@/components/particles-background'
import { heroMetrics, personalInfo, resumeHref } from '@/lib/site-data'

const techBadges = [
  { label: 'TensorFlow', icon: BrainCircuit, pos: 'left-[-4%] top-[8%]' },
  { label: 'OpenCV', icon: Eye, pos: 'right-[-2%] top-[18%]' },
  { label: 'MediaPipe', icon: Hand, pos: 'left-[2%] bottom-[10%]' },
  { label: 'Next.js', icon: Atom, pos: 'right-[-4%] bottom-[20%]' },
  { label: 'Node.js', icon: Server, pos: 'left-[40%] bottom-[-4%]' },
] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/40"
    >
      <ParticlesBackground />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.15]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 animate-float-slow bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 animate-float-slow bg-gradient-to-t from-accent/10 to-transparent [animation-delay:-4.5s]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-8 px-4 pb-12 pt-24 sm:px-6 sm:pt-28 md:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="glass premium-border relative rounded-lg p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary text-glow-cyan">
              <Sparkles className="size-3.5" /> Open to AI/ML &amp; Full Stack
              Roles
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              <MapPin className="size-3.5" /> Andhra Pradesh
            </span>
          </div>
          <h1 className="mt-4 text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {personalInfo.firstName}
            <br />
            <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              {personalInfo.lastName}
            </span>
          </h1>
          <p className="mt-4 flex items-center gap-2 text-pretty font-medium text-accent text-glow-purple">
            <BrainCircuit className="hidden size-5 shrink-0 sm:block" />
            {personalInfo.tagline}
          </p>
          <p className="mt-2 max-w-2xl text-sm font-medium text-foreground/85">
            {personalInfo.role}
          </p>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
            {personalInfo.intro} Building recruiter-ready projects across
            applied computer vision, secure web platforms, and practical AI
            interfaces.
          </p>

          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {heroMetrics.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border/60 bg-secondary/35 p-3"
              >
                <p className="font-mono text-xl font-bold text-primary text-glow-cyan">
                  {item.value}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#projects" />}
              className="h-10 w-full bg-primary px-4 font-mono text-xs uppercase tracking-wider text-primary-foreground glow-cyan transition-transform duration-300 hover:bg-primary/90 motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:w-auto"
            >
              <FolderGit2 className="size-4" /> View Projects
            </Button>
            <Button
              render={
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              className="h-10 w-full border-border px-4 font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:w-auto"
            >
              <FileDown className="size-4" /> View Resume
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Pappu Sreeraaz GitHub profile"
              className="group flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
            >
              <Github className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />{' '}
              Github
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Pappu Sreeraaz LinkedIn profile"
              className="group flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
            >
              <Linkedin className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />{' '}
              LinkedIn
            </a>
            <a
              href="#contact"
              aria-label="Jump to contact section"
              className="group flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />{' '}
              Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex items-center justify-center pb-4 lg:pb-0"
        >
          <HandTrackingVisual />
          {techBadges.map((b, i) => (
            <motion.span
              key={b.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
              className={`absolute hidden animate-float items-center gap-1.5 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground shadow-lg backdrop-blur sm:flex ${b.pos}`}
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              <b.icon className="size-3 text-primary" /> {b.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
