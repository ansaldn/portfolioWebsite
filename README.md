# davidansa.com — portfolio

Personal consulting portfolio for David Ansa (cybersecurity · IAM · cloud).
React + TypeScript + Vite, hosted on AWS (S3 + CloudFront + WAF) and deployed
via GitHub Actions on push to `main`.

- **Infrastructure & deployment:** see [`INFRA.md`](./INFRA.md)
- **Security model & review:** see [`SECURITY.md`](./SECURITY.md)

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, build, then prerender every page into dist/
npm run lint
```

The site has light and dark themes (it follows the visitor's OS setting on a
first visit, with a toggle in the header) and these pages: Home, Clients,
Services, **Working together** (`/business`), **Pricing guide** (`/pricing`),
**Book a call** (`/engage`) and Contact.

### How pages are built

`npm run build` renders every page to static HTML (`scripts/prerender.mjs`)
with its own title, description, canonical URL and share tags from
`src/data/pages.ts`, and writes `404.html`, `sitemap.xml` and `robots.txt`.
React then takes over in the browser. To add a page: add its route in
`src/App.tsx` and an entry in `src/data/pages.ts`.

### Content

All copy lives in `src/data/`: `clients.ts` (every engagement; `earlier: true`
puts a role in the compact "Earlier roles" table), `programmes.ts` (home page
case studies), `services.ts`, `business.ts`, `skills.ts` and
`credentials.ts` (move a certification from `previousCertifications` back to
`currentCertifications` when it's renewed). No prices appear anywhere on the
site; they live only in `api/src/pricing.mjs`.

## Enable the forms & booking

Without these the site still works: the contact form and booking step point
visitors to LinkedIn, and the human check uses Cloudflare's "always passes"
test key (with a note shown only in local development). To switch to live
behaviour, set the environment variables below. All of them are **public**
values baked into the client bundle — never put a secret key in a `VITE_*`
variable.

Copy `.env.example` to `.env` for local testing, and set the same keys as
GitHub **repository variables** (Settings → Secrets and variables → Actions →
*Variables*) so production builds pick them up.

### 1. Forms — Formspree (`VITE_FORMSPREE_ENDPOINT`)

1. Sign up free at [formspree.io](https://formspree.io) and create a form.
2. Copy its endpoint URL, e.g. `https://formspree.io/f/abcdwxyz`.
3. Set `VITE_FORMSPREE_ENDPOINT` to that URL.
4. Activate the form: a brand-new Formspree form needs you to confirm it via
   the email Formspree sends on its first submission, otherwise posts fail.
5. **Leave Formspree's reCAPTCHA OFF.** Formspree's reCAPTCHA is incompatible
   with AJAX/`fetch` submissions (it causes `403` errors) and is redundant
   here — the page already gates with Cloudflare Turnstile + a honeypot. Use
   Formspree's other (AJAX-safe) spam filtering if you want extra coverage.
6. If you restrict the form to specific domains in Formspree, include
   `davidansa.com`, `www.davidansa.com`, and `localhost` (for local testing).

### 2. CAPTCHA — Cloudflare Turnstile (`VITE_TURNSTILE_SITE_KEY`)

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/?to=/:account/turnstile)
   → Turnstile → **Add widget**.
2. Add your domains: `davidansa.com`, `www.davidansa.com`, and `localhost`
   for local testing.
3. Copy the **Site key** (public) into `VITE_TURNSTILE_SITE_KEY`.
4. Keep the **Secret key** safe — it is *not* used in the client. See the
   note in `SECURITY.md` about server-side verification if you want the
   CAPTCHA to be a hard, enforced gate.

### 3. Booking — Google Calendar (`VITE_GCAL_EMBED_URL`)

1. In [Google Calendar](https://calendar.google.com) → **Create** →
   **Appointment schedule**. Set your availability, meeting length, etc.
2. Open the schedule → **Share** / **Open booking page**, then use the
   **embed** option to get the iframe code.
3. Copy the `src` URL from that iframe (it looks like
   `https://calendar.google.com/calendar/appointments/schedules/AcZ...?gv=true`).
4. Set `VITE_GCAL_EMBED_URL` to that URL.

> The booking calendar only appears **after** a visitor fills the engagement
> form and passes the Turnstile check, so it's gated by real details + CAPTCHA.

### 4. Pricing guide (`VITE_PRICING_API`)

The `/pricing` form emails visitors a link to a PDF pricing guide tailored to
what they entered. It needs the API in `api/` deployed through Terraform
first: see "Pricing guide" in `infra/README.md`. Then set
`VITE_PRICING_API=/api/pricing-request`. Until then the page shows a short
"book a call instead" note. All figures in the guide come from
`api/src/pricing.mjs`.

## Deploy

Push to `main`. GitHub Actions builds and deploys to AWS automatically
(see `INFRA.md`). The CSP allows the three integrations above
(`formspree.io`, `challenges.cloudflare.com`, `calendar.google.com`); if you
add another third-party service, update the CSP in both `index.html` and
`infra/cloudfront.tf`.
