// Key skills shown as a strip on the home page.

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Identity Governance (IGA)",
    skills: [
      "SailPoint Identity Security Cloud",
      "SailPoint IdentityNow",
      "Okta Identity Governance",
      "Entra ID Governance",
      "Access certification campaigns",
      "Access request & approval",
      "Roles & access profiles",
      "Entitlement modelling",
      "Joiner–mover–leaver",
      "Transforms & aggregation",
      "Search API · workflows · forms",
    ],
  },
  {
    title: "Access Management",
    skills: [
      "Okta (Classic + Identity Engine)",
      "Authentication policy",
      "Device assurance",
      "Adaptive MFA",
      "Okta Lifecycle Management",
      "Okta Workflows",
      "Microsoft Entra ID",
      "Conditional Access",
      "Tenant-to-tenant migration",
      "SAML 2.0 · OIDC · OAuth 2.0",
      "SCIM 2.0 (incl. custom connectors)",
    ],
  },
  {
    title: "Privileged Access",
    skills: [
      "HashiCorp Vault",
      "Okta Privileged Access",
      "Entra Privileged Identity Management",
      "Endpoint privilege elevation",
      "Break-glass design",
      "Privileged account onboarding",
      "RBAC design",
    ],
  },
  {
    title: "Governance, Endpoint & Automation",
    skills: [
      "SOX ITGC",
      "SOC 2 Type II",
      "FedRAMP",
      "NIST · ISO alignment",
      "Jamf · Intune · simpleMDM",
      "SCEP",
      "CrowdStrike Falcon",
      "Microsoft Defender (EDR/XDR)",
      "SIEM integration",
      "Python · Bash · Terraform",
    ],
  },
];

export const valueProps = [
  {
    headline: "Architect who builds",
    detail:
      "I design the governance capability and then deliver it — from capability assessment and target-state design through to connector engineering, certification design and lifecycle automation. The roadmaps I write are ones I know can be delivered, because I've built them.",
  },
  {
    headline: "Governance at scale",
    detail:
      "IGA across estates from 3,000 to 30,000+ identities: access models, entitlement structure, risk-tiered certification campaigns, JML automation and correlation logic for federated, multi-brand environments running multiple Okta tenants against a central hub.",
  },
  {
    headline: "Regulated environments",
    detail:
      "Delivery inside SOX ITGC, SOC 2 Type II and FedRAMP scope — UK critical national infrastructure, the Lloyd's of London insurance market, US federally accredited health data and NYSE-listed gaming, including gambling-commission regulatory scope across jurisdictions.",
  },
  {
    headline: "Privileged access",
    detail:
      "Removing standing privilege without stopping delivery: time-bound, requestable and auditable elevation via HashiCorp Vault, Okta Privileged Access and Entra PIM, with break-glass procedures and vaulted privileged accounts.",
  },
];
