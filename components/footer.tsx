'use client'

import { ArrowUp, FileDown } from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { useLenis } from '@/components/smooth-scroll-provider'
import { personalInfo, resumeHref } from '@/lib/site-data'

export function Footer() {
  const lenisRef = useLenis()

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.querySelector('#top')
    if (lenisRef?.current && el) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: 0 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-border/60 bg-secondary/20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-mono font-bold text-primary text-glow-cyan">
            {personalInfo.name} Portfolio
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            System Revision 2026.06 - Engineered for intelligent systems
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            render={
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            variant="outline"
            size="sm"
            className="hidden border-primary/40 font-mono text-xs uppercase tracking-wider text-primary transition-transform duration-300 hover:bg-primary/10 motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:inline-flex"
          >
            <FileDown className="size-4" /> View Resume
          </Button>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105"
          >
            <Github className="size-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href="#top"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
      <div className="border-t border-border/40 px-4 py-4 text-center font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        (c) 2026 {personalInfo.name}. All systems operational.
      </div>
    </footer>
  )
}
