import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Projects } from '@/components/projects'

export const metadata: Metadata = {
  title: 'Systems',
  description:
    'Case studies of production-grade systems by Pappu Sreeraaz spanning computer vision, secure platforms, and full-stack engineering.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="// Deployed Systems"
        title="Precision Engineering & Neural Deployments"
        description="Production-grade systems spanning computer vision, secure platforms, and intelligent web tooling."
      />
      <Projects />
    </>
  )
}
