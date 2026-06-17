'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { resumeHref } from '@/lib/site-data'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Systems', href: '#projects' },
  { label: 'Certifications', href: '#credentials' },
  { label: 'Ask AI', href: '#ask' },
  { label: 'Contact', href: '#contact' },
]

function subscribeMounted() {
  return () => {}
}

function handleAnchorClick() {
  setTimeout(() => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView({
        block: 'start',
        behavior: 'smooth',
      })
    }
  }, 0)
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#top')
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false,
  )
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveHref(`#${visible.target.id}`)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'glass border-b border-border/60' : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={handleAnchorClick}
          className="font-mono text-lg font-bold tracking-tight text-primary text-glow-cyan transition-transform duration-300 motion-safe:hover:scale-105 motion-safe:active:scale-95"
        >
          Sreeraaz<span className="text-accent">.AI</span>
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          {links.map((l) => {
            const isActive = activeHref === l.href
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={handleAnchorClick}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'group relative font-mono text-xs font-medium uppercase tracking-wider transition-colors hover:text-primary',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {l.label}
                <span
                  className={cn(
                    'absolute inset-x-0 -bottom-1.5 h-px origin-left bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-hover:scale-x-100',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-muted-foreground hover:text-primary"
            >
              {theme === 'dark' ? (
                <Sun className="size-5" />
              ) : (
                <Moon className="size-5" />
              )}
            </Button>
          )}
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
            className="hidden border-primary/50 font-mono text-xs uppercase tracking-wider text-primary transition-transform duration-300 hover:bg-primary/10 motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:inline-flex"
          >
            <FileDown className="size-4" /> View Resume
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle menu"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass overflow-hidden border-b border-border/60 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  onClick={() => {
                    setOpen(false)
                    handleAnchorClick()
                  }}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: links.length * 0.05 }}
                onClick={() => setOpen(false)}
                className="mt-2 rounded-md border border-primary/40 px-3 py-2 font-mono text-xs uppercase tracking-wider text-primary transition-colors hover:bg-primary/10"
              >
                View Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
