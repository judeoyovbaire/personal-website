import { Server, Database, Brain, Cpu } from 'lucide-react'
import { Github } from '@/components/icons/brand'
import { pillarLabels, type CaseStudy } from '@/data/casestudies'

const pillarIcons = { core: Server, data: Database, ml: Brain, ai: Cpu } as const

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const PillarIcon = pillarIcons[study.pillar]
  return (
    <article
      id={study.id}
      className="scroll-mt-24 rounded-md border border-gray-200 dark:border-gray-700 p-6"
    >
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-xs uppercase tracking-wider border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300">
          <PillarIcon size={12} aria-hidden="true" />
          {pillarLabels[study.pillar]}
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {study.company} · {study.period}
        </span>
      </div>

      <h2 className="text-2xl text-gray-900 dark:text-white mb-3">{study.title}</h2>

      <section className="mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">Context</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{study.context.description}</p>
      </section>

      <section className="mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">Problem</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{study.problem}</p>
      </section>

      <section className="mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">Approach</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{study.approach.description}</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {study.approach.decisions.map((decision) => (
            <div key={decision.area} className="text-xs bg-gray-950/[0.03] dark:bg-white/[0.04] p-3 rounded-lg">
              <div className="font-medium text-gray-800 dark:text-gray-200 mb-1">{decision.area}</div>
              <div className="text-gray-600 dark:text-gray-400 mb-2">{decision.detail}</div>
              <div className="text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                <span className="font-medium">Over:</span> {decision.alternative}
                <br />
                <span className="font-medium">Why:</span> {decision.tradeoff}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">My role</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{study.implementation.myRole}</p>
      </section>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {study.impact.map((item) => (
          <div key={item.metric} className="bg-gray-950/[0.03] dark:bg-white/[0.04] p-3 rounded-lg text-center">
            <dt className="text-xs text-gray-600 dark:text-gray-400 mb-1">{item.metric}</dt>
            <dd className="font-semibold text-gray-900 dark:text-white text-sm">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-2">
        {study.implementation.technologies.map((tech) => (
          <span key={tech} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
            {tech}
          </span>
        ))}
        {study.links && (
          <span className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1">
            {study.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent-700 dark:text-accent-400 hover:underline"
              >
                <Github size={14} aria-hidden="true" />
                {link.label}
              </a>
            ))}
          </span>
        )}
      </div>
    </article>
  )
}
