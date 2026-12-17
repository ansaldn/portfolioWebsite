import { useState, type FormEvent } from "react";
import Turnstile from "../components/Turnstile";
import { validateWorkEmail } from "../lib/email";
import { LINKEDIN_URL } from "../data/site";

// -----------------------------------------------------------------------------
// Configuration (set in .env — see .env.example)
// -----------------------------------------------------------------------------
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as
  | string
  | undefined;

// Google Calendar appointment-schedule embed URL, e.g.
// https://calendar.google.com/calendar/appointments/schedules/AcZ...?gv=true
const GCAL_EMBED_URL = import.meta.env.VITE_GCAL_EMBED_URL as string | undefined;

// Cloudflare Turnstile site key. Falls back to Cloudflare's official
// "always passes" test key so the flow is demoable before you add your own.
// Replace with your real key in production.
const TEST_SITE_KEY = "1x00000000000000000000AA";
const TURNSTILE_SITE_KEY =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ||
  TEST_SITE_KEY;
const USING_TEST_KEY = TURNSTILE_SITE_KEY === TEST_SITE_KEY;

const projectTypes = [
  "IAM modernisation (Okta / Entra)",
  "M&A IAM integration",
  "SOC 2 Type II / FedRAMP programme",
  "Okta deployment / administration",
  "CIAM (Auth0 / Cognito)",
  "Endpoint & EDR",
  "Advisory / not sure yet",
];

interface FormState {
  name: string;
  email: string;
  company: string;
  role: string;
  projectType: string;
  message: string;
  website: string; // honeypot — must stay empty
  consent: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  role: "",
  projectType: "",
  message: "",
  website: "",
  consent: false,
};

type Status = "idle" | "submitting" | "error" | "verified";

const EngagePage = () => {
  const [form, setForm] = useState<FormState>(initialState);
  const [token, setToken] = useState<string>("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot: a real user never fills this. Silently stop.
    if (form.website.trim().length > 0) {
      setStatus("verified");
      return;
    }
    if (!form.consent) {
      setStatus("error");
      setErrorMsg("Please confirm you're happy for me to hold your details to arrange the call.");
      return;
    }
    const emailError = validateWorkEmail(form.email);
    if (emailError) {
      setStatus("error");
      setErrorMsg(emailError);
      return;
    }
    if (!token) {
      setStatus("error");
      setErrorMsg("Please complete the human-verification check before continuing.");
      return;
    }

    setStatus("submitting");

    const payload = {
      name: form.name,
      email: form.email,
      company: form.company,
      role: form.role,
      projectType: form.projectType,
      message: form.message,
      "cf-turnstile-response": token,
      _subject: `Call request — ${form.company || form.name}`,
      _replyto: form.email,
    };

    // If Formspree isn't configured we still let verified humans through to
    // the calendar — the booking itself captures their details.
    if (!FORMSPREE_ENDPOINT) {
      setStatus("verified");
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.errors?.[0]?.message ?? `Submission failed (${res.status}).`);
      }
      setStatus("verified");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again, or message me on LinkedIn.",
      );
    }
  };

  // ---------------------------------------------------------------------------
  // Verified: show the calendar
  // ---------------------------------------------------------------------------
  if (status === "verified") {
    return (
      <section className="wrap done" aria-labelledby="book-heading">
        <h1 id="book-heading" tabIndex={-1} ref={(el) => el?.focus()}>
          Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. Pick a time
        </h1>
        <p className="lede">
          Choose any slot below and you'll get a calendar invite straight away.
          I'll have your note in front of me when we talk.
        </p>
        {GCAL_EMBED_URL ? (
          <iframe
            src={GCAL_EMBED_URL}
            title="Booking calendar for a call with David Ansa"
            className="calendar-frame"
            loading="lazy"
          />
        ) : (
          <p>
            The booking calendar isn't available right now.{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              Message me on LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
            </a>{" "}
            and we'll find a time.
          </p>
        )}
      </section>
    );
  }

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Book a call</h1>
          <p className="lede">
            A few details and a quick human check, then you can book straight
            into my calendar. What you share is only used to prepare for the
            call.
          </p>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: "4rem" }}>
        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="honeypot" aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
              />
            </label>
          </div>

          <fieldset>
            <legend>Your details</legend>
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
                <span className="field__hint" id="engage-email-hint">
                  Your company address, not a personal inbox.
                </span>
                <input
                  type="email"
                  required
                  aria-required="true"
                  aria-describedby="engage-email-hint"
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
            <label className="field">
              <span className="field__label">What's it about?</span>
              <select
                value={form.projectType}
                onChange={(e) => update("projectType", e.target.value)}
              >
                <option value="">Choose the closest fit…</option>
                {projectTypes.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field__label">
                A line or two of context <span className="req" aria-hidden="true">*</span>
              </span>
              <textarea
                required
                aria-required="true"
                rows={4}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
              />
            </label>
          </fieldset>

          <div className="field">
            <span className="field__label" id="verify-label">Human check</span>
            <Turnstile
              siteKey={TURNSTILE_SITE_KEY}
              onVerify={(t) => {
                setToken(t);
                if (status === "error") {
                  setStatus("idle");
                  setErrorMsg("");
                }
              }}
              onExpire={() => setToken("")}
              onError={() => setToken("")}
            />
            {import.meta.env.DEV && USING_TEST_KEY && (
              <p className="notice">
                Dev note: using Cloudflare's always-pass test key. Set{" "}
                <code>VITE_TURNSTILE_SITE_KEY</code> for real protection.
              </p>
            )}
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
              I'm happy for David to keep these details to arrange and prepare
              for the call. They aren't added to any mailing list.
            </span>
          </label>

          {status === "error" && (
            <div className="notice notice--error" role="alert">
              {errorMsg}
            </div>
          )}

          <div className="form-footer">
            <button type="submit" className="btn" disabled={status === "submitting"}>
              {status === "submitting" ? "Checking…" : "Continue to the calendar"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EngagePage;
