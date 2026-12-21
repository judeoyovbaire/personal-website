import Link from 'next/link'

// The two pillars of the positioning. Every row links to something a reader
// can inspect; what has no evidence yet is said in `note`, not implied.
const pillars = [
  {
    number: '01',
    title: 'Secure and sovereign agent platforms',
    body: 'The controls around AI in a regulated company: who and what may call a model, where the data stays, what policy admits, and what the audit trail shows.',
    proof: [
      {
        kind: 'Work',
        title: 'Production LLM gateway in healthcare',
        detail: 'EU-resident model endpoints, cross-provider fallback, and scoped per-service keys and budgets.',
        href: '/work#matching-api-healthcare',
      },
      {
        kind: 'Lab',
        title: 'Signed images and verified model weights',
        detail: 'cosign and Kyverno at admission; S3-staged weights checked against a pinned manifest, proven on CPU pods so far.',
        href: '/lab#gpu-inference-platform-eks',
      },
      {
        kind: 'Post',
        title: 'Cost attribution for AI agents',
        detail: 'Why tool-call-level FinOps is the missing layer.',
        href: '/blog/cost-attribution-ai-agents-finops',
      },
    ],
    note: 'Agent identity and isolation are in progress; nothing is published yet.',
  },
  {
    number: '02',
    title: 'Inference platforms',
    body: 'Self-hosted LLM serving on Kubernetes GPUs: vLLM, autoscaling, cost per token and the model supply chain, measured before it is claimed.',
    proof: [
      {
        kind: 'Lab',
        title: 'vLLM benchmarks on a spot A10G',
        detail: 'A 7B model in 4-bit AWQ at 310 output tokens/s against 114 for bf16: $0.65 against $1.76 per million output tokens.',
        href: '/lab#gpu-inference-platform-eks',
      },
      {
        kind: 'Post',
        title: 'The LimitRange that requested a GPU for every pod',
        detail: 'The root cause, why GitOps could not see it, and a two-minute repro on kind.',
        href: '/blog/kubernetes-limitrange-gpu-injection',
      },
      {
        kind: 'Work',
        title: 'Queue-driven autoscaling for batch LLM work',
        detail: 'KEDA on queue depth with a dedicated Karpenter node pool, in production.',
        href: '/work#matching-api-healthcare',
      },
    ],
  },
] as const

export function Pillars() {
  return (
    <section aria-labelledby="pillars" className="border-t border-gray-200 dark:border-gray-800 pt-10 mb-16">
      <h2 id="pillars" className="sr-only">
        What I work on
      </h2>
      <div className="grid md:grid-cols-2 gap-x-14 gap-y-12">
        {pillars.map((pillar) => (
          <div key={pillar.number}>
            <p className="font-mono text-xs text-accent-700 dark:text-accent-400 mb-3" aria-hidden="true">
              {pillar.number}
            </p>
            <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight font-medium tracking-tight text-gray-900 dark:text-white mb-3">
              {pillar.title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{pillar.body}</p>
            <ul className="border-t border-gray-200 dark:border-gray-800">
              {pillar.proof.map((item) => (
                <li key={item.title} className="border-b border-gray-200 dark:border-gray-800">
                  <Link href={item.href} className="group flex gap-4 py-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 w-10 shrink-0 pt-1">
                      {item.kind}
                    </span>
                    <span>
                      <span className="block font-medium text-gray-900 dark:text-white group-hover:text-accent-700 dark:group-hover:text-accent-400 transition-colors">
                        {item.title}
                      </span>
                      <span className="block text-sm text-gray-600 dark:text-gray-400 mt-1">{item.detail}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {'note' in pillar && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">{pillar.note}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
