// Copy of verify-webhook-signature/node/verify.js (kept here so this folder runs on its own).
// Verify the X-Connect-Signature-256 header of a WAIA Connect webhook delivery.
// Scheme (https://waiaconnect.com/en/docs/verify-signature):
//   X-Connect-Signature-256: sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>")
"use strict";
const crypto = require("node:crypto");

const MAX_AGE_SECONDS = 300; // reject deliveries older than 5 minutes (anti-replay)

/**
 * @param {string} secret     your endpoint's whsec_… secret
 * @param {string} timestamp  the X-Connect-Timestamp header (unix seconds)
 * @param {string|Buffer} rawBody  the EXACT bytes received (do not re-serialize the JSON)
 * @param {string} signature  the X-Connect-Signature-256 header
 * @param {number} [nowSeconds] current unix time (injectable for tests)
 * @returns {boolean}
 */
function verifySignature(secret, timestamp, rawBody, signature, nowSeconds = Date.now() / 1000) {
  if (!secret || !timestamp || !signature) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(nowSeconds - ts) > MAX_AGE_SECONDS) return false;
  const expected =
    "sha256=" +
    crypto
      .createHmac("sha256", secret)
      .update(String(timestamp) + ".")
      .update(rawBody)
      .digest("hex");
  const a = Buffer.from(String(signature));
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b); // constant-time compare
}

module.exports = { verifySignature, MAX_AGE_SECONDS };
