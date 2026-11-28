// Minimal WAIA Connect webhook receiver (Node 18+, Express).
// Docs: https://waiaconnect.com/en/docs/receive-webhook
//
//   npm install && CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET node server.js
"use strict";
const express = require("express");
const crypto = require("node:crypto");

const SECRET = process.env.CONNECT_WEBHOOK_SECRET || "";
const PORT = Number(process.env.PORT || 3000);

// sha256=HMAC_SHA256(secret, "<X-Connect-Timestamp>.<raw body>"), 5-minute window.
function verify(ts, rawBody, sig) {
  if (!SECRET || !ts || !sig || Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const expected = "sha256=" + crypto.createHmac("sha256", SECRET).update(ts + ".").update(rawBody).digest("hex");
  const a = Buffer.from(sig), b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const seen = new Set(); // use your database in production: dedupe on the envelope id (evt_…)

const app = express();
// Keep the RAW body: the signature is over the exact bytes, not re-serialized JSON.
app.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
  if (!verify(req.get("X-Connect-Timestamp"), req.body, req.get("X-Connect-Signature-256"))) {
    return res.status(401).send("invalid signature");
  }
  const event = JSON.parse(req.body.toString("utf8"));
  if (seen.has(event.id)) return res.sendStatus(200); // a retry: already handled
  seen.add(event.id);

  switch (event.type) {
    case "message.received": // a customer wrote to you
      console.log("in  <-", event.data.message.from, event.data.message.type);
      break;
    case "message.echo": // Coexistence: the owner replied FROM THE PHONE (origin "device")
      console.log("echo ->", event.data.message.to, event.data.message.type);
      break;
    case "message.status": // sent / delivered / read / failed
      console.log("status", event.data.status, event.data.connectMessageId || event.data.messageId);
      break;
    default:
      console.log("other", event.type);
  }
  res.sendStatus(200); // answer fast; do heavy work asynchronously
});

app.listen(PORT, () => console.log(`listening on :${PORT}/webhook`));
