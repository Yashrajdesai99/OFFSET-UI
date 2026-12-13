import type { LicensePolicyStatus } from './types.ts'

export interface SourcePolicy {
  domain: string
  defaultLicense: string
  policyStatus: LicensePolicyStatus
  allowAutomatedCodeIngestion: boolean
  notes: string
}

/**
 * Policy table aligned with SOURCE_INVENTORY.md.
 * Blocks unauthorized scraping of commercial/paywalled/reference-only websites
 * and ensures restricted source-available licenses are never mirrored automatically.
 */
export const SOURCE_POLICY_TABLE: Record<string, SourcePolicy> = {
  'kokonutui.com': {
    domain: 'kokonutui.com',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed public shadcn registry (kokonut-labs/kokonutui).',
  },
  'smoothui.dev': {
    domain: 'smoothui.dev',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed public shadcn registry (educlopez/smoothui).',
  },
  'cult-ui.com': {
    domain: 'cult-ui.com',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed free core components (nolly-studio/cult-ui).',
  },
  'animata.design': {
    domain: 'animata.design',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed public registry (codse/animata).',
  },
  'coss.com': {
    domain: 'coss.com',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT applies strictly to apps/ui/ in cosscom/coss (root repo is AGPLv3).',
  },
  'bundui.io': {
    domain: 'bundui.io',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT applies to bundui/components.',
  },
  'uselayouts.com': {
    domain: 'uselayouts.com',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed repository (iurvish/uselayouts).',
  },
  'systaliko-ui.vercel.app': {
    domain: 'systaliko-ui.vercel.app',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed repository (YoucefBnm/Systaliko-UI).',
  },
  'ovioui.vercel.app': {
    domain: 'ovioui.vercel.app',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed repository (JanaSundar/ovio).',
  },
  'svgl.app': {
    domain: 'svgl.app',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT codebase (pheralb/svgl); brand logos remain property of owners.',
  },
  'eldoraui.site': {
    domain: 'eldoraui.site',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed public shadcn registry (karthikmudunuri/eldoraui).',
  },
  'beam.jakubantalik.com': {
    domain: 'beam.jakubantalik.com',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed UI component package (Jakubantalik/Libraries.dev).',
  },
  'orbs.jakubantalik.com': {
    domain: 'orbs.jakubantalik.com',
    defaultLicense: 'MIT',
    policyStatus: 'permitted-mit',
    allowAutomatedCodeIngestion: true,
    notes: 'MIT-licensed UI component package (Jakubantalik/Libraries.dev).',
  },
  'breezeui.com': {
    domain: 'breezeui.com',
    defaultLicense: 'Proprietary Commercial',
    policyStatus: 'commercial-gated',
    allowAutomatedCodeIngestion: false,
    notes: 'Paid per-seat commercial registry; Reference Only without user license.',
  },
  'mobbin.com': {
    domain: 'mobbin.com',
    defaultLicense: 'Proprietary Design Archive',
    policyStatus: 'reference-only',
    allowAutomatedCodeIngestion: false,
    notes: 'Design screenshot/flow archive; no component source code.',
  },
  'bestsaaswebdesigns.com': {
    domain: 'bestsaaswebdesigns.com',
    defaultLicense: 'Proprietary Design Directory',
    policyStatus: 'reference-only',
    allowAutomatedCodeIngestion: false,
    notes: 'SaaS website inspiration directory; Reference Only.',
  },
  'animate-ui.com': {
    domain: 'animate-ui.com',
    defaultLicense: 'MIT + Commons Clause',
    policyStatus: 'source-available-restricted',
    allowAutomatedCodeIngestion: false,
    notes: 'Commons Clause restricts kit/bundle redistribution; link or require manual authorization.',
  },
  'reactdrops.dev': {
    domain: 'reactdrops.dev',
    defaultLicense: 'ReactDrops Component License 1.0',
    policyStatus: 'source-available-restricted',
    allowAutomatedCodeIngestion: false,
    notes: 'Explicitly prohibits redistributing in code registries; Reference Only.',
  },
  'canvasui.dev': {
    domain: 'canvasui.dev',
    defaultLicense: 'MIT + Commons Clause v1.0',
    policyStatus: 'source-available-restricted',
    allowAutomatedCodeIngestion: false,
    notes: 'Commons Clause prohibits component redistribution; Reference Only.',
  },
  'transitions.dev': {
    domain: 'transitions.dev',
    defaultLicense: 'Custom Transitions.dev License',
    policyStatus: 'source-available-restricted',
    allowAutomatedCodeIngestion: false,
    notes: 'Prohibits redistributing library components; Reference Only.',
  },
  'hover.dev': {
    domain: 'hover.dev',
    defaultLicense: 'Commercial / Proprietary Pro',
    policyStatus: 'commercial-gated',
    allowAutomatedCodeIngestion: false,
    notes: 'Commercial Pro tier & restricted redistribution; Reference Only unless authorized.',
  },
  'skiper-ui.com': {
    domain: 'skiper-ui.com',
    defaultLicense: 'Commercial Free/Pro Registry',
    policyStatus: 'commercial-gated',
    allowAutomatedCodeIngestion: false,
    notes: 'Pro components require SKIPER_LICENSE_KEY; never bypass auth.',
  },
  'reactbits.dev': {
    domain: 'reactbits.dev',
    defaultLicense: 'MIT + Commons Clause v1.0',
    policyStatus: 'source-available-restricted',
    allowAutomatedCodeIngestion: false,
    notes: 'Free for end apps, but Commons Clause prohibits redistributing raw components in a competing UI library.',
  },
  'pro.reactbits.dev': {
    domain: 'pro.reactbits.dev',
    defaultLicense: 'Commercial Pro License',
    policyStatus: 'commercial-gated',
    allowAutomatedCodeIngestion: false,
    notes: 'Paid Pro registry & templates; Reference Only without user commercial license.',
  },
}

export function classifyLicense(licenseText: string): LicensePolicyStatus {
  const norm = licenseText.trim().toLowerCase()
  if (!norm || norm === 'unknown' || norm === 'unverified') return 'unverified'
  if (norm.includes('commons clause') || norm.includes('polyform') || norm.includes('reactdrops')) {
    return 'source-available-restricted'
  }
  if (norm.includes('proprietary') || norm.includes('commercial')) {
    return 'commercial-gated'
  }
  if (norm.includes('reference')) return 'reference-only'
  if (norm === 'mit' || norm.includes('mit license')) return 'permitted-mit'
  if (norm.includes('apache-2.0') || norm.includes('apache 2.0')) return 'permitted-apache'
  if (norm === 'isc' || norm.includes('bsd')) return 'permitted-isc-bsd'
  return 'unverified'
}

export function extractDomain(urlOrDomain: string): string {
  try {
    const parsed = new URL(urlOrDomain.startsWith('http') ? urlOrDomain : `https://${urlOrDomain}`)
    return parsed.hostname.replace(/^www\./, '').toLowerCase()
  } catch {
    return urlOrDomain.replace(/^www\./, '').toLowerCase()
  }
}

export function checkSourceIngestionPermission(options: {
  sourceWebsite: string
  license?: string
  isManualAuthorized?: boolean
  repoPath?: string
}): { allowed: boolean; policyStatus: LicensePolicyStatus; resolvedLicense: string; reason: string } {
  const domain = extractDomain(options.sourceWebsite)
  const policy = SOURCE_POLICY_TABLE[domain]
  const explicitLicense =
    options.license && options.license.toLowerCase() !== 'unverified' ? options.license : undefined
  const resolvedLicense = explicitLicense ?? policy?.defaultLicense ?? 'Unverified'

  // Special path restriction for cosscom/coss: only apps/ui/ is MIT
  if (domain === 'coss.com' && options.repoPath && !options.repoPath.replace(/\\/g, '/').startsWith('apps/ui')) {
    return {
      allowed: false,
      policyStatus: 'source-available-restricted',
      resolvedLicense: 'AGPL-3.0',
      reason: 'cosscom/coss root monorepo is AGPLv3; only apps/ui/ is MIT-licensed.',
    }
  }

  if (options.isManualAuthorized) {
    const status = classifyLicense(resolvedLicense)
    return {
      allowed: true,
      policyStatus: status,
      resolvedLicense,
      reason: 'Authorized manual import explicitly supplied by user.',
    }
  }

  if (policy && !policy.allowAutomatedCodeIngestion) {
    return {
      allowed: false,
      policyStatus: policy.policyStatus,
      resolvedLicense,
      reason: policy.notes,
    }
  }

  const detectedStatus = classifyLicense(resolvedLicense)
  const isPermissive =
    detectedStatus === 'permitted-mit' ||
    detectedStatus === 'permitted-apache' ||
    detectedStatus === 'permitted-isc-bsd'

  if (!isPermissive) {
    return {
      allowed: false,
      policyStatus: detectedStatus,
      resolvedLicense,
      reason: `License "${resolvedLicense}" is not verified permissive (MIT/Apache/ISC/BSD).`,
    }
  }

  return {
    allowed: true,
    policyStatus: detectedStatus,
    resolvedLicense,
    reason: 'Verified permissive license.',
  }
}
