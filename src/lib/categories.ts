export type CISSPDomain =
  | 'security-and-risk-management'
  | 'asset-security'
  | 'security-architecture-and-engineering'
  | 'communication-and-network-security'
  | 'identity-and-access-management'
  | 'security-assessment-and-testing'
  | 'security-operations'
  | 'software-development-security'

export const CISSP_DOMAINS: { slug: CISSPDomain; colorKey: string }[] = [
  { slug: 'security-and-risk-management',          colorKey: 'risk'     },
  { slug: 'asset-security',                         colorKey: 'asset'    },
  { slug: 'security-architecture-and-engineering',  colorKey: 'arch'     },
  { slug: 'communication-and-network-security',     colorKey: 'network'  },
  { slug: 'identity-and-access-management',         colorKey: 'iam'      },
  { slug: 'security-assessment-and-testing',        colorKey: 'testing'  },
  { slug: 'security-operations',                    colorKey: 'ops'      },
  { slug: 'software-development-security',          colorKey: 'software' },
]

export const DOMAIN_COLOR: Record<string, string> = {
  risk:     '#E05252',
  asset:    '#E09A52',
  arch:     '#7B61FF',
  network:  '#2563EB',
  iam:      '#DB2777',
  testing:  '#059669',
  ops:      '#D97706',
  software: '#0891B2',
}
