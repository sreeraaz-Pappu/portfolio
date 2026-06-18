import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Credentials } from '@/components/credentials'

export const metadata: Metadata = {
  title: 'Certifications',
  description:
    'Validated certifications and leadership achievements earned by Pappu Sreeraaz.',
}

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="// Validated Expertise"
        title="Certifications & Impact"
        description="Credentials and leadership impact that back up the engineering work."
      />
      <Credentials />
    </>
  )
}
