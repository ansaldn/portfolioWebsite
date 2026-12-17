// Signed, self-contained tokens for the confirmation link. The token carries
// the request details, so nothing is stored server-side: the link only works
// if it was issued by this API (HMAC) and hasn't expired.

import { createHmac, timingSafeEqual } from "node:crypto";

const b64url = (buf) => Buffer.from(buf).toString("base64url");

export function signToken(payload, key, ttlSeconds, now = Date.now()) {
  const body = b64url(JSON.stringify({ ...payload, exp: Math.floor(now / 1000) + ttlSeconds }));
  const sig = b64url(createHmac("sha256", key).update(body).digest());
  return `${body}.${sig}`;
}

/** Returns the payload, or { error: "invalid" | "expired" }. */
export function verifyToken(token, key, now = Date.now()) {
  if (typeof token !== "string" || token.length > 4000) return { error: "invalid" };
  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return { error: "invalid" };
  const [body, sig] = parts;
  const expected = createHmac("sha256", key).update(body).digest();
  let given;
  try {
    given = Buffer.from(sig, "base64url");
  } catch {
    return { error: "invalid" };
  }
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { error: "invalid" };
  }
  let payload;
  try {
    payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch {
    return { error: "invalid" };
  }
  if (typeof payload.exp !== "number" || payload.exp * 1000 < now) return { error: "expired" };
  return { payload };
}
