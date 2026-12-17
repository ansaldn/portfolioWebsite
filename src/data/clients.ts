// Full engagement history. The site deliberately keeps every engagement in
// detail; the CV is tailored per application. Roles marked `earlier` (pre-IAM
// IT support) render in a compact "Earlier roles" list on the Clients page.

export type ClientSector =
  | "Gaming"
  | "Industry"
  | "EdTech"
  | "FinTech"
  | "Healthcare"
  | "Retail"
  | "SaaS"
  | "Consumer";

export interface ProjectGroup {
  title: string;
  bullets: string[];
}

export interface Client {
  slug: string;
  company: string;
  role: string;
  start: string;            // human readable, e.g. "Apr 2025"
  end: string;              // "Present" or "Apr 2026"
  location: string;
  sector: ClientSector;
  /** One-sentence elevator pitch shown on the home carousel and at the top of the card. */
  headline: string;
  /** Highest-impact outcomes — these are the bullets to lead with. */
  highlights: string[];
  /** Tools / platforms used. Surfaced as tags. */
  stack: string[];
  /** Grouped detail bullets shown when the card is expanded. */
  projects: ProjectGroup[];
  /** Optional pinned ribbon (e.g. "M&A", "FedRAMP", "Okta SME"). */
  ribbons?: string[];
  /**
   * Optional path to a logo file in /public/logos/, e.g. "/logos/epic-games.svg".
   * If absent, the logo wall shows the company name as text instead.
   * See /public/logos/README.md for guidance on sourcing brand-safe SVGs.
   */
  logo?: string;
  /**
   * How the logo is flattened to one colour on the logo wall. "silhouette"
   * (default) suits single-colour wordmarks; "grayscale" keeps internal
   * detail for logos that are a filled shape with knocked-out text.
   */
  logoStyle?: "silhouette" | "grayscale";
  /** Pre-IAM IT support roles, shown compactly under "Earlier roles". */
  earlier?: boolean;
}

export const clients: Client[] = [
  {
    slug: "confidential-iga",
    company: "Confidential engagement",
    role: "Identity Governance Architect, SailPoint ISC Programme (Contract)",
    start: "Jun 2026",
    end: "Present",
    location: "London, UK",
    sector: "Gaming",
    headline:
      "Governance architecture for a multi-brand gaming group's SailPoint Identity Security Cloud programme, covering approximately 30,000 identities. Client name withheld until the engagement concludes.",
    highlights: [
      "Own the IGA architecture for a federated estate of ~30,000 identities across multiple brands",
      "Designing the Workday cutover to authoritative source, with correlation logic to prevent duplicate identities at go-live",
      "Operating within SOX ITGC and gambling-commission regulatory scope across multiple jurisdictions",
    ],
    stack: [
      "SailPoint Identity Security Cloud",
      "Okta",
      "Workday",
      "SCIM 2.0",
      "JML automation",
      "SOX ITGC",
    ],
    ribbons: ["Confidential", "IGA Architecture", "30,000+ identities"],
    projects: [
      {
        title: "Governance architecture",
        bullets: [
          "Own the governance architecture for a SailPoint Identity Security Cloud deployment spanning multiple brands, each running its own Okta tenant against a central hub",
          "Designing the Workday cutover to authoritative source, including identity profile precedence and correlation logic",
          "Assessed the inherited role model and identified direct role-to-entitlement binding as material governance debt, because it removes the abstraction layer certification and audit depend on at scale",
        ],
      },
      {
        title: "Lifecycle & connector engineering",
        bullets: [
          "Built joiner–mover–leaver and deprovisioning automation, including a distinct correlation model for privileged administrative accounts on a separate source",
          "Engineered SCIM 2.0 provisioning to a supplier platform and isolated a connector conformance defect through controlled testing (PUT rather than PATCH on group membership, caused by absent discovery endpoints), then evidenced it to both vendors and drove remediation",
        ],
      },
      {
        title: "Detection & assurance",
        bullets: [
          "Established detection for access granted outside governance using native change-detection triggers with alerting, which surfaced a third-party tool provisioning directly and bypassing the approval path",
          "Delivering within SOX ITGC and gambling-commission regulatory scope across multiple jurisdictions",
        ],
      },
    ],
  },

  {
    slug: "epic-games",
    company: "Epic Games",
    role: "IAM Engineer, Identity Governance and Privileged Access (Contract)",
    start: "Apr 2025",
    end: "Apr 2026",
    location: "USA (Remote, UK)",
    sector: "Gaming",
    headline:
      "Governance and lifecycle automation across SailPoint IdentityNow and Okta for a global games business, including the developer privilege-elevation programme that removed standing local admin.",
    highlights: [
      "Designed and built the IdentityNow access model end to end: roles, access profiles, entitlements, request catalogue and segments",
      "Led the developer endpoint privilege-elevation programme, replacing standing local admin with time-bound, auditable elevation",
      "Ran risk-tiered access certification campaigns; audit-facing populations sustained 90%+ reviewer completion",
    ],
    stack: [
      "SailPoint IdentityNow",
      "Okta",
      "Okta Privileged Access",
      "Entra PIM",
      "HashiCorp Vault",
      "Jamf",
      "SCIM",
    ],
    ribbons: ["IGA", "Privileged Access"],
    logo: "/logos/epic-games.svg",
    logoStyle: "grayscale",
    projects: [
      {
        title: "Identity governance",
        bullets: [
          "Designed and built the IdentityNow access model end to end: roles, access profiles, entitlement structure, access request catalogue, and segments to scope catalogue visibility by population",
          "Built custom SCIM integrations and account correlation logic to bring non-standard applications under governance",
          "Ran a portfolio of recurring access certification campaigns on a risk-tiered basis; used comparative campaign performance to argue for retiring low-value campaigns rather than accepting 30–50% completion as the norm",
        ],
      },
      {
        title: "Privileged access",
        bullets: [
          "Led the developer endpoint privilege-elevation programme: on-demand, time-bound local admin for macOS replacing permanent rights",
          "Configured Okta Privileged Access and Entra PIM for elevated application role requests",
          "Designed and documented break-glass procedures and onboarded privileged accounts into vaulted management",
        ],
      },
      {
        title: "Access management & operations",
        bullets: [
          "Migrated business applications onto SSO",
          "Held final escalation for complex identity incidents, sustaining 90%+ SLA adherence",
          "Operated within a distributed IAM function across US and EMEA time zones",
        ],
      },
    ],
  },

  {
    slug: "on-running",
    company: "On",
    role: "IAM & Security Engineer (Contract)",
    start: "Jan 2026",
    end: "Apr 2026",
    location: "Zurich, CH (Remote, UK)",
    sector: "Retail",
    headline:
      "IAM, endpoint and governance delivery for On, including an Okta Adaptive MFA rollout and Okta Verify deployment across the macOS and Windows fleet.",
    highlights: [
      "Rolled out Okta Adaptive MFA across the workforce",
      "Deployed Okta Verify to company devices on both macOS and Windows",
      "Delivered across identity, endpoint/EDR and compliance workstreams",
    ],
    stack: ["Okta", "Okta Adaptive MFA", "Okta Verify", "MFA", "EDR", "MDM", "GRC"],
    ribbons: ["Okta SME", "Adaptive MFA"],
    logo: "/logos/on-running.svg",
    projects: [
      {
        title: "Identity & MFA",
        bullets: [
          "Rolled out Okta Adaptive MFA across the workforce",
          "Deployed Okta Verify to company devices on both macOS and Windows",
          "Supported wider IAM / identity workstreams",
        ],
      },
      {
        title: "Endpoint & governance",
        bullets: [
          "Contributed to endpoint / EDR and device-management workstreams",
          "Supported compliance and governance controls",
        ],
      },
    ],
  },

  {
    slug: "miro",
    company: "Miro",
    role: "IAM Engineer (Contract)",
    start: "Jul 2024",
    end: "Nov 2024",
    location: "Remote, UK",
    sector: "SaaS",
    headline:
      "Identity & access management engineering for Miro, the visual-collaboration platform.",
    highlights: [
      "Delivered IAM / identity engineering across the workforce identity stack",
    ],
    stack: ["IAM", "SSO", "MFA", "SCIM", "Identity governance"],
    ribbons: ["IAM"],
    logo: "/logos/miro.svg",
    logoStyle: "grayscale",
    projects: [
      {
        title: "Identity & access",
        bullets: [
          "Delivered IAM / identity engineering across the workforce identity stack",
        ],
      },
    ],
  },

  {
    slug: "traxent",
    company: "Traxent",
    role: "CIAM Engineer (Contract)",
    start: "2025",
    end: "2025",
    location: "Remote, UK",
    sector: "SaaS",
    headline:
      "Built and integrated the customer identity layer (Auth0) for Traxent, a SaaS trading-education platform.",
    highlights: [
      "Stood up customer sign-up, sign-in and MFA on Auth0 from scratch",
      "Implemented branded Auth0 Universal Login for the platform's end users",
      "Configured secure, standards-based authentication (OIDC / OAuth 2.0)",
    ],
    stack: ["Auth0", "CIAM", "OIDC", "OAuth 2.0", "MFA", "Universal Login"],
    ribbons: ["CIAM", "Auth0"],
    projects: [
      {
        title: "Customer identity build",
        bullets: [
          "Created and connected an Auth0 tenant to the platform for end-user authentication",
          "Implemented sign-up, sign-in and MFA with branded Universal Login",
          "Applied secure session handling and a standards-based token pattern for the app",
        ],
      },
    ],
  },

  {
    slug: "hitachi-rail",
    company: "Hitachi Rail",
    role: "Okta Deployment Lead / Application Security Specialist (Contract)",
    start: "Apr 2025",
    end: "Dec 2025",
    location: "Europe (Remote, UK)",
    sector: "Industry",
    headline:
      "Identity lead across two M&A integrations for a rail business operating within UK critical national infrastructure: a construction acquisition and a defence acquisition.",
    highlights: [
      "Okta SME for the global rollout across multiple regions and time zones",
      "Owned the assessment and approval gate for acquired applications: integrate, compensate, or retire",
      "Drove application rationalisation across the merged estate, eliminating duplicate tooling and licence cost",
    ],
    stack: ["Okta", "Okta Identity Governance (OIG)", "SSO", "M&A Integration", "Vendor Mgmt"],
    ribbons: ["M&A", "Okta SME", "Critical national infrastructure"],
    logo: "/logos/hitachi-rail.svg",
    projects: [
      {
        title: "M&A assessment & approval gate",
        bullets: [
          "Owned the assessment and approval gate for acquired applications: ran cyber and risk assessment across SaaS and on-premise estates as part of due diligence",
          "Determined what could be integrated, what required compensating control, and what should be retired",
          "Managed vendor engagement and technical review through to delivery against project timelines and security requirements",
        ],
      },
      {
        title: "Okta rollout & governance",
        bullets: [
          "Okta subject matter expert for the global rollout, spanning multiple regions and time zones",
          "Used Okta Identity Governance to bring applications lacking native cloud authentication under access control and visibility",
          "Defined and managed the Okta role and permission model",
          "Authored global support documentation across 1st, 2nd and 3rd line while acting as final escalation point",
        ],
      },
      {
        title: "Rationalisation",
        bullets: [
          "Drove application rationalisation across the merged estate, eliminating duplicate tooling and the associated licence cost",
        ],
      },
    ],
  },

  {
    slug: "babbel",
    company: "Babbel",
    role: "Cybersecurity Consultant, Identity and Endpoint (Contract)",
    start: "Jul 2024",
    end: "Jun 2025",
    location: "Berlin, DE (Remote, UK)",
    sector: "EdTech",
    headline:
      "Led the Okta Classic → Identity Engine migration and built the device-trust layer beneath it, alongside the endpoint and SIEM programme.",
    highlights: [
      "Migrated the Okta estate to Identity Engine to unlock risk-based authentication policy",
      "Built device trust: dynamic SCEP certificate policy via Jamf feeding Okta Adaptive MFA across macOS and Windows",
      "Extended group-based access control into GCP by synchronising Workspace groups and fronting membership with Okta access request",
    ],
    stack: [
      "Okta (Classic → OIE)",
      "Okta Lifecycle Management",
      "CrowdStrike Falcon EDR",
      "SIEM",
      "MDM",
      "SCEP",
      "Adaptive MFA",
      "RBAC",
    ],
    ribbons: ["Okta SME", "Endpoint Security"],
    logo: "/logos/babbel.svg",
    projects: [
      {
        title: "Identity modernisation & device trust",
        bullets: [
          "Led the Okta Classic to Identity Engine migration, specifically to unlock risk-based authentication policy",
          "Established an RBAC standard across the company using Okta Lifecycle Management",
          "Built the device trust layer: dynamic SCEP certificate policy via Jamf feeding Okta Adaptive MFA across macOS and Windows",
          "Introduced a repeatable pipeline for enterprise application integration into Okta, reducing onboarding effort and inconsistency",
          "Extended group-based access control into Google Cloud Platform by synchronising Google Workspace groups into GCP and fronting membership with Okta access request",
        ],
      },
      {
        title: "Endpoint detection & response",
        bullets: [
          "Deployed CrowdStrike EDR to all endpoints (macOS + Windows) via multiple MDMs",
          "Created custom detection rules and tuned CrowdStrike policies to reduce false positives",
          "Monitored Falcon dashboards and threat graphs for real-time alert triage and incident response",
        ],
      },
      {
        title: "Security operations",
        bullets: [
          "Produced gap analyses across the security tooling estate that set delivery sequencing for the identity and endpoint programme",
          "Onboarded SIEM integrations across Okta, CrowdStrike, Google Workspace and Slack",
        ],
      },
    ],
  },

  {
    slug: "ki-insurance",
    company: "Ki Insurance",
    role: "IAM Engineer, Identity Separation Programme (Contract)",
    start: "Jun 2024",
    end: "Feb 2025",
    location: "London, UK",
    sector: "FinTech",
    headline:
      "Identity workstream lead through a corporate separation in the Lloyd's of London insurance market, delivering a standalone Microsoft Entra ID environment without service interruption.",
    highlights: [
      "Delivered the standalone Entra ID environment for the separated business, without service interruption",
      "Designed the Conditional Access baseline, access package model and PIM configuration for the new tenant",
      "Reported weekly to the CISO on identity posture, in-flight risk and forward roadmap",
    ],
    stack: [
      "Microsoft Entra ID",
      "Entra ID Governance",
      "Conditional Access",
      "Entra PIM",
      "SailPoint IdentityNow",
      "Access packages",
    ],
    ribbons: ["Lloyd's of London", "Tenant separation"],
    logo: "/logos/ki-insurance.svg",
    projects: [
      {
        title: "Tenant separation",
        bullets: [
          "Delivered the identity workstream of a corporate separation, moving users and business-critical applications into a standalone Microsoft Entra ID environment without service interruption",
          "Migrated and onboarded business-critical applications between Entra tenants, working with application owners to hold the security baseline through the move",
        ],
      },
      {
        title: "Governance & privileged access",
        bullets: [
          "Designed and implemented Conditional Access policy for the new tenant",
          "Used Entra ID Governance access packages and PIM to bring privileged and application access under request and review",
          "Built automated provisioning through SailPoint IdentityNow and Entra, reducing manual access administration and cutting authentication-related support volume",
        ],
      },
      {
        title: "Stakeholder & endpoint",
        bullets: [
          "Reported weekly to the CISO on identity posture, in-flight risk and forward roadmap",
          "Supported Microsoft Defender management across a mixed endpoint and operating system estate",
        ],
      },
    ],
  },

  {
    slug: "lifebit",
    company: "Lifebit",
    role: "Risk & Compliance Security Architect, IAM Specialist",
    start: "Nov 2023",
    end: "Apr 2024",
    location: "London, UK",
    sector: "Healthcare",
    headline:
      "Assessed and remediated the identity and device control environment against two external assurance frameworks at once: SOC 2 Type II and FedRAMP.",
    highlights: [
      "Owned SOC 2 Type II policy authoring, control implementation, and audit prep",
      "Implemented FedRAMP baseline controls and continuous monitoring",
      "Stood up automated audit + incident-response programmes across the company",
    ],
    stack: ["SOC 2 Type II", "FedRAMP", "MDM", "EDR", "Windows Defender (macOS)", "GRC"],
    ribbons: ["FedRAMP", "SOC 2 Type II", "Government-ready"],
    logo: "/logos/lifebit.png",
    projects: [
      {
        title: "SOC 2 Type II",
        bullets: [
          "Developed and maintained policies and procedures aligned with SOC 2 Type II requirements",
          "Conducted regular risk assessments to identify vulnerabilities and threats to information security",
          "Created and maintained device and data policies, with EDR tools automated via MDM",
          "Implemented controls to mitigate identified risks and ensure SOC 2 compliance",
          "Monitored and enforced organisation-wide compliance with SOC 2 Type II requirements",
          "Conducted automated audits and reviews to assess adherence to policies and controls",
          "Communicated policies effectively across the organisation",
          "Developed and maintained an incident response plan for security breaches",
          "Coordinated investigation and remediation of incidents under SOC 2 guidelines",
          "Provided training and awareness programmes on SOC 2 compliance requirements",
        ],
      },
      {
        title: "FedRAMP",
        bullets: [
          "Implemented security controls and measures to meet FedRAMP security requirements",
          "Ensured systems and infrastructure comply with FedRAMP baseline security controls",
          "Established processes for continuous monitoring of security controls and system performance",
          "Coordinated enrolment of Windows Defender for macOS to satisfy FedRAMP requirements",
        ],
      },
    ],
  },

  {
    slug: "depop",
    company: "Depop",
    role: "Senior Systems Administrator, Identity & Access (Okta SME)",
    start: "Aug 2022",
    end: "Nov 2023",
    location: "London, UK",
    sector: "Retail",
    headline:
      "Managed identity for 3,000+ global staff and acted as Okta SME across all acquired brands after the Etsy acquisition.",
    highlights: [
      "Okta SME for all acquired brands following the Etsy acquisition",
      "Owned EDR/XDR via CrowdStrike Falcon, DLP, and data-retention policies",
      "Automated IAM processes in Python and Bash, raising operational efficiency",
    ],
    stack: [
      "Okta",
      "CrowdStrike Falcon (EDR/XDR)",
      "Google Workspace",
      "Slack Enterprise Grid",
      "Python",
      "Bash",
      "NIST",
      "ISO",
      "DLP",
    ],
    ribbons: ["M&A", "Okta SME", "Acquired by Etsy"],
    logo: "/logos/depop.svg",
    projects: [
      {
        title: "Identity & access",
        bullets: [
          "Orchestrated IAM projects across user provisioning, access control, SSO, MFA, and identity governance",
          "Led integration of IAM systems with enterprise applications and platforms",
          "Acted as Okta SME for all acquired brands within the Etsy acquisition",
          "Managed identity for a 3,000+ global employee workforce",
          "Cultivated strong working relationships with Etsy and other acquired brands",
        ],
      },
      {
        title: "Endpoint & data",
        bullets: [
          "Oversaw EDR & XDR via CrowdStrike Falcon",
          "Administered Google Workspace, automated user access, and built DLP alerts",
          "Managed Slack Enterprise Grid, third-party apps, and SaaS tools, including custom Slack apps",
          "Implemented data-retention policies and utilised DLP tools",
        ],
      },
      {
        title: "Automation & enablement",
        bullets: [
          "Automated IAM processes using Python and Bash scripting",
          "Created and distributed custom internal documentation for end users and internal teams",
          "Collaborated cross-functionally, providing IAM guidance and conducting training sessions",
          "Ensured compliance with risk frameworks (NIST, ISO) and led smooth IAM implementations",
          "Communicated complex concepts to technical and non-technical stakeholders; escalation point for BAU tickets",
        ],
      },
    ],
  },

  {
    slug: "convatec",
    company: "Convatec",
    role: "EUC Engineer, Okta Subject Matter Expert",
    start: "Feb 2022",
    end: "Aug 2022",
    location: "London, UK",
    sector: "Healthcare",
    headline:
      "Okta SME for 8,000+ global users with deep endpoint, Microsoft, and AWS/Terraform tooling.",
    highlights: [
      "Managed Okta for 8,000+ global users",
      "Built a custom Slack ticketing app on AWS using Slack APIs + Terraform",
      "Maintained 99%+ SLAs across 2,000+ global users within ITIL",
    ],
    stack: [
      "Okta",
      "Microsoft Defender (EDR/XDR)",
      "Microsoft Intune",
      "Microsoft Sentinel",
      "Microsoft Purview",
      "Slack APIs",
      "AWS",
      "Terraform",
      "ECS",
      "EC2",
      "Azure AD",
      "Active Directory",
    ],
    ribbons: ["Okta SME", "AWS / Terraform"],
    logo: "/logos/convatec.svg",
    projects: [
      {
        title: "Identity & SSO",
        bullets: [
          "Managed Okta for 8,000+ global users, oversaw LDAP, and enabled SSO with third-party vendors",
          "Migrated and integrated applications behind Okta SSO",
          "Administered multi-organisational Okta, Google Workspace, and MS365 licensing, including SharePoint and OneDrive",
          "Provided escalated support for Azure AD and Active Directory",
          "Developed custom scripts for Okta Workflows and API utilisation",
        ],
      },
      {
        title: "Endpoint & data protection",
        bullets: [
          "Conducted endpoint management using Microsoft Defender (EDR/XDR)",
          "Endpoint management via Intune with Windows Defender and Microsoft Sentinel",
          "Implemented Microsoft Purview (formerly Azure Information Protection)",
        ],
      },
      {
        title: "Automation & platform",
        bullets: [
          "Built a custom Slack ticketing app via Slack APIs, AWS, and Terraform",
          "Implemented Terraform testing across ECS, EC2 Cluster, and instances",
          "Supported 2,000+ global users via Assyst & ServiceNow, consistently 99%+ SLA within the ITIL framework",
        ],
      },
    ],
  },

  {
    slug: "paddle",
    earlier: true,
    company: "Paddle",
    role: "IT Support Engineer",
    start: "Mar 2021",
    end: "Jan 2022",
    location: "London, UK",
    sector: "SaaS",
    headline:
      "IT support with a DevOps streak: DevOps tooling (Kubernetes, Terraform, Jenkins, Docker), Okta SSO/SCIM, and zero-touch macOS deployment.",
    highlights: [
      "No-touch macOS deployment via simpleMDM",
      "Okta SSO + SCIM application provisioning",
      "Hands-on with Kubernetes, Jenkins, GitHub, Terraform, and Docker",
    ],
    stack: [
      "Okta (SSO, SCIM)",
      "Google Workspace",
      "simpleMDM",
      "Kubernetes",
      "Jenkins",
      "GitHub",
      "Terraform",
      "Docker",
      "Azure AD",
    ],
    ribbons: ["DevOps"],
    logo: "/logos/paddle.svg",
    projects: [
      {
        title: "IT operations",
        bullets: [
          "Delivered technical macOS support remotely",
          "Administered Okta (SSO and SCIM provisioning) and Google Workspace",
          "Implemented macOS MDM (simpleMDM) for efficient device management",
          "Optimised onboarding processes, including 'No-Touch Deployment' via simpleMDM",
          "Managed Azure Active Directory and resolved BAU tickets efficiently",
          "Authored instructional documents, including how-to guides for office tasks",
        ],
      },
      {
        title: "DevOps exposure",
        bullets: [
          "Applied active DevOps experience with Kubernetes, Jenkins, GitHub, Terraform, and Docker",
        ],
      },
    ],
  },

  {
    slug: "memrise",
    earlier: true,
    company: "Memrise",
    role: "Junior IT Support Engineer",
    start: "May 2019",
    end: "Sep 2019",
    location: "London, UK",
    sector: "EdTech",
    headline:
      "First IT role: Mac support, Google Workspace, Jamf zero-touch deployment, and office network buildout.",
    highlights: [
      "Implemented Jamf MDM with Zero-Touch Deployment",
      "Set up new office space network end-to-end (Ubiquiti)",
    ],
    stack: ["Jamf", "Google Workspace", "Ubiquiti", "Slack"],
    logo: "/logos/memrise.png",
    projects: [
      {
        title: "Support & deployment",
        bullets: [
          "Provided macOS support to colleagues in the office",
          "Remote technical support via Slack",
          "Google Workspace administration",
          "Implementation of Jamf MDM with Zero-Touch Deployment",
        ],
      },
      {
        title: "Networking",
        bullets: [
          "Set up new office space for all types of equipment",
          "Network configuration using Ubiquiti APs, routers, and switches",
          "Wrote how-to guides for office tasks (e.g. printer configurations)",
        ],
      },
    ],
  },

  {
    slug: "apple",
    earlier: true,
    company: "Apple",
    role: "Technical Specialist",
    start: "Aug 2017",
    end: "Jan 2018",
    location: "London, UK",
    sector: "Consumer",
    headline:
      "Front-line technical support at the Apple Store: Genius Bar customer support across iOS, iPadOS, and macOS.",
    highlights: [
      "Genius Bar customer support",
      "Customer-facing iOS, iPadOS, and macOS troubleshooting",
    ],
    stack: ["iOS", "iPadOS", "macOS", "Customer support"],
    logo: "/logos/apple.svg",
    projects: [
      {
        title: "Customer support",
        bullets: [
          "Provided Genius Bar support",
          "Supported customers with iOS, iPadOS, and macOS",
        ],
      },
    ],
  },
];
