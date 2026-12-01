// Handle a failed message: explain Meta's error code and decide whether to retry.
// No dependencies (Node 18+). Works with both shapes:
//   - a WAIA Connect `message.status` webhook (data.status = "failed", data.errors[].code)
//   - a raw Meta Cloud API webhook (entry[].changes[].value.statuses[] with status "failed")
// Verify the webhook signature first in production: ../../verify-webhook-signature/
//
//   node examples/message-status-failed.js            → runs the two sample payloads below
"use strict";
const { explainMetaError } = require("../explain.js");

/** Every failed status in the payload, as { messageId, code }. */
function failedStatuses(payload) {
  const out = [];
  if (payload && payload.type === "message.status" && payload.data && payload.data.status === "failed") {
    const d = payload.data;
    for (const e of d.errors || [{}]) out.push({ messageId: d.connectMessageId || d.messageId, code: e.code });
  }
  for (const entry of (payload && payload.entry) || []) {
    for (const ch of entry.changes || []) {
      for (const s of (ch.value && ch.value.statuses) || []) {
        if (s.status === "failed") for (const e of s.errors || [{}]) out.push({ messageId: s.id, code: e.code });
      }
    }
  }
  return out;
}

/** What to do with one failed message. */
function handleFailure({ messageId, code }, lang = "en") {
  const e = explainMetaError(code, lang);
  if (!e) return { messageId, code, retry: false, note: "Unknown code: check it by hand (https://waiaconnect.com/en/errors/)." };
  return {
    messageId,
    code: e.code,
    title: e.title,
    explanation: e.explanation,
    action: e.action,
    retry: e.retryable,
    retryInSeconds: e.retryable ? e.retryAfterSeconds ?? 60 : null, // no published wait → use your own backoff
    docs: e.url
  };
}

module.exports = { failedStatuses, handleFailure };

if (require.main === module) {
  const connect = {
    id: "evt_example", type: "message.status",
    data: { messageId: "msg_example", status: "failed", origin: "api", errors: [{ code: 131047, title: "Re-engagement message" }] }
  };
  const meta = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ field: "messages", value: { statuses: [{ id: "wamid.example", status: "failed", errors: [{ code: 130429 }] }] } }] }]
  };
  for (const p of [connect, meta]) for (const f of failedStatuses(p)) console.log(handleFailure(f));
}
