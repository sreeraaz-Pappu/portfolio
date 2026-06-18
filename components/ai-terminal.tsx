'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CornerDownLeft, Cpu, DatabaseZap, Radar } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { personalInfo } from '@/lib/site-data'

type Line = { type: 'query' | 'response' | 'system'; text: string }

const knowledge: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['who', 'about', 'yourself', 'pappu'],
    answer:
      'Pappu Sreeraaz is a Computer Science Engineering student focused on AI/ML, computer vision, full-stack development, and real-time intelligent systems. He has worked on ASL recognition, online examination systems, and predictive web applications.',
  },
  {
    keywords: ['skill', 'tech', 'stack', 'language'],
    answer:
      'Core stack: Python, Java, C, JavaScript, Node.js, Express.js, MongoDB, MySQL - plus an AI toolkit of TensorFlow, Keras, OpenCV, MediaPipe, Scikit-learn, NumPy, and Pandas.',
  },
  {
    keywords: ['project', 'work', 'build', 'asl'],
    answer:
      'Featured systems include a real-time ASL recognition assistant (87.85% accuracy, CNN-BiGRU + LSTM-Transformer), a secure online examination platform with anti-cheat monitoring, and a personalized water intake predictor.',
  },
  {
    keywords: ['education', 'college', 'study', 'cgpa', 'degree'],
    answer:
      'Currently pursuing B.Tech in CSE at Madanapalle Institute of Technology & Science (CGPA 7.97, 2023-2027), after scoring 90.3% in Intermediate and 100% in Matriculation.',
  },
  {
    keywords: ['contact', 'email', 'hire', 'reach'],
    answer: `Reach out at ${personalInfo.email}, ${personalInfo.collegeEmail}, or ${personalInfo.phone}. Open for internships, research collaborations, and AI/ML + full-stack roles.`,
  },
]

const suggestions = [
  'Who is Pappu Sreeraaz?',
  'What is your tech stack?',
  'Show me your projects',
  'How can I contact you?',
]

function resolve(input: string): string {
  const q = input.toLowerCase()
  const match = knowledge.find((k) => k.keywords.some((kw) => q.includes(kw)))
  return (
    match?.answer ??
    "Query not in local cache. Try asking about Pappu's background, skills, projects, education, or contact details."
  )
}

export function AiTerminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'system', text: '[ANALYZING NEURAL DATA...]' },
    {
      type: 'query',
      text: "Query: 'Who is Pappu Sreeraaz?'",
    },
    { type: 'response', text: resolve('who is pappu') },
  ])
  const [input, setInput] = useState('')
  const [typingIndex, setTypingIndex] = useState<number | null>(null)
  const [revealLength, setRevealLength] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines, revealLength])

  useEffect(() => {
    if (typingIndex === null) return
    const fullText = lines[typingIndex]?.text ?? ''
    let revealed = 0
    const interval = setInterval(() => {
      revealed += 2
      if (revealed >= fullText.length) {
        setRevealLength(fullText.length)
        setTypingIndex(null)
        clearInterval(interval)
      } else {
        setRevealLength(revealed)
      }
    }, 16)
    return () => clearInterval(interval)
  }, [typingIndex, lines])

  const submit = (value: string) => {
    const v = value.trim()
    if (!v) return
    setLines((prev) => {
      const next = [
        ...prev,
        { type: 'query' as const, text: `Query: '${v}'` },
        { type: 'response' as const, text: resolve(v) },
      ]
      setTypingIndex(next.length - 1)
      setRevealLength(0)
      return next
    })
    setInput('')
  }

  return (
    <section className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="pointer-events-none absolute left-[10%] top-0 size-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-[8%] size-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// Local Knowledge Engine"
          title="Ask the AI Terminal"
          description="A frontend knowledge engine that answers recruiter questions instantly. No external API, no data leaves this page."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="premium-border relative mt-10 overflow-hidden rounded-2xl bg-[#070a10] shadow-2xl glow-cyan sm:mt-14"
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-primary/10 to-transparent"
            animate={{ y: ['-20%', '720%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative flex flex-col gap-3 border-b border-border/60 bg-secondary/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex shrink-0 gap-2">
                <span className="size-3 rounded-full bg-destructive/80" />
                <span className="size-3 rounded-full bg-accent/80" />
                <span className="size-3 rounded-full bg-primary/80" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                local knowledge engine
              </span>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full border border-border/60 px-2 py-1">
                <Cpu className="size-3" /> AI/ML
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border/60 px-2 py-1">
                <DatabaseZap className="size-3" /> Full Stack
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border/60 px-2 py-1">
                <Radar className="size-3" /> Recruiter Q&A
              </span>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="h-72 space-y-4 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:h-80 sm:p-6 sm:text-sm"
          >
            {lines.map((line, i) => {
              if (line.type === 'query') {
                return (
                  <p key={`${line.type}-${i}`}>
                    <span className="text-primary">root@portfolio:~$</span>{' '}
                    <span className="text-foreground">{line.text}</span>
                  </p>
                )
              }
              if (line.type === 'system') {
                return (
                  <p key={`${line.type}-${i}`} className="text-accent">
                    {line.text}
                  </p>
                )
              }
              const isTyping = typingIndex === i
              const displayText = isTyping
                ? line.text.slice(0, revealLength)
                : line.text
              return (
                <p
                  key={`${line.type}-${i}`}
                  className="pl-1 text-muted-foreground"
                >
                  {displayText}
                  {isTyping && (
                    <span
                      aria-hidden="true"
                      className="animate-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-muted-foreground"
                    />
                  )}
                </p>
              )
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              submit(input)
            }}
            className="relative flex items-center gap-2 border-t border-border/60 bg-secondary/30 px-4 py-3 sm:px-5"
          >
            <span className="font-mono text-primary">{'>'}</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects, education..."
              aria-label="Ask the AI terminal a question"
              className="min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
            />
            {!input && (
              <span
                aria-hidden="true"
                className="animate-blink absolute left-9 h-4 w-1.5 bg-primary sm:left-10"
              />
            )}
            <button
              type="submit"
              aria-label="Send query"
              className="rounded-md p-1 text-muted-foreground transition-all duration-300 hover:bg-primary/10 hover:text-primary motion-safe:hover:scale-110 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <CornerDownLeft className="size-4" />
            </button>
          </form>
        </motion.div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => submit(s)}
              className="rounded-full border border-border/60 px-3 py-1 font-mono text-xs text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
