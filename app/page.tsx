import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { Pillars } from '@/components/Pillars'
import { LatestPosts } from '@/components/LatestPosts'
import { PersonJsonLd } from '@/components/JsonLd'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Navigation />
      <main id="content" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Hero />
        <Pillars />
        <LatestPosts />
      </main>
    </>
  )
}
