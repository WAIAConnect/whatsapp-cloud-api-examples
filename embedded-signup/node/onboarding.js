// Create a hosted-onboarding link (POST /v1/onboarding-links) from YOUR backend.
// Docs: https://waiaconnect.com/en/docs/hosted-onboarding
"use strict";

const API_BASE = process.env.CONNECT_API_BASE || "https://api.waiaconnect.com";

/**
 * @param {object} opts
 * @param {string} opts.apiKey        your WAIA Connect API key (server-side only)
 * @param {string} opts.externalId    YOUR id for this customer (comes back in every webhook)
 * @param {string} [opts.label]       the customer's name
 * @param {string} [opts.returnOrigin] exact https origin of the page that opens the popup (popup flow only)
 * @param {string} [opts.redirectUrl] where to send the customer when done (redirect flow)
 * @param {"cloud_api"|"coexistence"} [opts.mode] omit = Coexistence
 * @param {"es"|"en"|"pt"|"it"} [opts.lang] omit = the customer's browser language
 * @param {"full"|"minimal"} [opts.intro] the page before Meta's window (omit = your account's setting)
 * @param {number} [opts.expiresIn]   seconds, 300–2592000 (default on /v1: 3600)
 * @param {{url: string, events?: string[]}} [opts.webhook] the webhook the number is born with
 * @returns {Promise<{url: string, expiresAt: string, publicId: string, webhook?: object}>}
 */
async function createOnboardingLink({ apiKey, ...body }) {
  const res = await fetch(`${API_BASE}/v1/onboarding-links`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const out = await res.json().catch(() => ({}));
  if (res.status !== 201) {
    // e.g. 409 CONNECTION_EXTERNAL_ID_TAKEN, 422 WEBHOOK_LIMIT_REACHED
    const err = new Error(`onboarding link not created: HTTP ${res.status}`);
    err.status = res.status;
    err.body = out;
    throw err;
  }
  return out; // url + webhook.secret are shown ONCE: store them now
}

/** GET /v1/onboarding-links/{id}: status, engagement and outcome (to poll instead of waiting). */
async function getOnboardingLink({ apiKey, id }) {
  const res = await fetch(`${API_BASE}/v1/onboarding-links/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${apiKey}` }
  });
  return res.json();
}

module.exports = { createOnboardingLink, getOnboardingLink };
