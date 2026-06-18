import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Stack } from '@/components/stack'
import { Projects } from '@/components/projects'
import { Credentials } from '@/components/credentials'
import { AiTerminal } from '@/components/ai-terminal'
import { Contact } from '@/components/contact'
import { MotionSection } from '@/components/motion-section'

export default function Page() {
  return (
    <>
      <Hero />
      <MotionSection id="about">
        <About />
      </MotionSection>
      <MotionSection id="stack">
        <Stack />
      </MotionSection>
      <MotionSection id="projects">
        <Projects />
      </MotionSection>
      <MotionSection id="certifications">
        <Credentials />
      </MotionSection>
      <MotionSection id="ask-ai">
        <AiTerminal />
      </MotionSection>
      <MotionSection id="contact">
        <Contact />
      </MotionSection>
    </>
  )
}
