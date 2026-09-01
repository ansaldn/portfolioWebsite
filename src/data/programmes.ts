// Selected programme delivery — the flagship pieces of architecture work,
// written at the level a hiring CISO or Head of Security cares about:
// what the problem was, what was designed, and what judgement was applied.
//
// NOTE: the gaming-group programme is deliberately anonymised — that client
// engagement is confidential until it concludes.

export interface Programme {
  slug: string;
  title: string;
  /** Short context line — scale / sector / environment. */
  context: string;
  description: string;
  /** The specific, defensible details. */
  points: string[];
  tags: string[];
  /** Optional client slug to link through to, when not confidential. */
  clientSlug?: string;
  iconPath: string;
}

export const programmes: Programme[] = [
  {
    slug: "iga-transformation",
    title: "Enterprise IGA transformation",
    context: "Multi-brand gaming group · 30,000+ identities · confidential",
    description:
      "Governance architecture for a federated estate where each brand runs its own Okta tenant against a central hub, with SailPoint Identity Security Cloud as the control plane above it. Covers the authoritative-source cutover to Workday, the correlation model for privileged administrative accounts, and detection controls for access granted outside governance.",
    points: [
      "Designed the Workday authoritative-source cutover, including identity profile precedence and correlation logic to prevent duplicate identities at go-live",
      "Rejected a platform vendor's native provisioning integration because its just-in-time grants could not be disabled and would have bypassed approval and certification entirely — and documented that as an architectural decision rather than a preference",
      "Established detection for out-of-band access grants, which surfaced a third-party tool provisioning directly into Okta",
    ],
    tags: ["SailPoint ISC", "Okta", "Workday", "SOX ITGC"],
    iconPath:
      "M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 110 12 6 6 0 010-12zm0 3a3 3 0 100 6 3 3 0 000-6z",
  },
  {
    slug: "privilege-elevation",
    title: "Developer privilege elevation",
    context: "Removing standing local admin at scale",
    description:
      "Delivery of an on-demand local administrator capability for macOS developer endpoints, replacing permanent local admin rights with time-bound, requestable and auditable elevation — without stopping engineers getting work done.",
    points: [
      "Paired Jamf as the endpoint enforcement layer with IGA-fronted request and approval",
      "Stood up a HashiCorp Vault instance integrated into SailPoint access request, so elevated credentials moved into governed workflow rather than sitting outside it",
      "Configured Okta Privileged Access and Entra PIM for elevated application role requests, with documented break-glass procedures",
    ],
    tags: ["HashiCorp Vault", "Jamf", "SailPoint", "Okta PA"],
    clientSlug: "epic-games",
    iconPath:
      "M12 4a4 4 0 014 4v2h1a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8a2 2 0 012-2h1V8a4 4 0 014-4zm0 2a2 2 0 00-2 2v2h4V8a2 2 0 00-2-2zm0 8a2 2 0 100 4 2 2 0 000-4z",
  },
  {
    slug: "oie-device-trust",
    title: "Okta Identity Engine migration & device trust",
    context: "Full estate migration, macOS + Windows",
    description:
      "Migrated a full Okta estate from Classic to Identity Engine specifically to unlock risk-based authentication policy, then built device assurance on top of it so device posture became an enforced authentication factor rather than an assumption.",
    points: [
      "Dynamic SCEP certificate distribution through Jamf across macOS and Windows",
      "Device assurance wired into Okta Adaptive MFA and authentication policy",
      "Sequencing set by a preceding gap analysis across the wider security tooling estate",
    ],
    tags: ["Okta OIE", "SCEP", "Jamf", "Adaptive MFA"],
    clientSlug: "babbel",
    iconPath:
      "M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4zm-1 13l5-5-1.4-1.4L11 12.2 8.4 9.6 7 11l4 4z",
  },
  {
    slug: "entra-tenant-separation",
    title: "Entra ID tenant separation",
    context: "Lloyd's of London insurance market",
    description:
      "Delivered the identity workstream of a corporate separation, moving users and business-critical applications into a standalone Microsoft Entra ID environment without service interruption.",
    points: [
      "Designed the Conditional Access baseline, access package model and PIM configuration for the new tenant",
      "Migrated business-critical applications between tenants while holding the security baseline through the move",
      "Reported weekly to the CISO on current state, risk position and forward roadmap",
    ],
    tags: ["Microsoft Entra ID", "Conditional Access", "Entra PIM", "Access packages"],
    clientSlug: "ki-insurance",
    iconPath:
      "M3 11h7V3H3v8zm0 10h7v-8H3v8zm11 0h7v-8h-7v8zm0-18v8h7V3h-7z",
  },
];
