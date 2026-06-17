'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Send, Check, MapPin, GraduationCap } from 'lucide-react'
import { Github, Linkedin } from '@/components/brand-icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { personalInfo } from '@/lib/site-data'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    // Open the user's mail client pre-filled (frontend-only handling)
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    setSent(true)
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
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
      href: '#contact',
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
    <section id="contact" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary text-glow-cyan">
              {'// Establish Connection'}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
              Let&apos;s Build Something Intelligent
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Open for internships, research collaborations, AI/ML projects,
              full-stack development roles, and innovative technology
              opportunities.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={`Open ${c.label}: ${c.value}`}
                  className="glass group flex min-w-0 items-center gap-3 rounded-lg border border-border/60 p-3.5 transition-all hover:border-primary/50 sm:gap-4 sm:p-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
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
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass premium-border rounded-lg p-5 sm:p-8"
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
                  This frontend form opens your mail client with a prepared
                  message. Backend delivery can be connected later.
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
              <Button
                type="submit"
                className="w-full bg-primary font-mono text-xs uppercase tracking-widest text-primary-foreground glow-cyan hover:bg-primary/90"
              >
                {sent ? (
                  <>
                    <Check className="size-4" /> Transmission Sent
                  </>
                ) : (
                  <>
                    Send Message <Send className="size-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
