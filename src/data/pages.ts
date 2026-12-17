// Per-page metadata. Used at runtime (document.title etc.) and by
// scripts/prerender.mjs, which writes each page's static HTML with these
// tags so search engines and link previews (LinkedIn, Slack, email) see the
// right title and description without running JavaScript.

export const SITE_URL = "https://davidansa.com";
export const SITE_NAME = "David Ansa";

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from the sitemap and marked noindex. */
  noindex?: boolean;
}

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "David Ansa | Identity & Access Management Architect, London",
    description:
      "IAM architect and consultant in London. I design and build identity governance (SailPoint ISC), access management (Okta, Microsoft Entra) and privileged access for regulated organisations of 3,000 to 30,000+ people.",
  },
  {
    path: "/clients",
    title: "Clients and engagements | David Ansa",
    description:
      "Every engagement in detail: identity governance, Okta and Entra programmes, privileged access, M&A integration and SOC 2 / FedRAMP delivery for gaming, fintech, insurance, healthcare and SaaS companies.",
  },
  {
    path: "/services",
    title: "IAM consulting services | David Ansa",
    description:
      "IGA programme architecture, privileged access, IAM modernisation, M&A identity integration, CIAM and compliance programmes. How engagements run, what you get, and common questions.",
  },
  {
    path: "/business",
    title: "Working with David Ansa as a supplier | David Ansa",
    description:
      "Day-rate, fixed-scope, retained advisory or subcontract through your preferred supplier. Incorporated, insured, IR35-flexible and BPSS cleared.",
  },
  {
    path: "/pricing",
    title: "Request the pricing guide | David Ansa",
    description:
      "Tell me a little about the work and I'll email you an indicative pricing guide for IAM architecture and delivery engagements.",
  },
  {
    path: "/pricing/confirm",
    title: "Download your pricing guide | David Ansa",
    description: "Confirm your email and download the pricing guide.",
    noindex: true,
  },
  {
    path: "/engage",
    title: "Book a call | David Ansa",
    description:
      "Share a couple of details, pass a quick human check and book a call straight into my calendar.",
  },
  {
    path: "/contact",
    title: "Contact | David Ansa",
    description:
      "Send a short brief about your identity programme and I'll come back within two working days.",
  },
];

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: "Page not found | David Ansa",
  description: "This page doesn't exist.",
  noindex: true,
};

export function metaFor(path: string): PageMeta {
  const clean = path.replace(/\/+$/, "") || "/";
  return pages.find((p) => p.path === clean) ?? notFoundMeta;
}
