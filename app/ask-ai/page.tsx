import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { AiTerminal } from '@/components/ai-terminal'

export const metadata: Metadata = {
  title: 'Ask AI',
  description:
    'Ask the local knowledge engine about Pappu Sreeraaz background, skills, projects, and education.',
}

export default function AskAiPage() {
  return (
    <>
      <PageHeader
        eyebrow="// Local Knowledge Engine"
        title="Ask the AI Terminal"
        description="A frontend knowledge engine that answers recruiter questions instantly. No external API, no data leaves this page."
      />
      <AiTerminal />
    </>
  )
}
