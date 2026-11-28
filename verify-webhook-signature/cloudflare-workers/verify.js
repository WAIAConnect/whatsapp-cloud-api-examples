// Verify the X-Connect-Signature-256 header with the Web Crypto API
// (Cloudflare Workers, Deno, Bun, browsers, Node 18+).
// Scheme (https://waiaconnect.com/en/docs/verify-signature):
//   X-Connect-Signature-256: sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>")

export const MAX_AGE_SECONDS = 300; // reject deliveries older than 5 minutes (anti-replay)

const enc = new TextEncoder();

// Constant-time comparison of two strings.
function safeEqual(a, b) {
  const x = enc.encode(a);
  const y = enc.encode(b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

/**
 * @param {string} secret     your endpoint's whsec_… secret
 * @param {string} timestamp  the X-Connect-Timestamp header (unix seconds)
 * @param {string} rawBody    the EXACT body text: `await request.text()` (do not re-serialize)
 * @param {string} signature  the X-Connect-Signature-256 header
 * @param {number} [nowSeconds]
 */
export async function verifySignature(secret, timestamp, rawBody, signature, nowSeconds = Date.now() / 1000) {
  if (!secret || !timestamp || !signature) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(nowSeconds - ts) > MAX_AGE_SECONDS) return false;
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`${timestamp}.${rawBody}`)));
  const expected = "sha256=" + Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("");
  return safeEqual(expected, signature);
}
