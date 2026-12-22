export interface Certification {
  name: string
  fullName: string
  issuer: string
  /** Month the certification lapsed; absent means it is current. */
  expired?: string
}

export const certifications: Certification[] = [
  { name: 'Azure AZ-900', fullName: 'Microsoft Certified Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'GitOps', fullName: 'Codefresh GitOps Certified Fundamentals', issuer: 'Codefresh' },
  { name: 'GitOps Scale', fullName: 'Codefresh GitOps Certified Scale', issuer: 'Codefresh' },
  { name: 'KCSA', fullName: 'Kubernetes & Cloud Native Security Associate', issuer: 'CNCF', expired: 'May 2026' },
  { name: 'Terraform', fullName: 'HashiCorp Certified Terraform Associate', issuer: 'HashiCorp', expired: 'Apr 2026' },
  { name: 'KCNA', fullName: 'Kubernetes & Cloud Native Associate', issuer: 'CNCF', expired: 'Jun 2025' },
  { name: 'CKAD', fullName: 'Certified Kubernetes Application Developer', issuer: 'CNCF', expired: 'Mar 2024' },
  { name: 'CKA', fullName: 'Certified Kubernetes Administrator', issuer: 'CNCF', expired: 'Feb 2024' },
]
