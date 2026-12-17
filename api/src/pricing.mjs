// ---------------------------------------------------------------------------
// PRICING: the single source for every figure in the pricing guide.
// Nothing here appears on the website. All amounts are GBP, excluding VAT.
// Review these before switching the guide on (see infra/README.md).
// ---------------------------------------------------------------------------

export const PRICING = {
  dayRate: 600,
  validityDays: 30,

  // Retained advisory: a fixed block of days each month at a discount to the
  // day rate for longer terms. Monthly fee = days x day rate x (1 - discount).
  retainer: {
    daysPerMonth: 2,
    terms: [
      { months: 3, discount: 0 },
      { months: 6, discount: 0.05 },
      { months: 12, discount: 0.1 },
    ],
  },

  // Typical effort in days for each focus area, used to give a cost range.
  // Larger organisations usually sit towards the top of the range.
  typicalEffort: {
    iga: { days: [15, 40], shape: "Assessment and target-state design, then a first delivery phase (access model, certifications, joiner-mover-leaver)." },
    pam: { days: [10, 30], shape: "Privileged access review, design, and rollout of time-bound elevation with break-glass procedures." },
    modernisation: { days: [15, 45], shape: "Current-state review, migration plan with rollback gates, and the migration itself (for example Okta Classic to Identity Engine)." },
    greenfield: { days: [20, 60], shape: "Identity provider selection and proof of concept, build, application onboarding and handover." },
    ma: { days: [15, 40], shape: "Application due diligence, integration or separation design, and day-1 access for both sides." },
    compliance: { days: [20, 60], shape: "Gap analysis against the framework, control implementation across identity and endpoint, and evidence collection." },
    ciam: { days: [10, 30], shape: "Customer sign-up, sign-in and MFA on Auth0 or Cognito, with branded login and abuse protection." },
    other: { days: null, shape: "Scoped on a short call, then priced as a fixed scope or at the day rate." },
  },
};

export const gbp = (n) =>
  "£" + Math.round(n).toLocaleString("en-GB", { maximumFractionDigits: 0 });

export function retainerLines() {
  const { daysPerMonth, terms } = PRICING.retainer;
  return terms.map(({ months, discount }) => {
    const fee = daysPerMonth * PRICING.dayRate * (1 - discount);
    const off = discount ? ` (${Math.round(discount * 100)}% below the day rate)` : "";
    return `${months}-month term: ${gbp(fee)} per month for ${daysPerMonth} days${off}`;
  });
}

/** The four ways to contract, in the order the guide shows them. */
export function engagementModels() {
  const r = PRICING.dayRate;
  return [
    {
      key: "day-rate",
      title: "Day-rate contract",
      price: `${gbp(r)} per day`,
      detail: "Through my UK limited company, inside or outside IR35, invoiced monthly. Engagements of six months or more are agreed case by case.",
    },
    {
      key: "fixed-scope",
      title: "Fixed-scope project",
      price: "Fixed price against a written scope",
      detail: `Estimated at ${gbp(r)} per day for the days the scope needs, then agreed as one fixed price with clear acceptance criteria.`,
    },
    {
      key: "retainer",
      title: "Retained advisory",
      price: `From ${gbp(PRICING.retainer.daysPerMonth * r * (1 - PRICING.retainer.terms.at(-1).discount))} per month`,
      detail: "A block of senior time each month for architecture reviews, escalation cover and decisions. Unused time rolls over one month.",
      lines: retainerLines(),
    },
    {
      key: "via-supplier",
      title: "Through your preferred supplier",
      price: `${gbp(r)} per day plus the supplier's fees`,
      detail: "I work as a subcontractor through a supplier or framework you already use, so there's no new vendor onboarding.",
    },
  ];
}

/** Cost range for the visitor's focus area, or null when it needs a call. */
export function effortFor(focus) {
  const e = PRICING.typicalEffort[focus] ?? PRICING.typicalEffort.other;
  if (!e.days) return { ...e, range: null };
  const [lo, hi] = e.days;
  return {
    ...e,
    range: `${lo} to ${hi} days, roughly ${gbp(lo * PRICING.dayRate)} to ${gbp(hi * PRICING.dayRate)}`,
  };
}
