import type { Metadata } from 'next'
import { Analytics } from "@vercel/analytics/react"
import { Newsreader, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Footer } from '@/components/Footer'

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono'
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://judaire.io'),
  title: 'Jude Oyovbaire - Secure, sovereign AI platforms for regulated industries',
  description: 'I design and secure sovereign AI platforms for regulated industries, from GPU inference to agent controls: a production LLM gateway in healthcare, and measured vLLM benchmarks on Kubernetes GPUs.',
  keywords: 'Sovereign AI, AI platform security, AI infrastructure, LLM gateway, GPU inference, vLLM, KServe, Kubernetes, agent security, policy as code, EU data residency, regulated industries, platform engineering, Amsterdam',
  authors: [{ name: 'Jude Oyovbaire', url: 'https://judaire.io' }],
  creator: 'Jude Oyovbaire',
  openGraph: {
    title: 'Jude Oyovbaire - Secure, sovereign AI platforms for regulated industries',
    description: 'I design and secure sovereign AI platforms for regulated industries, from GPU inference to agent controls.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Jude Oyovbaire',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jude Oyovbaire - Secure, sovereign AI platforms for regulated industries',
    description: 'I design and secure sovereign AI platforms for regulated industries, from GPU inference to agent controls.',
  },
}

// Dark by default; a stored choice wins. Runs before paint to avoid a flash.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.add(t==='light'?'light':'dark')}catch(e){document.documentElement.classList.add('dark')}})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // The theme class is applied by THEME_SCRIPT before first paint, so the
    // server-rendered class can differ from the client's: hence
    // suppressHydrationWarning on <html> only.
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="alternate" type="application/rss+xml" title="Jude Oyovbaire: writing" href="/feed.xml" />
      </head>
      <body className={`font-sans antialiased min-h-screen bg-paper dark:bg-ink text-gray-900 dark:text-gray-100 flex flex-col selection:bg-accent-100 dark:selection:bg-accent-900`}>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}