import type { Metadata } from 'next'
import { Analytics } from "@vercel/analytics/react"
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { Footer } from '@/components/Footer'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk'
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
    description: 'Secure, sovereign AI platforms for regulated industries, from GPU inference to agent controls.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Jude Oyovbaire',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jude Oyovbaire - Secure, sovereign AI platforms for regulated industries',
    description: 'Secure, sovereign AI platforms for regulated industries, from GPU inference to agent controls.',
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="alternate" type="application/rss+xml" title="Jude Oyovbaire: writing" href="/feed.xml" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased min-h-screen bg-white dark:bg-gray-900 flex flex-col selection:bg-blue-100 dark:selection:bg-blue-900`}>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <div className="fixed inset-0 -z-10 h-full w-full bg-white dark:bg-gray-950 [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)] dark:[background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] opacity-20"></div>
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}