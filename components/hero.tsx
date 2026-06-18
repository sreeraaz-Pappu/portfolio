'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ChevronDown,
  FileDown,
  FolderGit2,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { MagneticButton } from '@/components/magnetic-button'
import { NeuralCodeEngine } from '@/components/neural-code-engine'
import { ParticlesBackground } from '@/components/particles-background'
import { useLenis } from '@/components/smooth-scroll-provider'
import { heroMetrics, personalInfo, resumeHref } from '@/lib/site-data'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const lenisRef = useLenis()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const scrollToAbout = () => {
    const el = document.querySelector('#about')
    if (!el) return
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: -88 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-border/60"
    >
      <ParticlesBackground />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.1]" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] size-[60rem] -translate-x-1/2 rounded-full bg-[var(--neon-cyan)]/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] size-[40rem] rounded-full bg-[var(--neon-purple)]/8 blur-3xl" />

      <motion.div
        style={{ opacity: fade }}
        className="relative mx-auto grid flex-1 max-w-7xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 md:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8"
      >
        <motion.div
          style={{ y: contentY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="glass-soft inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary text-glow-cyan">
              <Sparkles className="size-3.5" /> Open to AI/ML &amp; Full Stack
              Roles
            </span>
            <span className="glass-soft inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <MapPin className="size-3.5" /> Andhra Pradesh
            </span>
          </div>

          <h1 className="mt-6 text-balance text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {personalInfo.firstName}
            <br />
            <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              {personalInfo.lastName}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg font-medium leading-relaxed text-foreground/85 sm:text-xl">
            {personalInfo.tagline}
          </p>
          <p className="mt-3 max-w-xl text-sm font-medium uppercase tracking-wide text-muted-foreground">
            {personalInfo.role}
          </p>
          <p className="mt-5 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            {personalInfo.intro} Building recruiter-ready projects across
            applied computer vision, secure web platforms, and practical AI
            interfaces.
          </p>

          <div className="mt-8 grid max-w-lg gap-2.5 sm:grid-cols-3">
            {heroMetrics.map((item) => (
              <div
                key={item.label}
                className="glass-soft rounded-2xl border border-border p-3.5"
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

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticButton>
              <Button
                render={<a href="#projects" />}
                className="h-12 w-full rounded-full bg-primary px-6 font-mono text-xs uppercase tracking-wider text-primary-foreground glow-cyan transition-transform duration-300 hover:bg-primary/90 motion-safe:active:scale-95 sm:w-auto"
              >
                <FolderGit2 className="size-4" /> View Projects
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button
                render={
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                className="h-12 w-full rounded-full border-border px-6 font-mono text-xs uppercase tracking-wider transition-transform duration-300 hover:border-primary hover:text-primary motion-safe:active:scale-95 sm:w-auto"
              >
                <FileDown className="size-4" /> View Resume
              </Button>
            </MagneticButton>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-6">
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
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center pb-4 lg:pb-0"
        >
          <NeuralCodeEngine />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="relative mx-auto flex justify-center pb-8"
      >
        <button
          onClick={scrollToAbout}
          aria-label="Scroll to about section"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
              Scroll
            </span>
            <ChevronDown className="size-4" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  )
}
