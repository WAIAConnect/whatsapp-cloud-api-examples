// A WhatsApp bot that goes quiet in a chat for N minutes when a person replies from the phone
// (Coexistence message.echo). No dependencies, Node 18+.
//
//   CONNECT_WEBHOOK_SECRET=whsec_YOUR_ENDPOINT_SECRET \
//   CONNECT_API_KEY=YOUR_API_KEY \
//   OWNER_REPLY_SILENCE_MINUTES=120 \
//   node server.js
//
// Guide: https://waiaconnect.com/en/guides/pause-n8n-whatsapp-bot-when-human-replies
"use strict";
const http = require("node:http");
const { verifySignature } = require("./verify");
const { createPauseStore, OWNER_REPLY_SILENCE_MINUTES } = require("./pause");

const SECRET = process.env.CONNECT_WEBHOOK_SECRET || "";
const API_KEY = process.env.CONNECT_API_KEY || "";
const API_BASE = process.env.CONNECT_API_BASE || "https://api.waiaconnect.com";
const PORT = Number(process.env.PORT || 3000);

const store = createPauseStore({
  ownerReplySilenceMinutes: Number(process.env.OWNER_REPLY_SILENCE_MINUTES || OWNER_REPLY_SILENCE_MINUTES)
});
const seen = new Set(); // use your database in production: dedupe on the envelope id (evt_…)

// Your bot. Replace with your logic or your LLM call.
async function botAnswer(text) {
  return text ? `You wrote: "${text.slice(0, 200)}". A person will follow up if needed.` : null;
}

// The reply: one Idempotency-Key tied to the incoming WhatsApp id (wamid).
// Same key on a retry = the same message, not a second one.
async function sendReply({ connectionId, to, body, incomingWamid }) {
  const res = await fetch(`${API_BASE}/v1/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Idempotency-Key": `reply-${incomingWamid}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ connectionId, to, type: "text", text: { body } })
  });
  return res.status; // 202 = queued
}

async function handle(event) {
  const m = (event.data && event.data.message) || {};
  switch (event.type) {
    case "message.echo": {
      const row = store.onEcho(event);
      if (row) console.log("human replied → bot quiet for", row.phone, "until", new Date(row.silencedUntil).toISOString());
      return;
    }
    case "message.received": {
      if (store.isSilenced(m.from)) {
        console.log("silenced, the bot stays quiet:", m.from);
        return;
      }
      const text = m.type === "text" ? (m.text && m.text.body) || "" : "";
      const body = await botAnswer(text);
      if (!body) return;
      const status = await sendReply({ connectionId: event.connection && event.connection.id, to: m.from, body, incomingWamid: m.id });
      console.log("bot replied", m.from, "HTTP", status);
      return;
    }
    default:
      return; // other events: nothing to do here (answer 2xx anyway)
  }
}

const server = http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/webhook") {
    res.writeHead(404).end();
    return;
  }
  const chunks = [];
  req.on("data", c => chunks.push(c));
  req.on("end", () => {
    const raw = Buffer.concat(chunks); // the signature is over the EXACT bytes
    if (!verifySignature(SECRET, req.headers["x-connect-timestamp"], raw, req.headers["x-connect-signature-256"])) {
      res.writeHead(401).end("invalid signature");
      return;
    }
    const event = JSON.parse(raw.toString("utf8"));
    res.writeHead(200).end("ok"); // answer fast, then work
    if (seen.has(event.id)) return; // a retry of an event we already handled
    seen.add(event.id);
    handle(event).catch(e => console.error("handler error:", e.message));
  });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`listening on :${PORT}/webhook`));
}

module.exports = { server, handle, store };
