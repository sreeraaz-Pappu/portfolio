import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { MotionConfig } from 'framer-motion'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ScrollProgress } from '@/components/scroll-progress'
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'
import { CursorGlow } from '@/components/cursor-glow'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      'Pappu Sreeraaz | AI/ML Developer & Full Stack Developer Portfolio',
    template: '%s | Pappu Sreeraaz',
  },
  description:
    'Portfolio of Pappu Sreeraaz, an AI/ML Developer, Full Stack Developer, and Computer Science Engineering student building computer vision systems, TensorFlow models, OpenCV and MediaPipe applications, and Node.js platforms.',
  keywords: [
    'Pappu Sreeraaz',
    'AI/ML Developer',
    'Full Stack Developer',
    'Computer Science Engineering Student',
    'Machine Learning',
    'Computer Vision',
    'TensorFlow',
    'OpenCV',
    'MediaPipe',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Madanapalle Institute of Technology and Science',
    'Portfolio',
  ],
  authors: [{ name: 'Pappu Sreeraaz' }],
  creator: 'Pappu Sreeraaz',
  generator: 'v0.app',
  applicationName: 'Pappu Sreeraaz Portfolio',
  category: 'portfolio',
  openGraph: {
    title: 'Pappu Sreeraaz | AI/ML & Full Stack Developer',
    description:
      'Recruiter-focused portfolio for AI/ML, computer vision, TensorFlow, OpenCV, MediaPipe, Node.js, Express.js, MongoDB, and full-stack engineering work.',
    siteName: 'Pappu Sreeraaz Portfolio',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/projects/asl-recognition.png',
        width: 1200,
        height: 630,
        alt: 'Real-time ASL recognition project by Pappu Sreeraaz',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pappu Sreeraaz | AI/ML & Full Stack Developer',
    description:
      'Computer Science Engineering student building AI/ML, computer vision, and full-stack systems.',
    images: ['/projects/asl-recognition.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0d18' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionConfig reducedMotion="user">
            <SmoothScrollProvider>
              <div className="relative min-h-screen bg-background">
                <div
                  aria-hidden="true"
                  className="bg-aurora pointer-events-none fixed inset-0 -z-10"
                />
                <div
                  aria-hidden="true"
                  className="bg-noise pointer-events-none fixed inset-0 -z-10"
                />
                <CursorGlow />
                <ScrollProgress />
                <Navbar />
                <main className="relative">{children}</main>
                <Footer />
              </div>
            </SmoothScrollProvider>
          </MotionConfig>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
