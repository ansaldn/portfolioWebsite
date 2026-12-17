import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Turnstile from "../components/Turnstile";
import { validateWorkEmail } from "../lib/email";
import {
  engagementOptions,
  focusOptions,
  sizeOptions,
  timelineOptions,
} from "../data/pricingForm";

// Same-origin API (CloudFront /api/* → Lambda). Left unset until the API
// infrastructure is applied; the page then explains how else to get pricing.
const PRICING_API = import.meta.env.VITE_PRICING_API as string | undefined;

const TEST_SITE_KEY = "1x00000000000000000000AA";
const TURNSTILE_SITE_KEY =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ||
  TEST_SITE_KEY;

interface FormState {
  name: string;
  email: string;
  company: string;
  role: string;
  engagement: string;
  focus: string;
  size: string;
  timeline: string;
  notes: string;
  website: string; // honeypot
  consent: boolean;
}

const initial: FormState = {
  name: "",
  email: "",
  company: "",
  role: "",
  engagement: "",
  focus: "",
  size: "",
  timeline: "",
  notes: "",
  website: "",
  consent: false,
};

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

type Status = "idle" | "submitting" | "sent" | "error";

const Select = ({
  label,
  value,
  onChange,
  options,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string }[];
  required?: boolean;
}) => (
  <label className="field">
    <span className="field__label">
      {label} {required && <span className="req" aria-hidden="true">*</span>}
    </span>
    <select
      value={value}
      required={required}
      aria-required={required || undefined}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Choose…</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </label>
);

const PricingPage = () => {
  const [form, setForm] = useState<FormState>(initial);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const fail = (msg: string) => {
    setStatus("error");
    setError(msg);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.website.trim()) {
      setStatus("sent");
      return;
    }
    if (!form.name.trim() || !form.company.trim()) {
      return fail("Please add your name and company.");
    }
    const emailError = validateWorkEmail(form.email);
    if (emailError) return fail(emailError);
    if (!form.engagement || !form.focus || !form.size) {
      return fail("Please choose an engagement type, focus and organisation size.");
    }
    if (!form.consent) {
      return fail("Please confirm you're happy to receive the guide by email.");
    }
    if (!token) return fail("Please complete the human check.");
    if (!PRICING_API) {
      return fail("The pricing guide can't be sent right now. Please book a call instead.");
    }

    setStatus("submitting");
    try {
      const body = JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        role: form.role.trim(),
        engagement: form.engagement,
        focus: form.focus,
        size: form.size,
        timeline: form.timeline,
        notes: form.notes.trim(),
        website: form.website,
        turnstileToken: token,
      });
      const res = await fetch(PRICING_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          // CloudFront signs requests to the API with SigV4 (Origin Access
          // Control), which needs the body's SHA-256 for POSTs.
          "x-amz-content-sha256": await sha256Hex(body),
        },
        body,
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status}).`);
      setStatus("sent");
    } catch (err) {
      fail(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again in a minute.",
      );
    }
  };

  if (status === "sent") {
    return (
      <section className="wrap done" aria-labelledby="sent-heading">
        <h1 id="sent-heading" tabIndex={-1} ref={(el) => el?.focus()}>
          Check your inbox
        </h1>
        <p className="lede">
          I've sent a link to <strong>{form.email}</strong>. Open it to confirm
          your address and download the pricing guide. The link works for
          seven days.
        </p>
        <p>
          Nothing there after a few minutes? Check your junk folder, or{" "}
          <Link to="/engage">book a call</Link> and we can talk it through.
        </p>
      </section>
    );
  }

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Request the pricing guide</h1>
          <p className="lede">
            Pricing depends on scope, length and how you contract, so rather
            than a rate card I'll send you an indicative guide based on what
            you tell me here. You'll get a link by email; opening it confirms
            your address and downloads the guide as a PDF.
          </p>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: "4rem" }}>
        {!PRICING_API && (
          <div className="notice">
            The pricing guide isn't available online yet. In the meantime,{" "}
            <Link to="/engage">book a call</Link> or{" "}
            <Link to="/contact">send a brief</Link> and I'll come back with
            pricing directly.
          </div>
        )}

        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="honeypot" aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
              />
            </label>
          </div>

          <fieldset>
            <legend>About you</legend>
            <div className="row">
              <label className="field">
                <span className="field__label">
                  Full name <span className="req" aria-hidden="true">*</span>
                </span>
                <input
                  type="text"
                  required
                  aria-required="true"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                />
              </label>
              <label className="field">
                <span className="field__label">
                  Work email <span className="req" aria-hidden="true">*</span>
                </span>
                <span className="field__hint" id="pricing-email-hint">
                  The guide is sent here, so it must be an address you can open.
                </span>
                <input
                  type="email"
                  required
                  aria-required="true"
                  aria-describedby="pricing-email-hint"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </label>
            </div>
            <div className="row">
              <label className="field">
                <span className="field__label">
                  Company <span className="req" aria-hidden="true">*</span>
                </span>
                <input
                  type="text"
                  required
                  aria-required="true"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                />
              </label>
              <label className="field">
                <span className="field__label">Your role</span>
                <input
                  type="text"
                  autoComplete="organization-title"
                  value={form.role}
                  onChange={(e) => update("role", e.target.value)}
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>The work</legend>
            <div className="row">
              <Select
                label="How you'd like to engage"
                value={form.engagement}
                onChange={(v) => update("engagement", v)}
                options={engagementOptions}
                required
              />
              <Select
                label="Main focus"
                value={form.focus}
                onChange={(v) => update("focus", v)}
                options={focusOptions}
                required
              />
            </div>
            <div className="row">
              <Select
                label="Organisation size"
                value={form.size}
                onChange={(v) => update("size", v)}
                options={sizeOptions}
                required
              />
              <Select
                label="When you'd want to start"
                value={form.timeline}
                onChange={(v) => update("timeline", v)}
                options={timelineOptions}
              />
            </div>
            <label className="field">
              <span className="field__label">Anything else I should know?</span>
              <textarea
                rows={4}
                maxLength={1500}
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
              />
            </label>
          </fieldset>

          <div className="field">
            <span className="field__label">Human check</span>
            <Turnstile
              siteKey={TURNSTILE_SITE_KEY}
              onVerify={(t) => setToken(t)}
              onExpire={() => setToken("")}
              onError={() => setToken("")}
            />
          </div>

          <label className="check" style={{ marginBottom: "1.25rem" }}>
            <input
              type="checkbox"
              required
              aria-required="true"
              checked={form.consent}
              onChange={(e) => update("consent", e.target.checked)}
            />
            <span>
              Email me the pricing guide. David will also see these details so
              he can follow up once. You won't be added to a mailing list.
            </span>
          </label>

          {status === "error" && (
            <div className="notice notice--error" role="alert">
              {error}
            </div>
          )}

          <div className="form-footer">
            <button type="submit" className="btn" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Email me the guide"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default PricingPage;
