import { Mail } from 'lucide-react'
import { CV_PATH } from '@/components/siteLinks'

const textLink =
  'font-medium text-gray-900 dark:text-white underline decoration-gray-400 dark:decoration-gray-600 underline-offset-4 hover:decoration-accent-600 dark:hover:decoration-accent-400 transition-colors'

export function Hero() {
  return (
    <section className="fade-in-up pt-6 md:pt-14 pb-14 md:pb-20">
      <p className="font-mono text-xs uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-6">
        Jude Oyovbaire · Amsterdam
      </p>

      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-gray-900 dark:text-white max-w-4xl mb-8">
        I design and secure sovereign AI platforms, from GPU inference to agent controls,{' '}
        <span className="text-accent-700 dark:text-accent-400">for regulated industries.</span>
      </h1>

      <p className="text-lg md:text-xl leading-relaxed text-gray-700 dark:text-gray-300 max-w-2xl mb-4">
        I lead the infrastructure team at myTomorrows, a regulated healthcare company, where I own
        the production LLM gateway. On my own time I measure self-hosted LLM serving on real GPUs
        and publish the numbers with their method.
      </p>

      <p className="font-mono text-xs text-gray-600 dark:text-gray-400 mb-10">
        10+ years in healthcare, defence intelligence, eCommerce and fintech
      </p>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href="mailto:judeoyovbaire@gmail.com"
          className="px-5 py-2.5 bg-accent-700 text-white rounded-md font-semibold hover:bg-accent-800 transition-colors inline-flex items-center gap-2"
        >
          <Mail size={18} aria-hidden="true" />
          Get in touch
        </a>
        <a href={CV_PATH} download className={textLink}>
          CV (PDF)
        </a>
        <a href="https://www.linkedin.com/in/judeoyovbaire/" target="_blank" rel="noopener noreferrer" className={textLink}>
          LinkedIn
        </a>
        <a href="https://github.com/judeoyovbaire" target="_blank" rel="noopener noreferrer" className={textLink}>
          GitHub
        </a>
      </div>
    </section>
  )
}
