import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Stack } from '@/components/stack'

export const metadata: Metadata = {
  title: 'Stack',
  description:
    'The programming languages, databases, web technologies, and machine learning tooling Pappu Sreeraaz builds with.',
}

export default function StackPage() {
  return (
    <>
      <PageHeader
        eyebrow="// Technology Dashboard"
        title="Neural Architecture Stack"
        description="The languages, frameworks, and intelligence tooling powering every deployment."
      />
      <Stack />
    </>
  )
}
