'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { useLenis } from '@/components/smooth-scroll-provider'
import { cn } from '@/lib/utils'
import { resumeHref } from '@/lib/site-data'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Systems', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Ask AI', href: '#ask-ai' },
  { label: 'Contact', href: '#contact' },
]

function subscribeMounted() {
  return () => {}
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#top')
  const lenisRef = useLenis()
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

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href)
    if (!el) return
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: -88 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    scrollToSection(href)
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5',
          scrolled
            ? 'glass border border-border shadow-lg shadow-black/20'
            : 'border border-transparent bg-transparent',
        )}
      >
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-mono text-base font-bold tracking-tight text-primary text-glow-cyan transition-transform duration-300 motion-safe:hover:scale-105 motion-safe:active:scale-95"
        >
          Sreeraaz<span className="text-accent">.AI</span>
        </a>

        <div className="glass-soft hidden items-center gap-1 rounded-full border border-border p-1 md:flex">
          {links.map((l) => {
            const isActive = activeHref === l.href
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href)}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors lg:px-4',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {l.label}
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
              className="rounded-full text-muted-foreground hover:text-primary"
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
              <a href={resumeHref} target="_blank" rel="noopener noreferrer" />
            }
            variant="outline"
            size="sm"
            className="hidden rounded-full border-primary/40 font-mono text-xs uppercase tracking-wider text-primary transition-transform duration-300 hover:bg-primary/10 motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:inline-flex"
          >
            <FileDown className="size-4" /> Resume
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle menu"
            className="rounded-full md:hidden"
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
            className="glass mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-border shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1 px-3 py-3">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => handleLinkClick(e, l.href)}
                    className={cn(
                      'block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      activeHref === l.href
                        ? 'bg-primary/15 text-primary'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                    )}
                  >
                    {l.label}
                  </a>
                </motion.div>
              ))}
              <motion.a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: links.length * 0.05 }}
                onClick={() => setOpen(false)}
                className="mt-1 rounded-xl border border-primary/40 px-3 py-2.5 text-center font-mono text-xs uppercase tracking-wider text-primary transition-colors hover:bg-primary/10"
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
