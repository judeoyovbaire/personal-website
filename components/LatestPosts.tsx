import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { posts } from '@/data/posts'
import { formatDate } from '@/components/formatDate'

export function LatestPosts() {
  const latest = posts
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
    .slice(0, 4)
  return (
    <section aria-labelledby="latest-writing" className="mb-12">
      <div className="flex items-baseline justify-between mb-4">
        <h2 id="latest-writing" className="text-2xl text-gray-900 dark:text-white">
          Latest writing
        </h2>
        <Link href="/blog" className="inline-flex items-center gap-1 font-mono text-xs text-gray-600 dark:text-gray-400 hover:text-accent-700 dark:hover:text-accent-400">
          All posts <ArrowRight size={12} aria-hidden="true" />
        </Link>
      </div>
      <ul className="border-t border-gray-200 dark:border-gray-800">
        {latest.map((post) => (
          <li key={post.slug} className="border-b border-gray-200 dark:border-gray-800">
            <Link href={`/blog/${post.slug}`} className="group grid sm:grid-cols-[7.5rem_1fr_auto] gap-x-6 gap-y-1 py-4 items-baseline">
              <time dateTime={post.date} className="font-mono text-xs text-gray-600 dark:text-gray-400">
                {formatDate(post.date)}
              </time>
              <span className="font-medium text-gray-900 dark:text-white group-hover:text-accent-700 dark:group-hover:text-accent-400 transition-colors">
                {post.title}
              </span>
              <span className="hidden sm:block font-mono text-xs text-gray-600 dark:text-gray-400">
                {post.category} · {post.readTime.replace(' read', '')}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
