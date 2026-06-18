import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { About } from '@/components/about'

export const metadata: Metadata = {
  title: 'About',
  description:
    'The story behind Pappu Sreeraaz: education, focus areas, and what makes him a strong AI/ML and full-stack hire.',
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="// The Story"
        title="About the Architect"
        description="Education, current focus, and the engineering mindset behind every system shipped."
      />
      <About />
    </>
  )
}
