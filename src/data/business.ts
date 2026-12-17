// B2B / "For business" content — how David Ansa can be engaged commercially.
// Written in a neutral, third-person B2B voice. No prices appear on the
// site: visitors request the pricing guide (see /pricing), which is emailed
// to a confirmed address.

export interface EngagementModel {
  slug: string;
  title: string;
  summary: string;
  bestFor: string;
}

export const engagementModels: EngagementModel[] = [
  {
    slug: "b2b-day-rate",
    title: "B2B day rates",
    summary:
      "Engagement through a registered UK limited company on a day rate, inside or outside IR35. Billing is a single, clean monthly invoice, with no agency markup or umbrella deductions. Longer commitments are reflected in the rate.",
    bestFor: "Embedded delivery and multi-month programmes (6 months+)",
  },
  {
    slug: "fixed-price",
    title: "Fixed-price / scoped work",
    summary:
      "For well-defined work, a fixed price against a written scope and clear acceptance criteria. Useful when finance needs the cost agreed up front.",
    bestFor: "PoCs, audits, migrations and defined build work",
  },
  {
    slug: "retained-advisory",
    title: "Retained advisory",
    summary:
      "A set block of senior IAM time each month (architecture reviews, escalation cover and decision support) so a lean security team has a senior voice on call without a full-time hire. Unused time rolls over one month.",
    bestFor: "Ongoing senior cover for lean teams (≈2 days / month) · 3-month minimum",
  },
  {
    slug: "via-your-supplier",
    title: "Via your preferred supplier",
    summary:
      "Already have a preferred supplier, framework or approved vendor list? Delivery can run as a subcontractor through them, with no new vendor onboarding, no disruption to existing contracts, and vendor management, paperwork and compliance all stay exactly where they are. The supplier's own fees sit on top of the day rate. The benefit is no procurement friction.",
    bestFor: "Public sector, frameworks and established vendor lists",
  },
];

export interface BusinessAssurance {
  label: string;
  detail: string;
}

export const assurances: BusinessAssurance[] = [
  {
    label: "Incorporated & insured",
    detail:
      "Work is delivered through a registered UK limited company, not as a sole trader, with professional indemnity and public liability cover available on request.",
  },
  {
    label: "Contracts & NDAs",
    detail:
      "Engagements run under the client's MSA, SOW and NDA. Paperwork is signed before any commercially sensitive material changes hands.",
  },
  {
    label: "IR35 flexible",
    detail:
      "Comfortable with inside- or outside-IR35 determinations and the SDS process. A fair, well-reasoned assessment won't be a sticking point.",
  },
  {
    label: "Clean invoicing",
    detail:
      "One clear monthly invoice on agreed payment terms, with VAT handled correctly and no surprise agency fees layered on top.",
  },
  {
    label: "Right to work & references",
    detail:
      "UK right to work, verifiable client references, and cooperation with background checks for regulated or security-cleared environments.",
  },
  {
    label: "Data handling",
    detail:
      "GDPR-aware by default. Work stays inside the client's own tooling and access policies and follows least privilege, as you'd expect given the nature of the work.",
  },
  {
    label: "Security clearance",
    detail:
      "BPSS cleared, with eligibility to obtain SC or DV clearance where a contract requires it.",
  },
  {
    label: "International & payments",
    detail:
      "Available to work with international companies and accept international payments (including US domestic, US-to-US, transactions) and able to travel internationally when an engagement calls for it.",
  },
];

export interface WorkingTerm {
  label: string;
  value: string;
}

export const workingTerms: WorkingTerm[] = [
  { label: "Base", value: "London, UK" },
  { label: "Delivery", value: "Remote-first · onsite UK/EU · international travel as needed" },
  { label: "Clearance", value: "BPSS, SC / DV eligible" },
  { label: "Payments", value: "International · incl. US-to-US" },
  { label: "Sectors", value: "Commercial + government / regulated" },
  { label: "Typical engagement", value: "2 weeks – 12 months" },
  { label: "Notice to start", value: "Usually within 2–4 weeks" },
  { label: "Contracting", value: "Inside/outside IR35 · SOW · subcontract" },
];
