import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Contact } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Pappu Sreeraaz for internships, research collaborations, AI/ML projects, and full-stack development roles.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="// Establish Connection"
        title="Let's Build Something Intelligent"
        description="Open for internships, research collaborations, AI/ML projects, full-stack development roles, and innovative technology opportunities."
      />
      <Contact />
    </>
  )
}
