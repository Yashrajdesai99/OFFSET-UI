export type RecordKind = 'installable-component' | 'design-reference'

export type InstallableBucket = 'components' | 'blocks' | 'animations'

export type VerificationStatus = 'Verified' | 'Needs Testing' | 'Reference Only' | 'Unavailable'

export type DistributionMethod =
  | 'shadcn-registry'
  | 'private-shadcn-registry'
  | 'github-repo'
  | 'npm-package'
  | 'official-docs'
  | 'manual-import'
  | 'design-gallery'

export interface SourceRecord {
  id: string
  name: string
  website: string
  recordKind: RecordKind | 'hybrid'
  distributionMethod: DistributionMethod
  registryUrl?: string
  githubRepo?: string
  npmPackage?: string
  authRequired: boolean
  authEnvVar?: string
  license: string
  redistributionAllowed: boolean
  notes: string
}

export interface OriginalFileDigest {
  relativePath: string
  targetPath: string
  type: string
  sha256: string
  bytes: number
}

export interface InstallableComponentRecord {
  recordKind: 'installable-component'
  bucket: InstallableBucket
  id: string
  slug: string
  name: string
  category: string
  sourceId: string
  sourceWebsite: string
  author: string
  sourceUrl: string
  distributionMethod: Exclude<DistributionMethod, 'design-gallery'>
  installCommand: string
  framework: 'React' | 'Next.js / React' | 'Vanilla JS/CSS' | 'Framework-Agnostic'
  dependencies: string[]
  registryDependencies: string[]
  animationLibrary: string
  interactionDetails: string
  license: string
  originalFiles: OriginalFileDigest[]
  previewAvailable: boolean
  verificationStatus: Exclude<VerificationStatus, 'Reference Only'>
  description: string
  importedAt: string
}

export interface DesignReferenceRecord {
  recordKind: 'design-reference'
  id: string
  slug: string
  name: string
  category: string
  sourceId: string
  sourceWebsite: string
  author: string
  referenceUrl: string
  externalDemoUrl?: string
  designDescription: string
  screenshotOrPreviewNote: string
  license: string
  attribution: string
  verificationStatus: 'Reference Only'
  recordedAt: string
}
