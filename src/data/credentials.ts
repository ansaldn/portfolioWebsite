// Clearance, education and certifications.
//
// The IAM certifications have lapsed, so they are listed quietly as
// "previously held" rather than promoted. Move one back into `current` when
// it is renewed.

export interface Certification {
  name: string;
  issuer: string;
  /** e.g. "2024 – 2026". */
  held: string;
}

export interface EducationItem {
  qualification: string;
  institution: string;
  period: string;
  grade?: string;
}

export const clearance = {
  name: "BPSS cleared",
  detail: "Eligible for SC or DV where a contract requires it.",
};

export const currentCertifications: Certification[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    held: "2021, no expiry",
  },
];

export const previousCertifications: Certification[] = [
  {
    name: "Identity and Access Administrator Associate (SC-300)",
    issuer: "Microsoft",
    held: "2024 – 2026",
  },
  {
    name: "Okta Certified Administrator",
    issuer: "Okta",
    held: "2023 – 2025",
  },
  {
    name: "Okta Certified Professional",
    issuer: "Okta",
    held: "2021 – 2025",
  },
];

export const education: EducationItem[] = [
  {
    qualification: "BA (Hons) Computer Science",
    institution: "University of Greenwich",
    period: "2018 – 2021",
    grade: "First Class",
  },
];
