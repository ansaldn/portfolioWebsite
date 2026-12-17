// Options for the pricing-guide request form. The API validates against the
// same values (api/src/options.mjs), so keep the two lists in step.

export const engagementOptions = [
  { value: "day-rate", label: "Day-rate contract" },
  { value: "fixed-scope", label: "Fixed-scope project" },
  { value: "retainer", label: "Retained advisory" },
  { value: "via-supplier", label: "Through our preferred supplier" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const focusOptions = [
  { value: "iga", label: "Identity governance (IGA)" },
  { value: "pam", label: "Privileged access" },
  { value: "modernisation", label: "IAM modernisation (Okta / Entra)" },
  { value: "greenfield", label: "Greenfield IAM" },
  { value: "ma", label: "M&A identity integration" },
  { value: "compliance", label: "SOC 2 / FedRAMP / audit readiness" },
  { value: "ciam", label: "Customer identity (CIAM)" },
  { value: "other", label: "Something else" },
] as const;

export const sizeOptions = [
  { value: "lt-500", label: "Under 500 people" },
  { value: "500-3000", label: "500 to 3,000" },
  { value: "3000-10000", label: "3,000 to 10,000" },
  { value: "gt-10000", label: "Over 10,000" },
] as const;

export const timelineOptions = [
  { value: "now", label: "Within a month" },
  { value: "quarter", label: "In the next 3 months" },
  { value: "later", label: "Later, or exploring" },
] as const;
