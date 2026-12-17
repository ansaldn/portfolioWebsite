import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { services } from "../data/services";
import { validateWorkEmail } from "../lib/email";
import { Link } from "react-router-dom";
import { LINKEDIN_URL } from "../data/site";

// -----------------------------------------------------------------------------
// Form options
// -----------------------------------------------------------------------------
const companySizes = [
  "Just me / 1–10",
  "11–50",
  "51–200",
  "201–1,000",
  "1,001–5,000",
  "5,000+",
];

const industries = [
  "Gaming / Entertainment",
  "FinTech / Insurance",
  "EdTech",
  "Healthcare / Medical",
  "Industry / Manufacturing",
  "Retail / Consumer",
  "SaaS / Technology",
  "Government / Defence",
  "Non-profit",
  "Other",
];

const identityStackOptions = [
  "Okta",
  "Microsoft Entra ID",
  "Azure AD (legacy)",
  "Active Directory",
  "SailPoint",
  "Auth0",
  "Amazon Cognito",
  "Google Workspace",
  "Ping Identity",
  "Other / not sure",
];

const complianceOptions = [
  "SOC 2 Type II",
  "FedRAMP",
  "ISO 27001",
  "HIPAA",
  "PCI DSS",
  "GDPR-only",
  "None yet",
];

const timelines = [
  { value: "immediate", label: "Immediate (next 30 days)" },
  { value: "1-3", label: "1–3 months" },
  { value: "3-6", label: "3–6 months" },
  { value: "exploring", label: "Exploring / no firm date" },
];

// -----------------------------------------------------------------------------
// Formspree endpoint — set VITE_FORMSPREE_ENDPOINT in .env to enable.
// If not configured, the form shows a notice (no email address is exposed).
// -----------------------------------------------------------------------------
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as
  | string
  | undefined;

interface FormState {
  name: string;
  email: string;
  company: string;
  companySize: string;
  industry: string;
  engagementType: string;
  identityStack: string[];
  compliance: string[];
  timeline: string;
  description: string;
  // honeypot — must stay empty
  website: string;
  // consent
  consent: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  companySize: "",
  industry: "",
  engagementType: "",
  identityStack: [],
  compliance: [],
  timeline: "",
  description: "",
  website: "",
  consent: false,
};

type Status = "idle" | "submitting" | "success" | "error";

const ContactPage = () => {
  const [params] = useSearchParams();
  const preselected = params.get("topic") ?? "";

  const [form, setForm] = useState<FormState>({
    ...initialState,
    engagementType: services.some((s) => s.slug === preselected) ? preselected : "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const toggleInArray = (key: "identityStack" | "compliance", value: string) => {
    setForm((f) => {
      const set = new Set(f[key]);
      if (set.has(value)) set.delete(value);
      else set.add(value);
      return { ...f, [key]: Array.from(set) };
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // honeypot trap — silently succeed but don't actually send
    if (form.website.trim().length > 0) {
      setStatus("success");
      return;
    }

    if (!form.consent) {
      setErrorMsg("Please confirm that I can email you back about this enquiry.");
      setStatus("error");
      return;
    }

    const emailError = validateWorkEmail(form.email);
    if (emailError) {
      setErrorMsg(emailError);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const payload = {
      name: form.name,
      email: form.email,
      company: form.company,
      companySize: form.companySize,
      industry: form.industry,
      engagementType: form.engagementType,
      identityStack: form.identityStack.join(", "),
      compliance: form.compliance.join(", "),
      timeline: form.timeline,
      description: form.description,
      // Formspree-specific helpers
      _subject: `Pre-boarding brief — ${form.company || form.name}`,
      _replyto: form.email,
    };

    // No Formspree endpoint configured — we deliberately don't expose an
    // email address, so surface a notice instead of opening a mail client.
    if (!FORMSPREE_ENDPOINT) {
      setStatus("error");
      setErrorMsg(
        "This form can't send messages at the moment. Please message me on LinkedIn instead.",
      );
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data?.errors?.[0]?.message ?? `Submission failed (${res.status}).`
        );
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again, or message me on LinkedIn."
      );
    }
  };

  if (status === "success") {
    return (
      <section className="wrap done" aria-labelledby="done-heading">
        <h1 id="done-heading" tabIndex={-1} ref={(el) => el?.focus()}>
          Brief received
        </h1>
        <p className="lede">
          Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. I'll read
          what you've sent and reply to <strong>{form.email}</strong> within
          two working days, usually sooner.
        </p>
        <p>
          If it's urgent, you can also{" "}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            message me on LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </section>
    );
  }

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Tell me about the work</h1>
          <p className="lede">
            A couple of minutes. Everything you share is treated as commercial
            in confidence, and I'm happy to sign your NDA before anything
            sensitive changes hands. Fields marked <span className="req" aria-hidden="true">*</span>
            <span className="visually-hidden">with an asterisk</span> are required.
          </p>
          <p className="muted">
            Only after pricing? <Link to="/pricing">Request the pricing guide</Link>.
          </p>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: "4rem" }}>
        <form className="form" onSubmit={onSubmit} noValidate aria-describedby={status === "error" ? "form-error" : undefined}>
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
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  autoComplete="name"
                />
              </label>
              <label className="field">
                <span className="field__label">
                  Work email <span className="req" aria-hidden="true">*</span>
                </span>
                <input
                  type="email"
                  required
                  aria-required="true"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  autoComplete="email"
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
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  autoComplete="organization"
                />
              </label>
              <label className="field">
                <span className="field__label">Company size</span>
                <select
                  value={form.companySize}
                  onChange={(e) => update("companySize", e.target.value)}
                >
                  <option value="">Choose…</option>
                  {companySizes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="field">
              <span className="field__label">Industry</span>
              <select
                value={form.industry}
                onChange={(e) => update("industry", e.target.value)}
              >
                <option value="">Choose…</option>
                {industries.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
          </fieldset>

          <fieldset>
            <legend>The work</legend>
            <label className="field">
              <span className="field__label">
                Closest match <span className="req" aria-hidden="true">*</span>
              </span>
              <select
                required
                aria-required="true"
                value={form.engagementType}
                onChange={(e) => update("engagementType", e.target.value)}
              >
                <option value="">Choose the closest fit…</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.title}</option>
                ))}
                <option value="advisory">Advisory / not sure yet</option>
              </select>
            </label>

            <fieldset className="choices">
              <legend>Current identity stack</legend>
              <span className="field__hint">Tick everything you use today.</span>
              <div className="choices__grid">
                {identityStackOptions.map((opt) => (
                  <label key={opt} className="check">
                    <input
                      type="checkbox"
                      checked={form.identityStack.includes(opt)}
                      onChange={() => toggleInArray("identityStack", opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="choices">
              <legend>Compliance scope</legend>
              <span className="field__hint">Whatever applies, current or in progress.</span>
              <div className="choices__grid">
                {complianceOptions.map((opt) => (
                  <label key={opt} className="check">
                    <input
                      type="checkbox"
                      checked={form.compliance.includes(opt)}
                      onChange={() => toggleInArray("compliance", opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="choices">
              <legend>Timeline</legend>
              <div className="choices__grid">
                {timelines.map((t) => (
                  <label key={t.value} className="check">
                    <input
                      type="radio"
                      name="timeline"
                      value={t.value}
                      checked={form.timeline === t.value}
                      onChange={() => update("timeline", t.value)}
                    />
                    <span>{t.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="field">
              <span className="field__label">
                What are you trying to achieve? <span className="req" aria-hidden="true">*</span>
              </span>
              <span className="field__hint" id="desc-hint">
                Current pain, target state and any deadlines. The more concrete,
                the more useful my first reply.
              </span>
              <textarea
                required
                aria-required="true"
                aria-describedby="desc-hint"
                rows={6}
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
              />
            </label>
          </fieldset>

          <label className="check" style={{ marginBottom: "1.25rem" }}>
            <input
              type="checkbox"
              required
              aria-required="true"
              checked={form.consent}
              onChange={(e) => update("consent", e.target.checked)}
            />
            <span>
              I'm happy for David to reply to me at this address. My details
              are only used to scope this work and aren't added to any
              mailing list.
            </span>
          </label>

          {status === "error" && (
            <div className="notice notice--error" role="alert" id="form-error">
              {errorMsg}
            </div>
          )}

          {import.meta.env.DEV && !FORMSPREE_ENDPOINT && (
            <p className="notice">
              Dev note: <code>VITE_FORMSPREE_ENDPOINT</code> isn't set, so this
              form can't send.
            </p>
          )}

          <div className="form-footer">
            <button type="submit" className="btn" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send brief"}
            </button>
            <span className="muted">
              Or{" "}
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                message me on LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </span>
          </div>
        </form>
      </div>
    </>
  );
};

export default ContactPage;
