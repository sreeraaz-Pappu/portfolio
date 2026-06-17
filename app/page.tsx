import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Stack } from '@/components/stack'
import { Projects } from '@/components/projects'
import { Credentials } from '@/components/credentials'
import { AiTerminal } from '@/components/ai-terminal'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background">
      <div
        aria-hidden="true"
        className="bg-aurora pointer-events-none fixed inset-0 -z-10"
      />
      <Navbar />
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Credentials />
      <AiTerminal />
      <Contact />
      <Footer />
    </main>
  )
}
