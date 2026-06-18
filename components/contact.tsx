'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Send,
  Check,
  MapPin,
  GraduationCap,
  AlertCircle,
} from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { MagneticButton } from '@/components/magnetic-button'
import { personalInfo } from '@/lib/site-data'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name || !email || !message || !EMAIL_PATTERN.test(email)) {
      setStatus('error')
      return
    }

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT
    if (!endpoint) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })

      if (!response.ok) {
        throw new Error('Formspree submission failed')
      }

      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const channels = [
    {
      icon: Mail,
      label: 'Primary Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: GraduationCap,
      label: 'College Email',
      value: personalInfo.collegeEmail,
      href: `mailto:${personalInfo.collegeEmail}`,
    },
    {
      icon: Phone,
      label: 'Direct Line',
      value: personalInfo.phone,
      href: personalInfo.phoneHref,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: personalInfo.linkedinLabel,
      href: personalInfo.linkedin,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: personalInfo.githubLabel,
      href: personalInfo.github,
    },
  ]

  return (
    <section className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="pointer-events-none absolute right-[-6%] top-1/3 size-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-4%] size-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary text-glow-cyan">
          {'// Establish Connection'}
        </p>
        <h2 className="mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Let&apos;s Build Something{' '}
          <span className="bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent">
            Intelligent
          </span>
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Open for internships, research collaborations, AI/ML projects,
          full-stack development roles, and innovative technology
          opportunities.
        </p>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent">
              <Mail className="size-5" /> Direct Channels
            </h3>
            <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Every channel below reaches me directly. Pick whichever is most
              convenient.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((c, i) => {
                const content = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <c.icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {c.label}
                      </span>
                      <span className="break-words font-mono text-sm text-foreground">
                        {c.value}
                      </span>
                    </span>
                  </>
                )
                const className =
                  'glass premium-border-anim group flex min-w-0 items-center gap-3 rounded-2xl p-3.5 transition-all motion-safe:hover:-translate-y-1 sm:gap-4 sm:p-4'

                if (!c.href) {
                  return (
                    <motion.div
                      key={c.label}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className={className}
                    >
                      {content}
                    </motion.div>
                  )
                }

                return (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={`Open ${c.label}: ${c.value}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className={className}
                  >
                    {content}
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass premium-border-anim rounded-3xl p-6 sm:p-9"
          >
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary text-glow-cyan">
                  {'// Contact Form'}
                </p>
                <h3 className="mt-2 text-xl font-semibold">
                  Send a Briefing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Send a message directly to my inbox. I will get back to you
                  soon.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    Name / ID
                  </label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your Name"
                    className="h-11 bg-secondary/40"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    Contact Channel
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="email@example.com"
                    className="h-11 bg-secondary/40"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  Transmission Data
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Enter your mission details..."
                  className="min-h-36 resize-none bg-secondary/40"
                />
              </div>
              <MagneticButton className="block w-full">
                <Button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-primary font-mono text-xs uppercase tracking-widest text-primary-foreground glow-cyan transition-transform duration-300 hover:bg-primary/90 motion-safe:active:scale-95"
                >
                  {status === 'sending' && 'Sending...'}
                  {status === 'success' && (
                    <>
                      <Check className="size-4" /> Message Sent
                    </>
                  )}
                  {status === 'error' && 'Try Again'}
                  {status === 'idle' && (
                    <>
                      Send Message <Send className="size-4" />
                    </>
                  )}
                </Button>
              </MagneticButton>
              {status === 'success' && (
                <p className="flex items-center gap-2 text-sm text-primary">
                  <Check className="size-4 shrink-0" />
                  Message sent successfully. I will get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm text-destructive">
                  <AlertCircle className="size-4 shrink-0" />
                  Something went wrong. Please try again or contact me
                  directly by email.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
