// Pricing-guide API. Runs as one AWS Lambda behind CloudFront (/api/*).
//
//   POST /api/pricing-request  validate, check Turnstile, email a signed link
//   GET  /api/pricing-guide    check the signed link, return the tailored PDF,
//                              and tell David the request was confirmed
//
// Opening the emailed link proves the visitor controls the address. The link
// lands on /pricing/confirm (a static page with a download button) rather
// than here, so email link scanners don't trigger the download.
//
// Never return 403 or 404: CloudFront swaps those for the site's 404 page.

import { timingSafeEqual } from "node:crypto";
import { signToken, verifyToken } from "./token.mjs";
import { validateRequest } from "./validate.mjs";
import { buildGuidePdf } from "./pdf.mjs";
import { confirmationEmail, leadEmail } from "./email.mjs";

const TOKEN_TTL_SECONDS = 7 * 24 * 3600;
const MAX_BODY = 8 * 1024;

const SECURITY_HEADERS = {
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
};

const json = (statusCode, body) => ({
  statusCode,
  headers: { ...SECURITY_HEADERS, "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a ?? ""));
  const y = Buffer.from(String(b ?? ""));
  return x.length === y.length && timingSafeEqual(x, y);
};

function clientIp(headers) {
  const viewer = headers["cloudfront-viewer-address"];
  if (viewer) return viewer.replace(/:\d+$/, "").replace(/^\[|\]$/g, "");
  return (headers["x-forwarded-for"] ?? "").split(",")[0].trim();
}

export async function verifyTurnstile(secret, token, ip, allowedHosts) {
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(5000),
  });
  const data = await res.json();
  if (!data.success) return false;
  return !allowedHosts.length || allowedHosts.includes(data.hostname);
}

async function sesSend(message) {
  const { SESv2Client, SendEmailCommand } = await import("@aws-sdk/client-sesv2");
  const client = new SESv2Client({});
  await client.send(new SendEmailCommand(message));
}

/** Dependencies are injectable so the handler can be tested offline. */
export function createHandler({
  env = process.env,
  send = sesSend,
  turnstile = verifyTurnstile,
  pdf = buildGuidePdf,
  now = () => Date.now(),
} = {}) {
  const siteUrl = env.SITE_URL ?? "https://davidansa.com";
  const allowedHosts = (env.TURNSTILE_HOSTNAMES ?? "davidansa.com,www.davidansa.com")
    .split(",").map((h) => h.trim()).filter(Boolean);

  async function requestGuide(event, headers) {
    if (!(headers["content-type"] ?? "").startsWith("application/json")) {
      return json(415, { error: "Please send JSON." });
    }
    let raw = event.body ?? "";
    if (event.isBase64Encoded) raw = Buffer.from(raw, "base64").toString("utf8");
    if (raw.length > MAX_BODY) return json(413, { error: "That's too much text. Please shorten your notes." });

    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      return json(400, { error: "Invalid request." });
    }

    // Honeypot: pretend it worked.
    if (typeof input.website === "string" && input.website.trim()) return json(202, { ok: true });

    const { data, error } = validateRequest(input);
    if (error) return json(400, { error });

    const token = typeof input.turnstileToken === "string" ? input.turnstileToken : "";
    let human = false;
    try {
      human = token.length > 0 && token.length < 4096 &&
        (await turnstile(env.TURNSTILE_SECRET_KEY, token, clientIp(headers), allowedHosts));
    } catch (err) {
      console.error("turnstile verification failed", err);
      return json(502, { error: "The human check couldn't be verified. Please try again." });
    }
    if (!human) return json(400, { error: "The human check failed or expired. Please try again." });

    const link = `${siteUrl}/pricing/confirm?t=${signToken(
      {
        v: 1,
        n: data.name,
        e: data.email,
        c: data.company,
        r: data.role,
        g: data.engagement,
        f: data.focus,
        s: data.size,
        t: data.timeline,
        x: data.notes.slice(0, 400),
      },
      env.TOKEN_SIGNING_KEY,
      TOKEN_TTL_SECONDS,
      now(),
    )}`;

    try {
      await send(confirmationEmail({ env, to: data.email, name: data.name, link }));
    } catch (err) {
      console.error("confirmation email failed", err);
      return json(502, { error: "I couldn't send the email just now. Please try again in a few minutes." });
    }
    console.log(JSON.stringify({ event: "pricing_requested", domain: data.email.split("@")[1] }));
    return json(202, { ok: true });
  }

  async function downloadGuide(event) {
    const t = new URLSearchParams(event.rawQueryString ?? "").get("t") ?? "";
    const { payload, error } = verifyToken(t, env.TOKEN_SIGNING_KEY, now());
    if (error === "expired") {
      return json(410, { error: "This link has expired. Please request the pricing guide again." });
    }
    if (error) return json(400, { error: "This link isn't valid. Please request the pricing guide again." });

    const bytes = await pdf(payload, new Date(now()));

    // Tell David; a failure here shouldn't stop the visitor's download.
    if (env.NOTIFY_EMAIL) {
      try {
        await send(leadEmail({ env, lead: payload }));
      } catch (err) {
        console.error("lead notification failed", err);
      }
    }
    console.log(JSON.stringify({ event: "pricing_downloaded", domain: String(payload.e).split("@")[1] }));

    const safeCompany = String(payload.c).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "guide";
    return {
      statusCode: 200,
      headers: {
        ...SECURITY_HEADERS,
        "content-type": "application/pdf",
        "content-disposition": `attachment; filename="David-Ansa-pricing-guide-${safeCompany}.pdf"`,
      },
      isBase64Encoded: true,
      body: Buffer.from(bytes).toString("base64"),
    };
  }

  return async function handler(event) {
    const headers = Object.fromEntries(
      Object.entries(event.headers ?? {}).map(([k, v]) => [k.toLowerCase(), v]),
    );
    // The function URL uses AWS_IAM auth, so only CloudFront (via Origin
    // Access Control) can reach it. ORIGIN_SECRET is an optional second
    // check for setups that put a different proxy in front.
    if (env.ORIGIN_SECRET && !safeEqual(headers["x-origin-verify"], env.ORIGIN_SECRET)) {
      return json(401, { error: "Unauthorised." });
    }

    const method = event.requestContext?.http?.method ?? "GET";
    const path = event.rawPath ?? "/";
    try {
      if (path === "/api/pricing-request") {
        return method === "POST" ? await requestGuide(event, headers) : json(405, { error: "Use POST." });
      }
      if (path === "/api/pricing-guide") {
        return method === "GET" ? await downloadGuide(event) : json(405, { error: "Use GET." });
      }
      return json(400, { error: "Unknown endpoint." });
    } catch (err) {
      console.error("unhandled error", err);
      return json(500, { error: "Something went wrong. Please try again." });
    }
  };
}

export const handler = createHandler();
