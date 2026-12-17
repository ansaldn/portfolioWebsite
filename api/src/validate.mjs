// Server-side validation of the pricing-guide request. The option lists and
// the work-email rule are imported from the site's own source, so the form
// and the API can't drift apart.

import { validateWorkEmail } from "../../src/lib/email.ts";
import {
  engagementOptions,
  focusOptions,
  sizeOptions,
  timelineOptions,
} from "../../src/data/pricingForm.ts";

const values = (opts) => new Set(opts.map((o) => o.value));
const ENGAGEMENTS = values(engagementOptions);
const FOCUS = values(focusOptions);
const SIZES = values(sizeOptions);
const TIMELINES = values(timelineOptions);

export const labelFor = (opts, v) => opts.find((o) => o.value === v)?.label ?? "";
export { engagementOptions, focusOptions, sizeOptions, timelineOptions };

// Strip control characters and collapse whitespace; cap the length.
function clean(v, max) {
  if (typeof v !== "string") return "";
  return v
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Returns { data } or { error } with a message safe to show the visitor. */
export function validateRequest(input) {
  if (!input || typeof input !== "object") return { error: "Invalid request." };
  const data = {
    name: clean(input.name, 100),
    email: clean(input.email, 254).toLowerCase(),
    company: clean(input.company, 120),
    role: clean(input.role, 100),
    engagement: clean(input.engagement, 40),
    focus: clean(input.focus, 40),
    size: clean(input.size, 40),
    timeline: clean(input.timeline, 40),
    notes: clean(input.notes, 1500),
  };
  if (!data.name || !data.company) return { error: "Please add your name and company." };
  const emailError = validateWorkEmail(data.email);
  if (emailError) return { error: emailError };
  if (!ENGAGEMENTS.has(data.engagement) || !FOCUS.has(data.focus) || !SIZES.has(data.size)) {
    return { error: "Please choose an engagement type, focus and organisation size." };
  }
  if (data.timeline && !TIMELINES.has(data.timeline)) data.timeline = "";
  return { data };
}
