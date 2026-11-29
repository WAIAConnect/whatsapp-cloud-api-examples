// Embedded signup end to end, with no dependencies (Node 18+):
//   GET  /                     → ../popup/index.html (your "Connect WhatsApp" button)
//   POST /api/onboarding-link  → creates the link with POST /v1/onboarding-links (popup flow)
//   POST /webhook              → verifies the signature and handles connection.created & onboarding.*
//
//   CONNECT_API_KEY=YOUR_API_KEY \
//   CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET \
//   PUBLIC_ORIGIN=https://app.yourcompany.com \
//   node server.js
//
// Docs: https://waiaconnect.com/en/docs/hosted-onboarding
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { verifySignature } = require("./verify");
const { createOnboardingLink } = require("./onboarding");
const { handleOnboardingEvent } = require("./handlers");

const API_KEY = process.env.CONNECT_API_KEY || "";
const SECRET = process.env.CONNECT_WEBHOOK_SECRET || "";
// The exact https origin your page is served from: the hosted page postMessages ONLY to it.
const PUBLIC_ORIGIN = process.env.PUBLIC_ORIGIN || "";
const PORT = Number(process.env.PORT || 3000);

const seen = new Set(); // use your database in production: dedupe on the envelope id (evt_…)

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", c => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function json(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return fs.createReadStream(path.join(__dirname, "..", "popup", "index.html")).pipe(res);
    }

    if (req.method === "POST" && req.url === "/api/onboarding-link") {
      // In your product: take the customer from YOUR session, never from the browser.
      const customer = { id: "pharmacy-42", name: "Sample Pharmacy" };
      const link = await createOnboardingLink({
        apiKey: API_KEY,
        label: customer.name,
        externalId: customer.id,
        returnOrigin: PUBLIC_ORIGIN, // required for the popup flow (never "*")
        expiresIn: 3600
      });
      return json(res, 200, { url: link.url }); // only the url goes to the browser
    }

    if (req.method === "POST" && req.url === "/webhook") {
      const raw = await readBody(req); // the signature is over the EXACT bytes
      const ok = verifySignature(SECRET, req.headers["x-connect-timestamp"], raw, req.headers["x-connect-signature-256"]);
      if (!ok) return json(res, 401, { error: "invalid signature" });
      const event = JSON.parse(raw.toString("utf8"));
      if (!seen.has(event.id)) {
        seen.add(event.id);
        const todo = handleOnboardingEvent(event);
        console.log(event.type, "→", JSON.stringify(todo)); // replace with your database / queue
      }
      return json(res, 200, { ok: true }); // answer fast; do heavy work asynchronously
    }

    json(res, 404, { error: "not found" });
  } catch (e) {
    console.error(e.message, e.body || "");
    json(res, e.status === 409 ? 409 : 500, { error: e.message });
  }
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`listening on :${PORT}`));
}

module.exports = { server };
