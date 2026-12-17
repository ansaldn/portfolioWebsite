// Offline tests: `npm test` in api/. Node 22+ runs the .ts imports via
// --experimental-strip-types (on by default from Node 23.6).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHandler } from "../src/index.mjs";
import { signToken, verifyToken } from "../src/token.mjs";
import { buildGuidePdf, pdfSafe } from "../src/pdf.mjs";

const env = {
  ORIGIN_SECRET: "origin-secret",
  TOKEN_SIGNING_KEY: "k".repeat(48),
  TURNSTILE_SECRET_KEY: "ts",
  FROM_EMAIL: "pricing@davidansa.com",
  NOTIFY_EMAIL: "owner@example.com",
  SITE_URL: "https://davidansa.com",
};

const good = {
  name: "Ada Lovelace",
  email: "ada@example.co.uk",
  company: "Analytical Engines Ltd",
  role: "CISO",
  engagement: "retainer",
  focus: "iga",
  size: "gt-10000",
  timeline: "quarter",
  notes: "Moving to SailPoint ISC.",
  turnstileToken: "tok",
};

const post = (body, headers = {}) => ({
  rawPath: "/api/pricing-request",
  requestContext: { http: { method: "POST" } },
  headers: { "content-type": "application/json", "x-origin-verify": "origin-secret", ...headers },
  body: JSON.stringify(body),
});

function setup(overrides = {}) {
  const sent = [];
  const handler = createHandler({
    env,
    send: async (m) => sent.push(m),
    turnstile: async () => true,
    ...overrides,
  });
  return { handler, sent };
}

test("rejects requests that don't come through CloudFront", async () => {
  const { handler } = setup();
  const res = await handler(post(good, { "x-origin-verify": "wrong" }));
  assert.equal(res.statusCode, 401);
});

test("emails a confirmation link for a valid request", async () => {
  const { handler, sent } = setup();
  const res = await handler(post(good));
  assert.equal(res.statusCode, 202);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].Destination.ToAddresses, ["ada@example.co.uk"]);
  assert.match(sent[0].Content.Simple.Body.Text.Data, /https:\/\/davidansa\.com\/pricing\/confirm\?t=/);
});

test("refuses personal email domains and bad options", async () => {
  const { handler, sent } = setup();
  assert.equal((await handler(post({ ...good, email: "ada@gmail.com" }))).statusCode, 400);
  assert.equal((await handler(post({ ...good, focus: "nope" }))).statusCode, 400);
  assert.equal(sent.length, 0);
});

test("refuses a failed human check", async () => {
  const { handler, sent } = setup({ turnstile: async () => false });
  assert.equal((await handler(post(good))).statusCode, 400);
  assert.equal(sent.length, 0);
});

test("honeypot submissions look successful but send nothing", async () => {
  const { handler, sent } = setup();
  assert.equal((await handler(post({ ...good, website: "spam" }))).statusCode, 202);
  assert.equal(sent.length, 0);
});

test("never answers 403 or 404 (CloudFront would replace them)", async () => {
  const { handler } = setup();
  const res = await handler({ ...post(good), rawPath: "/api/other" });
  assert.ok(![403, 404].includes(res.statusCode));
});

test("confirmed link returns a PDF and notifies the owner", async () => {
  const { handler, sent } = setup();
  await handler(post(good));
  const link = sent[0].Content.Simple.Body.Text.Data.match(/t=([A-Za-z0-9_.-]+)/)[1];
  const res = await handler({
    rawPath: "/api/pricing-guide",
    rawQueryString: `t=${link}`,
    requestContext: { http: { method: "GET" } },
    headers: { "x-origin-verify": "origin-secret" },
  });
  assert.equal(res.statusCode, 200);
  assert.equal(res.headers["content-type"], "application/pdf");
  assert.equal(Buffer.from(res.body, "base64").subarray(0, 5).toString(), "%PDF-");
  assert.equal(sent.length, 2);
  assert.deepEqual(sent[1].Destination.ToAddresses, ["owner@example.com"]);
  assert.deepEqual(sent[1].ReplyToAddresses, ["ada@example.co.uk"]);
});

test("tampered and expired tokens are refused", () => {
  const t = signToken({ n: "x" }, "key", 60, 0);
  assert.equal(verifyToken(t.slice(0, -2) + "AA", "key", 0).error, "invalid");
  assert.equal(verifyToken(t, "other", 0).error, "invalid");
  assert.equal(verifyToken(t, "key", 61_000).error, "expired");
  assert.equal(verifyToken(t, "key", 30_000).payload.n, "x");
});

test("PDF survives names outside the PDF font's character set", async () => {
  assert.equal(pdfSafe("Zoë 李"), "Zoë ?");
  const bytes = await buildGuidePdf({ n: "李 雷", c: "Ünïcode GmbH", g: "not-sure", f: "other", s: "lt-500", t: "" });
  assert.ok(bytes.length > 1000);
});
