export type VerificationStatus =
  | 'Verified'
  | 'Needs Testing'
  | 'Reference Only'
  | 'Unavailable'

export type LicensePolicyStatus =
  | 'permitted-mit'
  | 'permitted-apache'
  | 'permitted-isc-bsd'
  | 'source-available-restricted'
  | 'commercial-gated'
  | 'reference-only'
  | 'unverified'

export type IngestionType =
  | 'shadcn-registry'
  | 'github-repo'
  | 'npm-package'
  | 'official-docs'
  | 'manual-import'
  | 'reference-only'

export interface IngestedFileRecord {
  relativePath: string
  targetPath: string
  type: string
  sha256: string
  bytes: number
}

export interface RawComponentPayload {
  sourceSlug: string
  slug: string
  name: string
  category?: string
  sourceWebsite: string
  author?: string
  sourceUrl: string
  ingestionType: IngestionType
  installReference: string
  framework?: 'React' | 'Next.js / React' | 'Vanilla JS / CSS' | 'SVG' | 'Framework-Agnostic'
  dependencies?: string[]
  registryDependencies?: string[]
  animationLibrary?: string
  interactionDetails?: string
  license: string
  description?: string
  files: Array<{
    relativePath: string
    targetPath?: string
    type?: string
    content: string
  }>
}

export interface IngestedComponentRecord {
  id: string
  slug: string
  name: string
  category: string
  sourceWebsite: string
  sourceSlug: string
  author: string
  sourceUrl: string
  ingestionType: IngestionType
  installReference: string
  framework: 'React' | 'Next.js / React' | 'Vanilla JS / CSS' | 'SVG' | 'Framework-Agnostic'
  dependencies: string[]
  registryDependencies: string[]
  animationLibrary: string
  interactionDetails: string
  license: string
  licenseStatus: LicensePolicyStatus
  previewAvailable: boolean
  verificationStatus: VerificationStatus
  description: string
  originalFiles: IngestedFileRecord[]
  ingestedAt: string
}

export interface AdapterResult {
  sourceSlug: string
  ingested: IngestedComponentRecord[]
  skipped: Array<{
    slug: string
    reason: string
    status: VerificationStatus
  }>
}
