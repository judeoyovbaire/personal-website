import { OG_SIZE, renderOgImage } from '@/components/ogImage'

export const alt = 'Jude Oyovbaire: Secure, sovereign AI platforms for regulated industries'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return renderOgImage({
    eyebrow: 'judaire.io',
    title: 'Secure, sovereign AI platforms, from GPU inference to agent controls',
    footer: 'Regulated industries · vLLM · Kubernetes',
  })
}
